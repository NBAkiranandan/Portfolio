import { NextRequest } from 'next/server'
import {
  api,
  check,
  cookie,
  db,
  digest,
  equal,
  input,
  limit,
  reply,
  stats,
  token,
  uuid,
} from '@/lib/feedback-server'
export const dynamic = 'force-dynamic'
const session = 'portfolio-admin'
function credential() {
  const value = process.env.FEEDBACK_ADMIN_PASSWORD
  check(
    value && value.length >= 16 && value !== process.env.FEEDBACK_SECRET,
    'Admin access is not configured.',
    503,
  )
  return value
}
function fingerprint(key: string) {
  return digest('session:' + key + ':' + credential())
}
async function authorized(req: NextRequest) {
  const sql = db()
  const key = req.cookies.get(session)?.value
  check(key && /^[a-f0-9]{64}$/.test(key), 'Sign in to continue.', 401)
  const hash = fingerprint(key)
  const [valid] =
    await sql`select 1 from portfolio_feedback.sessions where digest=${hash} and expires>now()`
  check(valid, 'Session expired. Sign in again.', 401)
  return hash
}
export function POST(req: NextRequest) {
  return api(req, async () => {
    await limit(req, 'login', 6, 900)
    const { password } = await input(req, ['password'])
    check(
      typeof password === 'string' && equal(password, credential()),
      'Incorrect password.',
      401,
    )
    const key = token(),
      sql = db()
    await sql`insert into portfolio_feedback.sessions values(${fingerprint(key)},now()+interval '2 hours')`
    return cookie(req, reply({ ok: true }), session, key, 7200)
  })
}
export function DELETE(req: NextRequest) {
  return api(req, async () => {
    const hash = await authorized(req)
    const sql = db()
    await sql`delete from portfolio_feedback.sessions where digest=${hash}`
    return cookie(req, reply({ ok: true }), session, '', 0)
  })
}
function date(value: string | null) {
  if (!value) return null
  check(
    /^\d{4}-\d\d-\d\d$/.test(value) &&
      value >= '0001-01-01' &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().startsWith(value),
  )
  return value + 'T00:00:00Z'
}
export function GET(req: NextRequest) {
  return api(req, async () => {
    await limit(req, 'dashboard', 120, 60)
    await authorized(req)
    const params = req.nextUrl.searchParams
    params.forEach((_, key) =>
      check(
        ['rating', 'reaction', 'from', 'to', 'page'].includes(key) &&
          params.getAll(key).length === 1,
      ),
    )
    const rating = params.get('rating') || null,
      reaction = params.get('reaction') || null
    const from = date(params.get('from')),
      to = date(params.get('to'))
    const page = Number(params.get('page') || 0)
    check(!rating || /^[1-5]$/.test(rating))
    check(!reaction || reaction === 'like' || reaction === 'dislike')
    check(!from || !to || from <= to, 'Choose a valid date range.')
    check(Number.isSafeInteger(page) && page >= 0 && page <= 1000000)
    const sql = db()
    const entries =
      await sql`select id,revision,created_at,rating,reaction,name,comment,status from portfolio_feedback.entries
 where (${rating}::smallint is null or rating=${rating}::smallint)
 and (${reaction}::text is null or reaction=${reaction})
 and (${from}::timestamptz is null or created_at>=${from}::timestamptz)
 and (${to}::timestamptz is null or created_at<${to}::timestamptz+interval '24 hours')
 order by created_at desc,id limit 21 offset ${page * 20}`
    return reply({
      stats: await stats(),
      entries: entries.slice(0, 20),
      more: entries.length > 20,
    })
  })
}
export function PATCH(req: NextRequest) {
  return api(req, async () => {
    await limit(req, 'moderation', 90, 60)
    await authorized(req)
    const { id, revision, action } = await input(req, [
      'id',
      'revision',
      'action',
    ])
    check(
      uuid(id) &&
        uuid(revision) &&
        (action === 'approved' || action === 'hidden' || action === 'delete'),
    )
    const sql = db()
    // Retain the vote when removing a comment. A comment-only row has no remaining data.
    const rows = await sql`with removed as (
 delete from portfolio_feedback.entries where id=${String(id)} and revision=${String(revision)}
 and ${action}='delete' and rating is null and reaction is null returning id
 ), changed as (
 update portfolio_feedback.entries set
 comment=case when ${action}='delete' then null else comment end,
 name=case when ${action}='delete' then null else name end,
 status=${action === 'delete' ? 'pending' : action}, revision=gen_random_uuid()
 where id=${String(id)} and revision=${String(revision)} and comment is not null
 and not (${action}='delete' and rating is null and reaction is null) returning id
 ) select id from removed union all select id from changed`
    check(rows.length, 'This comment changed. Refresh before moderating.', 409)
    return reply({ ok: true })
  })
}
