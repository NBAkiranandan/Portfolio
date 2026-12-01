import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ChevronLeft } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getPostData, getAllPostSlugs } from '@/lib/blog'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params
  const post = await getPostData(resolvedParams.slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params
  const post = await getPostData(resolvedParams.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#060807]">
      <Header />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8b9590] hover:text-emerald-400 transition-colors mb-10"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>All Articles</span>
          </Link>

          <header className="mb-10 pb-8 border-b border-white/[0.08]">
            <div className="flex flex-wrap gap-2 mb-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#f2f5f3] leading-[1.14]">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-xs text-[#7c8781]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-emerald-400/80" aria-hidden="true" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-400/80" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </header>

          {post.coverImage && (
            <div className="mb-10 rounded-xl overflow-hidden border border-white/[0.08]">
              <Image
                src={post.coverImage}
                alt={post.title}
                width={1200}
                height={630}
                className="w-full h-auto"
              />
            </div>
          )}

          <div
            className="prose-editorial"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <hr className="my-12 border-white/[0.08]" />

          <nav className="flex items-center justify-between" aria-label="Blog post navigation">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Back to all articles</span>
            </Link>
            <Link
              href="/#contact"
              className="font-mono text-xs text-[#8b9590] hover:text-[#f2f5f3] transition-colors"
            >
              Discuss this post &rarr;
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  )
}
