// Run only against a disposable local database. See README.
import assert from 'node:assert/strict'
const origin = 'http://127.0.0.1:3237'
const password = process.env.FEEDBACK_ADMIN_PASSWORD
assert(
  password && process.env.FEEDBACK_DATABASE_URL?.includes('@127.0.0.1:'),
  'Set local test credentials first',
)
async function call(
  path = '',
  method = 'GET',
  cookie = '',
  payload,
  status = 200,
  source = origin,
) {
  const res = await fetch(origin + '/api/feedback' + path, {
    method,
    headers: {
      cookie,
      origin: source,
      'Content-Type': 'application/json',
      'X-Feedback': '1',
    },
    body: JSON.stringify(payload),
  })
  const data = await res.json()
  assert.equal(
    res.status,
    status,
    method + ' ' + path + ' ' + JSON.stringify(data),
  )
  assert.match(res.headers.get('cache-control'), /no-store/)
  return { ...data, cookie: res.headers.get('set-cookie')?.split(';')[0] }
}
const path = '/admin'
const first = await call()
assert.equal(first.stats.total, 0, 'Use an empty test DB')
const key = first.cookie
const vote = {
  rating: 4,
  reaction: 'like',
  comment: '<script>alert(1)</script>',
  name: "O'Brian",
  website: '',
  revision: null,
}
const save = (values, status = 200, cookie = key) =>
  call('', 'PUT', cookie, { ...vote, ...values }, status)
await call(path, 'GET', '', undefined, 401)
await call(path, 'POST', '', { password: 'wrong' }, 401)
await call(path, 'POST', '', { password }, 403, 'https://example.org')
const admin = (await call(path, 'POST', '', { password })).cookie
const dashboard = (query = '', status = 200) =>
  call(path + query, 'GET', admin, undefined, status)
const moderate = ({ id, revision }, action, status = 200) =>
  call(path, 'PATCH', admin, { id, revision, action }, status)
await save({ rating: 0 }, 400)
await save({ reaction: ['like', 'dislike'] }, 400)
await save({ comment: 'x'.repeat(501) }, 400)
await save({ website: 'spam' }, 400)
await save({ rating: 1.5 }, 400)
await save({ comment: 'x'.repeat(4200) }, 413)
const result = await save({})
assert.equal(result.mine.status, 'pending')
await save({}, 409)
const other = await call()
assert.equal(other.mine, null)
assert.equal(other.comments.length, 0)
await save({ revision: result.mine.revision }, 409, other.cookie)
const updated = await save({
  revision: result.mine.revision,
  rating: 5,
  reaction: 'dislike',
})
assert.deepEqual(updated.stats, {
  total: 1,
  ratings: 1,
  likes: 0,
  dislikes: 1,
  average: 5,
  distribution: [0, 0, 0, 0, 1],
})
const day = new Date().toISOString().slice(0, 10)
assert.equal((await dashboard('?rating=4')).entries.length, 0)
assert.equal((await dashboard('?from=2100-01-01')).entries.length, 0)
await dashboard('?from=2026-02-30', 400)
const entry = (
  await dashboard('?rating=5&reaction=dislike&from=' + day + '&to=' + day)
).entries[0]
assert.equal(entry.name, vote.name)
await moderate(entry, 'approved')
assert.equal((await call()).comments[0].comment, vote.comment)
await moderate(entry, 'hidden', 409)
await moderate((await dashboard()).entries[0], 'hidden')
assert.equal((await call()).comments.length, 0)
await moderate((await dashboard()).entries[0], 'approved')
await save({
  revision: (await dashboard()).entries[0].revision,
  comment: 'x'.repeat(500),
})
assert.equal((await call()).comments.length, 0)
await moderate((await dashboard()).entries[0], 'delete')
const deleted = await call('', 'GET', key)
assert.equal(deleted.mine.comment, '')
assert.equal(deleted.mine.name, '')
assert.equal(deleted.stats.ratings, 1)
await save(
  { rating: null, reaction: null, name: '', comment: 'Comment only' },
  200,
  other.cookie,
)
await moderate((await dashboard()).entries[0], 'delete')
assert.equal((await dashboard()).stats.total, 1)
for (let n = 0; n < 2; n++) await save({ rating: 6 }, 400)
await save({}, 429)
await call(path, 'DELETE', admin)
await call(path, 'GET', admin, undefined, 401)
const fresh = (await call()).cookie
const submit = (path, cookie, body) =>
  fetch(origin + '/api/feedback' + path, {
    method: path ? 'POST' : 'PUT',
    headers: {
      cookie,
      origin,
      'Content-Type': 'application/json',
      'X-Feedback': '1',
    },
    body: JSON.stringify(body),
  }).then((res) => res.status)
const statuses = await Promise.all([1, 2, 3].map(() => submit('', fresh, vote)))
assert.deepEqual(statuses.sort(), [200, 409, 409])
for (let attempt = 0; attempt < 7; attempt++) {
  const status = await submit(path, '', { password: 'wrong' })
  if (status === 429) break
  assert.equal(status, 401)
  assert(attempt < 6, 'Expected login throttling')
}
console.log('Feedback integration checks passed')
