'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Sun,
  Moon,
  ThumbsUp,
  ThumbsDown,
  Star,
} from 'lucide-react'
import { SectionHeader } from './motion'
import { Draft, PublicData, message, request } from '@/lib/feedback'

export function FeedbackTheme() {
  const [light, setLight] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    try {
      setLight(localStorage.feedbackTheme === 'light')
    } catch {}
  }, [])
  useEffect(() => {
    ref.current?.closest('.fb')?.setAttribute('data-light', String(light))
  }, [light])
  return (
    <button
      className="fb-theme"
      type="button"
      ref={ref}
      aria-label="Light feedback theme"
      aria-pressed={light}
      onClick={() => {
        setLight(!light)
        try {
          localStorage.feedbackTheme = light ? 'dark' : 'light'
        } catch {}
      }}
    >
      {light ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}

const empty: Draft = { rating: null, reaction: null, name: '', comment: '' }
export function Feedback() {
  const host = useRef<HTMLElement>(null)
  const [data, setData] = useState<PublicData>()
  const [draft, set] = useState(empty)
  const [error, fail] = useState('')
  const [notice, say] = useState('')
  const [busy, wait] = useState(true)
  const [hover, preview] = useState(0)
  async function sync(body?: unknown) {
    wait(true)
    fail('')
    say('')
    try {
      const result = await request<PublicData>(
        '/api/feedback',
        body ? 'PUT' : 'GET',
        body,
      )
      setData(result)
      const { rating, reaction, name, comment } = result.mine ?? empty
      set({ rating, reaction, name, comment })
      if (body) say('Thank you. Your feedback has been saved.')
    } catch (e) {
      fail(message(e))
    } finally {
      wait(false)
    }
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          void sync()
        }
      },
      { rootMargin: '500px' },
    )
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])
  function change(values: Partial<Draft>) {
    set({ ...draft, ...values })
    say('')
    fail('')
  }
  const stats = data?.stats
  return (
    <section ref={host} id="feedback" className="fb" aria-labelledby="fb-title">
      <div className="fb-wrap">
        <FeedbackTheme />
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!draft.rating && !draft.reaction && !draft.comment.trim())
              return fail(
                'Select a star, choose a reaction or write a comment.',
              )
            if (draft.name.trim() && !draft.comment.trim())
              return fail('Add a comment or leave the name blank.')
            void sync({
              ...draft,
              website: new FormData(e.currentTarget).get('website'),
              revision: data?.mine?.revision ?? null,
            })
          }}
        >
          <fieldset disabled={!data || busy} className="fb-grid">
            <div>
              <SectionHeader
                id="fb-title"
                index="09"
                label="Feedback"
                title="Rate My Portfolio"
                description="How was your experience exploring my work?"
              />
              <div className="fb-row" role="group" aria-label="Your reaction">
                {(['like', 'dislike'] as const).map((value) => {
                  const Icon = value === 'like' ? ThumbsUp : ThumbsDown
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={value === draft.reaction}
                      onClick={() =>
                        change({
                          reaction: draft.reaction === value ? null : value,
                        })
                      }
                    >
                      <Icon size={17} aria-hidden />
                      {value === 'like' ? 'Like' : 'Dislike'}{' '}
                      <span>
                        {stats?.[value === 'like' ? 'likes' : 'dislikes'] ??
                          '—'}
                      </span>
                    </button>
                  )
                })}
              </div>
              <fieldset className="fb-stars" onMouseLeave={() => preview(0)}>
                <legend className="sr-only">Your rating</legend>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label
                    key={n}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') preview(n)
                    }}
                  >
                    <input
                      type="radio"
                      name="stars"
                      value={n}
                      checked={draft.rating === n}
                      onChange={() => {
                        preview(0)
                        change({ rating: n })
                      }}
                      aria-label={n + (n === 1 ? ' star' : ' stars')}
                    />
                    <Star
                      size={34}
                      strokeWidth={1.4}
                      fill={
                        (hover || draft.rating || 0) >= n
                          ? 'currentColor'
                          : 'none'
                      }
                      aria-hidden
                    />
                  </label>
                ))}
                {draft.rating && (
                  <button
                    type="button"
                    onClick={() => change({ rating: null })}
                  >
                    Clear
                  </button>
                )}
              </fieldset>
              <p className="fb-meta">
                {stats ? (
                  stats.ratings ? (
                    <>
                      <strong>{stats.average?.toFixed(1)} / 5</strong> ·{' '}
                      {stats.ratings}{' '}
                      {stats.ratings === 1 ? 'rating' : 'ratings'}
                    </>
                  ) : (
                    'No ratings yet'
                  )
                ) : busy ? (
                  'Loading feedback…'
                ) : (
                  'Ratings unavailable'
                )}
              </p>
            </div>
            <div className="fb-fields">
              <input
                name="website"
                hidden
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
              />
              <label>
                Name <span>(optional)</span>
                <input
                  type="text"
                  autoComplete="off"
                  maxLength={60}
                  value={draft.name}
                  onChange={(e) => change({ name: e.target.value })}
                  placeholder="Anonymous"
                />
              </label>
              <label>
                Share your feedback{' '}
                <span className="float-right">
                  {draft.comment.length} / 500
                </span>
                <textarea
                  rows={4}
                  maxLength={500}
                  value={draft.comment}
                  onChange={(e) => change({ comment: e.target.value })}
                  placeholder="What stood out? What could be better?"
                />
              </label>
              <p>
                Comments and names may appear here after review. Leave your name
                blank to stay anonymous. A cookie lets you edit on this browser.
              </p>
              <button className="fb-primary">
                {busy && data
                  ? 'Saving…'
                  : data?.mine
                    ? 'Update Feedback'
                    : 'Submit Feedback'}{' '}
                <ArrowUpRight size={18} aria-hidden />
              </button>
            </div>
          </fieldset>
          <div className="fb-result">
            {error && <p role="alert">{error}</p>}
            {error && !data && (
              <button type="button" disabled={busy} onClick={() => sync()}>
                Retry
              </button>
            )}
            <p role="status">
              {notice}{' '}
              {data?.mine?.comment && 'Comment status · ' + data.mine.status}
            </p>
          </div>
        </form>
        {!!data?.comments.length && (
          <div className="fb-comments">
            <h3>Visitor notes</h3>
            {data.comments.map((item, i) => (
              <figure key={i}>
                <blockquote>{item.comment}</blockquote>
                <figcaption>{item.name || 'Anonymous'}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
