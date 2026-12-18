import type { Metadata, Viewport } from 'next'
import font from 'next/font/local'
import './globals.css'
import './protocol.css'
import './feedback.css'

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
  preload: false,
  display: 'swap',
})

const title = 'NB Akiranandan | Software Engineer · Java Full-Stack Developer'
const description =
  'NB Akiranandan’s developer portfolio. Explore DevPilot, a GitHub repository intelligence platform, and full-stack engineering at Aditya University. Open to AI Engineering internships.'
const preview = {
  title,
  description,
  images: [
    {
      url: '/share.png',
      width: 1200,
      height: 630,
      alt: 'NB Akiranandan · Software Engineer',
    },
  ],
}
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: '%s | NB Akiranandan' },
  description,
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  openGraph: {
    ...preview,
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    locale: 'en_US',
  },
  twitter: { ...preview, card: 'summary_large_image' },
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
        {children}
      </body>
    </html>
  )
}
