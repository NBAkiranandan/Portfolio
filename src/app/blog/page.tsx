import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowUpRight, ChevronLeft, BookOpen } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getSortedPostsData } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Writing & Technical Logs',
  description:
    'Engineering notes, tutorials, and reflections on full-stack MERN development, Data Structures & Algorithms, and Flutter.',
}

export default async function BlogPage() {
  const posts = await getSortedPostsData()

  return (
    <div className="min-h-screen bg-[#060807]">
      <Header />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8b9590] hover:text-emerald-400 transition-colors mb-10"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <header className="mb-14 pb-8 border-b border-white/[0.08]">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400/90 mb-4">
              <span>05</span>
              <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
              <span>Technical Writing</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#f2f5f3]">
              Notes, Guides &amp; Logs
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#9ca6a1] max-w-2xl leading-relaxed">
              Practical write-ups covering full-stack MERN architecture, structured DSA preparation,
              and cross-platform mobile development.
            </p>
          </header>

          {posts.length > 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#0b0f0d] divide-y divide-white/[0.07] overflow-hidden">
              {posts.map((post, idx) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block p-6 sm:p-8 hover:bg-[#101613] transition-colors"
                >
                  <article className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4 font-mono text-xs text-[#64706a]">
                        <span className="text-emerald-400/80">0{idx + 1}</span>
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

                      <ArrowUpRight className="h-4 w-4 text-[#64706a] group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#f2f5f3] group-hover:text-emerald-300 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-sm sm:text-[15px] text-[#9ca6a1] leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/[0.07] bg-[#060807] px-2.5 py-1 font-mono text-[11px] text-[#9ca6a1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 rounded-2xl border border-white/[0.08] bg-[#0b0f0d]">
              <BookOpen className="h-12 w-12 mx-auto text-[#47524c] mb-4" />
              <h2 className="font-display text-xl font-semibold text-[#f2f5f3] mb-2">
                No articles published yet
              </h2>
              <p className="text-sm text-[#8b9590]">Check back soon for new engineering notes.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
