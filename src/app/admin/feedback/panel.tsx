'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Dashboard, FeedbackError, message, request } from '@/lib/feedback'
import { FeedbackTheme } from '@/components/feedback'
const url = '/api/feedback/admin'
export default function Panel() {
  const [data, show] = useState<Dashboard>()
  const [busy, wait] = useState(true)
  const [error, fail] = useState('')
  const [notice, say] = useState('')
  const [page, move] = useState(0)
  const [filters, apply] = useState('')
  async function run(
    method = 'GET',
    body?: unknown,
    query = filters,
    index = page,
  ) {
    wait(true)
    fail('')
    say('')
    try {
      if (method !== 'GET') await request(url, method, body)
      if (method === 'DELETE') {
        show(undefined)
        apply('')
        move(0)
        say('Signed out.')
        return
      }
      const results = await request<Dashboard>(
        url + '?' + query + '&page=' + index,
      )
      if (!results.entries.length && index > 0) {
        show(await request<Dashboard>(url + '?' + query + '&page=0'))
        move(0)
      } else {
        show(results)
        move(index)
      }
      apply(query)
      if (method === 'PATCH') say('Moderation saved.')
    } catch (e) {
      if (e instanceof FeedbackError && e.status === 401) {
        show(undefined)
        apply('')
        move(0)
        if (method === 'GET' && !data) return
      }
      fail(message(e))
    } finally {
      wait(false)
    }
  }
  useEffect(() => {
    void run()
    // Drop cached private data when returning via the browser back/forward cache.
    function restore(event: PageTransitionEvent) {
      if (event.persisted) {
        show(undefined)
        void run()
      }
    }
    window.addEventListener('pageshow', restore)
    return () => window.removeEventListener('pageshow', restore)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <main className="fb fb-admin">
      <div className="fb-wrap">
        <FeedbackTheme />
        <Link href="/#feedback">← Portfolio</Link>
        <h1>Visitor feedback</h1>
        <div role="status">{busy ? 'Loading…' : notice}</div>
        {error && <p role="alert">{error}</p>}
        {!data ? (
          <form
            className="fb-fields"
            onSubmit={(e) => {
              e.preventDefault()
              void run('POST', {
                password: new FormData(e.currentTarget).get('password'),
              })
            }}
          >
            <label>
              Admin password
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />
            </label>
            <button className="fb-primary" disabled={busy}>
              Sign in
            </button>
          </form>
        ) : (
          <fieldset disabled={busy}>
            <div className="fb-row">
              <button onClick={() => run()}>Refresh</button>
              <button onClick={() => run('DELETE')}>Sign out</button>
            </div>
            <Summary stats={data.stats} />
            <h2>Recent submissions</h2>
            <form
              className="fb-row fb-filter"
              onSubmit={(e) => {
                e.preventDefault()
                const query = new URLSearchParams()
                new FormData(e.currentTarget).forEach((v, k) =>
                  query.set(k, String(v)),
                )
                void run('GET', undefined, query.toString(), 0)
              }}
            >
              <label>
                Rating
                <select name="rating">
                  <option value="">All ratings</option>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} ★
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Reaction
                <select name="reaction">
                  <option value="">All reactions</option>
                  <option value="like">Like</option>
                  <option value="dislike">Dislike</option>
                </select>
              </label>
              <label>
                From (UTC)
                <input type="date" name="from" />
              </label>
              <label>
                Through (UTC)
                <input type="date" name="to" />
              </label>
              <button className="fb-primary">Apply filters</button>
              <button type="reset" onClick={() => run('GET', undefined, '', 0)}>
                Reset
              </button>
            </form>
            {!data.entries.length && <p>No matching submissions.</p>}
            {data.entries.map(
              ({
                id,
                revision,
                name,
                created_at,
                comment,
                status,
                reaction,
                rating,
              }) => (
                <article key={id}>
                  <p className="fb-meta">
                    {new Date(created_at).toUTCString()}{' '}
                    {rating && ' · ' + rating + ' ★'}{' '}
                    {reaction && ' · ' + reaction} {comment && ' · ' + status}
                  </p>
                  {comment && (
                    <>
                      <h3>{name || 'Anonymous'}</h3>
                      <blockquote>{comment}</blockquote>
                      <div className="fb-row">
                        {(['approved', 'hidden', 'delete'] as const).map(
                          (action, i) => (
                            <button
                              key={action}
                              disabled={status === action}
                              onClick={() => {
                                if (
                                  action !== 'delete' ||
                                  confirm(
                                    'Permanently delete this comment and name? Any rating and reaction will remain.',
                                  )
                                )
                                  void run('PATCH', { id, revision, action })
                              }}
                            >
                              {['Approve', 'Hide', 'Delete'][i]}
                            </button>
                          ),
                        )}
                      </div>
                    </>
                  )}
                </article>
              ),
            )}
            <div className="fb-row">
              <button
                disabled={!page}
                onClick={() => run('GET', undefined, filters, page - 1)}
              >
                Previous
              </button>{' '}
              Page {page + 1}{' '}
              <button
                disabled={!data.more}
                onClick={() => run('GET', undefined, filters, page + 1)}
              >
                Next
              </button>
            </div>
          </fieldset>
        )}
      </div>
    </main>
  )
}

function Summary({ stats: s }: { stats: Dashboard['stats'] }) {
  const votes = s.likes + s.dislikes
  return (
    <div className="fb-grid fb-summary">
      <div>
        <h2>All submissions</h2>
        <dl>
          {Object.entries({
            Submissions: s.total,
            'Average rating':
              s.average == null ? '—' : s.average.toFixed(1) + ' / 5',
            Likes: s.likes,
            Dislikes: s.dislikes,
            'Positive reactions': votes
              ? Math.round((100 * s.likes) / votes) + '%'
              : '—',
          }).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>Rating distribution</h2>
        {[5, 4, 3, 2, 1].map((n) => (
          <div key={n}>
            {n} ★{' '}
            <meter
              aria-label={n + ' star ratings'}
              min={0}
              max={s.ratings || 1}
              value={s.distribution[n - 1]}
            />
            {s.distribution[n - 1]}
          </div>
        ))}
      </div>
    </div>
  )
}
