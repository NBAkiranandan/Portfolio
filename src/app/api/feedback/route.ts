import { NextRequest } from 'next/server'
import {
  api,
  check,
  cookie,
  db,
  digest,
  input,
  limit,
  reply,
  stats,
  token,
  uuid,
} from '@/lib/feedback-server'
export const dynamic = 'force-dynamic'

async function read(req: NextRequest, key: string) {
  const sql = db()
  const [mine] =
    await sql`select rating,reaction,coalesce(name,'') name,coalesce(comment,'') comment,status,revision from portfolio_feedback.entries where visitor=${digest('visitor:' + key)}`
  const comments =
    await sql`select name,comment from portfolio_feedback.entries where status='approved' order by updated_at desc limit 5`
  return cookie(
    req,
    reply({ mine: mine ?? null, comments, stats: await stats() }),
    'portfolio-visitor',
    key,
    31536000,
  )
}
function identity(req: NextRequest) {
  const value = req.cookies.get('portfolio-visitor')?.value
  if (value && /^[a-f0-9]{64}$/.test(value)) return value
}
export function GET(req: NextRequest) {
  return api(req, async () => {
    await limit(req, 'read', 120, 60)
    return read(req, identity(req) ?? token())
  })
}
function clean(value: unknown, max: number) {
  check(
    typeof value === 'string' &&
      value.length <= max &&
      !value.includes('\0') &&
      Buffer.from(value).toString() === value,
  )
  return value.trim() || null
}
export function PUT(req: NextRequest) {
  return api(req, async () => {
    await limit(req, 'write', 40, 600)
    const key = identity(req)
    check(key, 'Enable cookies and reload to leave feedback.', 401)
    const visitor = digest('visitor:' + key)
    await limit(req, 'edit', 12, 600, visitor)
    const body = await input(req, [
      'rating',
      'reaction',
      'name',
      'comment',
      'revision',
      'website',
    ])
    const { rating, reaction, revision } = body
    check(body.website === '' && (revision === null || uuid(revision)))
    check(
      rating === null ||
        (typeof rating === 'number' &&
          Number.isInteger(rating) &&
          rating >= 1 &&
          rating <= 5),
    )
    check(reaction === null || reaction === 'like' || reaction === 'dislike')
    const comment = clean(body.comment, 500)
    const name = clean(body.name, 60)
    check(!name || comment, 'Add a comment or leave the name blank.')
    check(
      comment || rating || reaction,
      'Choose a reaction, select a rating or write a comment.',
    )
    check(!name || !/[\r\n]/.test(name))
    check(
      (comment?.match(/https?:\/\//gi)?.length ?? 0) <= 2,
      'Please include at most two links.',
    )
    const sql = db()
    const rows =
      revision === null
        ? await sql`insert into portfolio_feedback.entries(visitor,rating,reaction,name,comment)
 values(${visitor},${rating},${reaction},${name},${comment})
 on conflict(visitor) do nothing returning id`
        : await sql`update portfolio_feedback.entries set rating=${rating},reaction=${reaction},
 status=case when name is distinct from ${name}::text or comment is distinct from ${comment}::text then 'pending' else status end,
 name=${name},comment=${comment},revision=gen_random_uuid(),updated_at=now()
 where visitor=${visitor} and revision=${String(revision)} returning id`
    check(rows.length, 'Feedback changed. Reload the page before editing.', 409)
    return read(req, key)
  })
}
