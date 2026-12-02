'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/data/portfolio'
import { EASE_OUT_EXPO } from './motion'

const navItems = [
  { id: 'hero', href: '#hero', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'resume', href: '#resume', label: 'Resume' },
  { id: 'blog', href: '#blog', label: 'Writing' },
  { id: 'contact', href: '#contact', label: 'Contact' },
]

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>(isHome ? 'hero' : 'blog')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) {
      setActiveSection('blog')
      return
    }

    const sectionIds = navItems.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
      setIsMobileMenuOpen(false)
      if (!isHome) return
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        setActiveSection(id)
      }
    },
    [isHome]
  )

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-[#060807]/85 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href={isHome ? '#hero' : '/'}
            onClick={(e) => handleNavClick(e, 'hero', '#hero')}
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md px-1 py-1"
            aria-label="NBAkiranandan — Back to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-semibold tracking-wider text-emerald-400 transition-colors group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15">
              NBA
            </span>
            <span className="hidden sm:inline-block font-mono text-xs tracking-wide text-[#9ca6a1] group-hover:text-[#f2f5f3] transition-colors">
              akiranandan<span className="text-emerald-400">.dev</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.07] bg-[#0b0f0d]/80 px-1.5 py-1 backdrop-blur-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              const linkHref = isHome ? item.href : `/${item.href}`

              return (
                <Link
                  key={item.id}
                  href={linkHref}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isActive ? 'text-[#f2f5f3]' : 'text-[#8b9590] hover:text-[#f2f5f3]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.07] border border-emerald-500/25"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md text-[#8b9590] hover:text-[#f2f5f3] hover:bg-white/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="GitHub profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md text-[#8b9590] hover:text-[#f2f5f3] hover:bg-white/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <Link
              href={isHome ? '#contact' : '/#contact'}
              onClick={(e) => handleNavClick(e, 'contact', '#contact')}
              className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-white/[0.08] bg-[#0b0f0d] text-[#cbd5d0] hover:text-[#f2f5f3] hover:border-emerald-500/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="lg:hidden overflow-hidden border-t border-white/[0.08]"
            >
              <div className="py-4 space-y-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id
                  const linkHref = isHome ? item.href : `/${item.href}`

                  return (
                    <Link
                      key={item.id}
                      href={linkHref}
                      onClick={(e) => handleNavClick(e, item.id, item.href)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25'
                          : 'text-[#9ca6a1] hover:text-[#f2f5f3] hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-[#64706a]">#{item.id}</span>
                    </Link>
                  )
                })}

                <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between px-3">
                  <div className="flex items-center gap-3">
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9ca6a1] hover:text-emerald-400 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9ca6a1] hover:text-emerald-400 transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400/80">India</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
