'use client'

import Link from 'next/link'
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { siteConfig } from '@/data/portfolio'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="border-t border-white/[0.08] bg-[#060807] px-4 sm:px-6 lg:px-8 py-12"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.06]">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald-500/30 bg-emerald-500/10 font-mono text-[11px] font-semibold text-emerald-400">
                {siteConfig.initials}
              </span>
              <span className="font-display text-base font-semibold text-[#f2f5f3]">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#7c8781] leading-relaxed">
              MERN Stack Developer &amp; CSE Student building role-based full-stack web applications
              with strong foundations in OOP, DBMS, and DSA.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#8b9590]"
            aria-label="Footer navigation"
          >
            <Link href="/#about" className="hover:text-emerald-400 transition-colors">
              About
            </Link>
            <Link href="/#skills" className="hover:text-emerald-400 transition-colors">
              Skills
            </Link>
            <Link href="/#projects" className="hover:text-emerald-400 transition-colors">
              Projects
            </Link>
            <Link href="/#education" className="hover:text-emerald-400 transition-colors">
              Education
            </Link>
            <Link href="/#resume" className="hover:text-emerald-400 transition-colors">
              Resume
            </Link>
            <Link href="/blog" className="hover:text-emerald-400 transition-colors">
              Writing
            </Link>
            <Link href="/#contact" className="hover:text-emerald-400 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md border border-white/[0.07] bg-[#0b0f0d] text-[#8b9590] hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md border border-white/[0.07] bg-[#0b0f0d] text-[#8b9590] hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="p-2 rounded-md border border-white/[0.07] bg-[#0b0f0d] text-[#8b9590] hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.phoneHref}
              className="p-2 rounded-md border border-white/[0.07] bg-[#0b0f0d] text-[#8b9590] hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
              aria-label="Call mobile number"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#0b0f0d] px-3 py-2 font-mono text-[11px] text-[#9ca6a1] hover:text-emerald-300 hover:border-emerald-500/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#64706a]">
          <p>&copy; {currentYear} {siteConfig.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
          <p>{siteConfig.location} · {siteConfig.phone}</p>
        </div>
      </div>
    </footer>
  )
}
