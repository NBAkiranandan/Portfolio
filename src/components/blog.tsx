import Link from 'next/link'
import { getSortedPostsData } from '@/lib/blog'
import { Archive } from './journal'
import { SectionHeader } from './motion'
export function Blog() {
  return (
    <section id="blog" className="module">
      <div className="wrap">
        <div className="between workhead">
          <SectionHeader
            index="06"
            label="Technical writing"
            title="Engineering journal"
          />
          <Link href="/blog">Full archive ↗</Link>
        </div>
        <Archive posts={getSortedPostsData()} />
      </div>
    </section>
  )
}
