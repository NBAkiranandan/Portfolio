import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Archive } from '@/components/journal'
import { getSortedPostsData } from '@/lib/blog'
const title = 'Engineering journal',
  description =
    'Study notes by NB Akiranandan on Java, data structures and full-stack development.'
export const metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { title, description, url: '/blog', images: ['/share.png'] },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    images: ['/share.png'],
  },
}
export default function Journal() {
  return (
    <>
      <Header />
      <main id="main-content" className="wrap journal">
        <Link href="/#blog">← Portfolio</Link>
        <h1>{title}</h1>
        <Archive posts={getSortedPostsData()} />
      </main>
      <Footer />
    </>
  )
}
