import type { Metadata, Viewport } from 'next'
import font from 'next/font/local'
import './globals.css'
import './protocol.css'
import { Providers } from '@/components/providers'
import { siteConfig } from '@/data/portfolio'

const inter = font({
  src: './inter.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = font({
  src: './space.woff2',
  weight: '300 700',
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = font({
  src: './mono.woff2',
  weight: '100 800',
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'NB Akiranandan — Full-Stack, Java Backend & AI Developer',
    template: '%s | NB Akiranandan',
  },
  description:
    'Portfolio of NB Akiranandan — Computer Science Engineering student skilled in Java, Spring Boot, React, Next.js, Node.js, PostgreSQL, MongoDB, RAG, and Agentic AI.',
  keywords: [
    'NB Akiranandan',
    'NBAkiranandan',
    'akiranandan.cv',
    'Software Engineer',
    'Java Backend Developer',
    'Spring Boot',
    'Next.js',
    'React.js',
    'TypeScript',
    'PostgreSQL',
    'MongoDB',
    'RAG',
    'Agentic AI',
    'MERN Stack',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    images: [
      {
        url: '/share.png',
        width: 1200,
        height: 630,
        alt: 'NB Akiranandan, Software Engineer',
      },
    ],
    locale: 'en_US',
    url: siteConfig.siteUrl,
    title: 'NB Akiranandan — Full-Stack, Java Backend & AI Developer',
    description:
      'Computer Science Engineering student building full-stack web apps, Java Spring Boot backends, and RAG/Agentic AI systems.',
    siteName: 'NB Akiranandan',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/share.png'],
    title: 'NB Akiranandan — Full-Stack, Java Backend & AI Developer',
    description:
      'Full-Stack, Java Spring Boot, Next.js, PostgreSQL, MongoDB, and RAG/Agentic AI developer.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0b0c',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.mode=['ultron','vision'].includes(localStorage.interface)?localStorage.interface:'jarvis'}catch{}",
          }}
        />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-basepage font-sans text-ink antialiased selection:bg-emerald-500/30 selection:text-accentink">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
