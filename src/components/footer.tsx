'use client'

import Link from 'next/link'
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { siteConfig } from '@/data/portfolio'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <footer
      className="border-t border-ink/[0.08] bg-basepage px-4 sm:px-6 lg:px-8 py-12"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-ink/[0.06]">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald-500/30 bg-emerald-500/10 font-mono text-[11px] font-semibold text-accentink">
                {siteConfig.initials}
              </span>
              <span className="font-display text-base font-semibold text-ink">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-quiet leading-relaxed">
              Full-Stack, Java Backend &amp; AI Systems Developer building Next.js, Spring Boot,
              MERN, and RAG-powered software.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-quiet"
            aria-label="Footer navigation"
          >
            <Link href="/#about" className="hover:text-accentink transition-colors">
              About
            </Link>
            <Link href="/#skills" className="hover:text-accentink transition-colors">
              Skills
            </Link>
            <Link href="/#projects" className="hover:text-accentink transition-colors">
              Projects
            </Link>
            <Link href="/#education" className="hover:text-accentink transition-colors">
              Experience
            </Link>
            <Link href="/#resume" className="hover:text-accentink transition-colors">
              Resume
            </Link>
            <Link href="/blog" className="hover:text-accentink transition-colors">
              Writing
            </Link>
            <Link href="/#contact" className="hover:text-accentink transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md border border-ink/[0.07] bg-panel text-quiet hover:text-accentink hover:border-emerald-500/30 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md border border-ink/[0.07] bg-panel text-quiet hover:text-accentink hover:border-emerald-500/30 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="p-2 rounded-md border border-ink/[0.07] bg-panel text-quiet hover:text-accentink hover:border-emerald-500/30 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.phoneHref}
              className="p-2 rounded-md border border-ink/[0.07] bg-panel text-quiet hover:text-accentink hover:border-emerald-500/30 transition-colors"
              aria-label="Call mobile number"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-ink/[0.08] bg-panel px-3 py-2 font-mono text-[11px] text-quiet hover:text-accentink hover:border-emerald-500/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-quiet">
          <p>&copy; {currentYear} {siteConfig.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
          <p>{siteConfig.location} · {siteConfig.phone}</p>
        </div>
      </div>
    </footer>
  )
}
