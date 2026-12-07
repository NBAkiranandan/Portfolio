import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { siteConfig } from '@/data/portfolio'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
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
    locale: 'en_US',
    url: siteConfig.siteUrl,
    title: 'NB Akiranandan — Full-Stack, Java Backend & AI Developer',
    description:
      'Computer Science Engineering student building full-stack web apps, Java Spring Boot backends, and RAG/Agentic AI systems.',
    siteName: 'NB Akiranandan',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NB Akiranandan — Full-Stack, Java Backend & AI Developer',
    description:
      'Full-Stack, Java Spring Boot, Next.js, PostgreSQL, MongoDB, and RAG/Agentic AI developer.',
  },
}

export const viewport: Viewport = {
  themeColor: '#060807',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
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
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-[#060807] font-sans text-[#f2f5f3] antialiased selection:bg-emerald-500/30 selection:text-emerald-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
