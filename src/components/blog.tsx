import Link from 'next/link'
import { ArrowUpRight, Calendar, Clock } from 'lucide-react'
import { getSortedPostsData } from '@/lib/blog'
import { SectionHeader, Reveal } from './motion'

export async function Blog() {
  const posts = await getSortedPostsData()

  return (
    <section
      id="blog"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-ink/[0.06] bg-panel/50"
      aria-labelledby="blog-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="06"
              label="Technical Writing"
              title="Notes, Guides & Engineering Logs"
              description="Documenting full-stack architecture patterns, Data Structures & Algorithms study paths, and software engineering notes."
              id="blog-heading"
            />
          </div>

          <Reveal delay={0.1}>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 rounded-lg border border-ink/[0.1] bg-basepage px-4 py-2.5 font-mono text-xs text-ink hover:border-emerald-500/40 hover:text-accentink transition-colors self-start sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <span>All Articles</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="rounded-2xl border border-ink/[0.08] bg-basepage divide-y divide-white/[0.07] overflow-hidden">
          {posts.slice(0, 6).map((post, idx) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block p-6 sm:p-7 hover:bg-panel transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
            >
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center">
                <div className="lg:col-span-3 flex flex-wrap items-center gap-4 font-mono text-xs text-quiet">
                  <span className="text-accentink/80">0{idx + 1}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-ink group-hover:text-accentink transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-quiet line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-ink/[0.07] bg-panel px-2.5 py-1 font-mono text-[11px] text-quiet"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-quiet group-hover:text-accentink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </article>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
