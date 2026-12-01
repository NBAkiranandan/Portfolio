'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, Phone, Check, Copy } from 'lucide-react'
import { heroRoles, siteConfig } from '@/data/portfolio'
import { HeroTerminal } from './hero-terminal'
import { EASE_OUT_EXPO } from './motion'

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [emailCopied, setEmailCopied] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setEmailCopied(true)
      setTimeout(() => setEmailCopied(false), 2000)
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-emerald-500/[0.08] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs tracking-wide text-emerald-300">
                Seeking SWE / SDE Intern &amp; Full-Time Roles · {siteConfig.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="space-y-4"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8b9590]">
                00 // Software Engineering · MERN Stack &amp; Core CS
              </p>

              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-6xl lg:text-[4.15rem] font-semibold tracking-[-0.035em] text-[#f2f5f3] leading-[1.04]"
              >
                {siteConfig.name}
              </h1>

              <div className="h-8 sm:h-9 flex items-center overflow-hidden">
                <span className="font-mono text-sm sm:text-base text-emerald-400 mr-2.5 select-none">
                  &gt;
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroRoles[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="font-display text-lg sm:text-2xl font-medium text-[#cbd5d0]"
                  >
                    {heroRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="max-w-xl text-base sm:text-[1.0625rem] text-[#9ca6a1] leading-[1.7]"
            >
              MERN Stack Developer and Computer Science Engineering student building role-based,
              full-stack web applications with React.js, TypeScript, Node.js, Express.js, and
              MongoDB—backed by strong foundations in OOP, DBMS, and DSA in C++ and Java.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#projects')
                }}
                className="group inline-flex items-center gap-2.5 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#04110b] hover:bg-emerald-400 transition-colors shadow-[0_0_28px_-6px_rgba(16,185,129,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060807]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#contact')
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0b0f0d] px-6 py-3 text-sm font-medium text-[#f2f5f3] hover:border-emerald-500/45 hover:bg-[#101613] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span>Get In Touch</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#8b9590] hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                  aria-label="GitHub profile"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-white/15" aria-hidden="true">/</span>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#8b9590] hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-white/15" aria-hidden="true">/</span>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b9590] hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                  aria-label="Phone number"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{siteConfig.phone}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#0b0f0d] px-3 py-1.5 font-mono text-xs text-[#9ca6a1] hover:text-[#f2f5f3] hover:border-emerald-500/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                aria-label="Copy email address"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>{siteConfig.email}</span>
                {emailCopied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#64706a]" aria-hidden="true" />
                )}
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 min-w-0"
          >
            <HeroTerminal />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-14 hidden lg:flex items-center gap-3 text-[#64706a]"
          aria-hidden="true"
        >
          <span className="h-8 w-px bg-gradient-to-b from-emerald-500/60 to-transparent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  )
}
