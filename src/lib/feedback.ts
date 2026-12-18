export type Reaction = 'like' | 'dislike' | null
export type Draft = {
  rating: number | null
  reaction: Reaction
  name: string
  comment: string
}
export type Entry = Draft & {
  revision: string
  status: 'pending' | 'approved' | 'hidden'
}
export type Stats = {
  total: number
  likes: number
  dislikes: number
  average: number | null
  ratings: number
  distribution: number[]
}
export type PublicData = {
  stats: Stats
  mine: Entry | null
  comments: Pick<Draft, 'name' | 'comment'>[]
}
export type Dashboard = {
  stats: Stats
  entries: (Entry & { id: string; created_at: string })[]
  more: boolean
}
export async function request<T>(
  url: string,
  method = 'GET',
  body?: unknown,
): Promise<T> {
  const response = await fetch(url, {
    method,
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', 'X-Feedback': '1' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout?.(15000),
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || !data)
    throw new FeedbackError(
      data?.error || 'Service unavailable. Please try again.',
      response.status,
    )
  return data
}
export class FeedbackError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}
export function message(error: unknown) {
  return error instanceof FeedbackError
    ? error.message
    : 'Connection interrupted. Please try again.'
}
