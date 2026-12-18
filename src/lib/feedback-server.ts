import 'server-only'
import { supabaseCA } from './supabase-ca'
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import postgres from 'postgres'
import { FeedbackError } from './feedback'

let pool: ReturnType<typeof postgres> | undefined
export function db() {
  const url = process.env.FEEDBACK_DATABASE_URL
  if (!url || (process.env.FEEDBACK_SECRET?.length ?? 0) < 32)
    throw new Error('Missing configuration')
  const target = new URL(url)
  if (target.search) throw new Error('Use a plain pooler URL')
  const local = ['localhost', '127.0.0.1'].includes(target.hostname)
  return (pool ??= postgres(url, {
    max: 1,
    idle_timeout: 20,
    connect_timeout: 6,
    prepare: false,
    ssl: local
      ? false
      : {
          rejectUnauthorized: true,
          servername: target.hostname,
          ca: target.hostname.endsWith('.pooler.supabase.com')
            ? supabaseCA
            : undefined,
        },
  }))
}
export const token = () => randomBytes(32).toString('hex')
export function digest(value: string) {
  return createHmac('sha256', process.env.FEEDBACK_SECRET!)
    .update(value)
    .digest('hex')
}
export function equal(a: string, b: string) {
  return timingSafeEqual(Buffer.from(digest(a)), Buffer.from(digest(b)))
}
export function check(
  valid: unknown,
  error = 'Invalid request.',
  status = 400,
): asserts valid {
  if (!valid) throw new FeedbackError(error, status)
}
export const uuid = (s: unknown) =>
  typeof s === 'string' &&
  /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(s)
export function reply(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'private, no-store', Vary: 'Cookie' },
  })
}
export function cookie(
  req: NextRequest,
  res: NextResponse,
  key: string,
  value: string,
  maxAge: number,
) {
  res.cookies.set(key, value, {
    httpOnly: true,
    secure: !!process.env.VERCEL || req.nextUrl.protocol === 'https:',
    sameSite: 'strict',
    path: '/api/feedback',
    maxAge,
  })
  return res
}
export async function api(
  req: NextRequest,
  handler: () => Promise<NextResponse>,
) {
  try {
    check(req.headers.get('x-feedback') === '1', 'Forbidden.', 403)
    if (req.method !== 'GET') {
      const scheme = process.env.VERCEL ? 'https:' : req.nextUrl.protocol
      check(
        req.headers.get('origin') === scheme + '//' + req.headers.get('host'),
        'Forbidden.',
        403,
      )
      check(req.headers.get('content-type') === 'application/json')
    }
    return await handler()
  } catch (e) {
    if (e instanceof FeedbackError) return reply({ error: e.message }, e.status)
    console.error(
      'Feedback service unavailable',
      e instanceof postgres.PostgresError
        ? e.code
        : 'configuration or connection error',
    )
    return reply(
      { error: 'Feedback is temporarily unavailable. Please try again later.' },
      503,
    )
  }
}
export async function input(req: NextRequest, keys: string[]) {
  const reader = req.body?.getReader()
  check(reader)
  let raw = Buffer.alloc(0)
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    check(raw.length + value.length <= 4096, 'Request too large.', 413)
    raw = Buffer.concat([raw, value])
  }
  const data = await Promise.resolve()
    .then(() => JSON.parse(raw.toString()))
    .catch(() => null)
  check(
    data &&
      typeof data === 'object' &&
      !Array.isArray(data) &&
      Object.keys(data).every((k) => keys.includes(k)),
  )
  return data as Record<string, unknown>
}
// Atomic, shared across warm and cold functions. Never persist an IP address.
export async function limit(
  req: NextRequest,
  scope: string,
  max: number,
  seconds: number,
  visitor?: string,
) {
  const sql = db()
  const source =
    visitor ||
    (process.env.VERCEL ? req.headers.get('x-vercel-forwarded-for') : 'local')
  const window = Math.floor(Date.now() / 1000 / seconds)
  const bucket = digest([scope, source, window].join(':'))
  const [row] =
    await sql`with purge as (delete from portfolio_feedback.limits where expires < now()),
 expired as (delete from portfolio_feedback.sessions where expires < now())
 insert into portfolio_feedback.limits as l (bucket,hits,expires)
 values (${bucket},1,now()+${seconds} * interval '1 second')
 on conflict(bucket) do update set hits=l.hits+1 where l.hits<${max} returning hits`
  check(row, 'Too many requests. Please try again later.', 429)
}
export async function stats() {
  const sql = db()
  const [result] =
    await sql`select count(*)::int total, count(rating)::int ratings,
 round(avg(rating),1)::float8 average,
 (count(*) filter(where reaction='like'))::int likes,
 (count(*) filter(where reaction='dislike'))::int dislikes,
 array[count(*) filter(where rating=1),count(*) filter(where rating=2),count(*) filter(where rating=3),count(*) filter(where rating=4),count(*) filter(where rating=5)]::int[] distribution from portfolio_feedback.entries`
  return result
}
