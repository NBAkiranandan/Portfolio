'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, ArrowUpRight } from 'lucide-react'
import type { Entry } from '@/lib/blog'

export function Archive({ posts }: { posts: Entry[] }) {
  const [term, search] = useState(''),
    [topic, choose] = useState('All')
  const tags = ['All', ...Array.from(new Set(posts.flatMap((p) => p.tags)))]
  const matches = posts.filter(
    (p) =>
      (topic === 'All' || p.tags.includes(topic)) &&
      [p.title, p.excerpt, ...p.tags]
        .join(' ')
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  )
  return (
    <div className="archive">
      <div className="filters">
        <label>
          <Search size={16} />
          <input
            type="search"
            placeholder="Search the index"
            aria-label="Search the journal"
            value={term}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        {tags.map((t) => (
          <button key={t} aria-pressed={topic === t} onClick={() => choose(t)}>
            {t}
          </button>
        ))}
      </div>
      <small role="status">
        {matches.length} of {posts.length} entries
      </small>
      <div key={topic}>
        {matches.map((p) => (
          <article key={p.slug}>
            <small>
              LOG　 /　 0{posts.indexOf(p) + 1}
              <br />
              {p.readTime}
            </small>
            <div>
              <h3>
                <Link href={'/blog/' + p.slug}>
                  {p.title} <ArrowUpRight size={22} />
                </Link>
              </h3>
              <small>{p.tags.join('　 /　 ')}</small>
              <details>
                <summary>Abstract</summary>
                <p>{p.excerpt}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
      {!matches.length && (
        <button
          onClick={() => {
            choose('All')
            search('')
          }}
        >
          No matches · Clear filters
        </button>
      )}
    </div>
  )
}
export function ReadingTools({ headings }: { headings: string[] }) {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const body = document.querySelector<HTMLElement>('.prose-editorial')!
    const update = () => {
      const { top, height } = body.getBoundingClientRect()
      if (bar.current)
        bar.current.style.transform =
          'scaleX(' +
          Math.min(1, Math.max(0, (innerHeight - top) / height)) +
          ')'
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    const buttons = Array.from(body.querySelectorAll('pre')).map((block) => {
      const button = document.createElement('button')
      button.textContent = 'Copy code'
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(
            block.querySelector('code')!.textContent!,
          )
          button.textContent = 'Copied'
        } catch {
          button.textContent = 'Select code to copy'
        }
      }
      block.before(button)
      return button
    })
    return () => {
      buttons.forEach((b) => b.remove())
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <nav className="contents" aria-label="In this article">
      <div ref={bar} aria-hidden />
      {headings.map((h, i) => (
        <a key={h} href={'#part-' + (i + 1)}>
          0{i + 1}　{h}
        </a>
      ))}
    </nav>
  )
}
