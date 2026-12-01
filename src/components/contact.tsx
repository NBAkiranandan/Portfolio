'use client'

import { useState } from 'react'
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Send,
} from 'lucide-react'
import { siteConfig } from '@/data/portfolio'
import { SectionHeader, Reveal } from './motion'

export function Contact() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)
  const [validationError, setValidationError] = useState('')

  const copyText = async (value: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(value)
      setter(true)
      setTimeout(() => setter(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  const buildDraftBody = () => {
    const senderLine = name.trim() ? `From: ${name.trim()}\n\n` : ''
    return `${senderLine}${message.trim()}`
  }

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) {
      setValidationError('Please enter both a subject and a message before opening your mail client.')
      return
    }
    setValidationError('')
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(buildDraftBody())}`
    window.location.href = mailtoUrl
  }

  const handleCopyDraft = async () => {
    if (!subject.trim() && !message.trim()) {
      setValidationError('Write a subject or message first to copy the draft.')
      return
    }
    setValidationError('')
    const formatted = `To: ${siteConfig.email}\nSubject: ${subject.trim() || '(No subject)'}\n\n${buildDraftBody()}`
    await copyText(formatted, setCopiedDraft)
  }

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#060807]"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          label="Contact"
          title="Let's build something together."
          description="Open to Software Engineer / SDE internships, full-time roles, and full-stack collaborations. Reach out by phone, email, or LinkedIn."
          id="contact-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Channels & Availability */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-white/[0.08] bg-[#0b0f0d] divide-y divide-white/[0.06] overflow-hidden">
              {/* Mobile Number row */}
              <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64706a]">
                      Mobile
                    </p>
                    <p className="text-sm font-medium text-[#f2f5f3] group-hover:text-emerald-300 transition-colors truncate">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => copyText(siteConfig.phone, setCopiedPhone)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#101613] px-3 py-1.5 font-mono text-[11px] text-[#9ca6a1] hover:text-[#f2f5f3] hover:border-emerald-500/35 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Copy mobile number"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Email row */}
              <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64706a]">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#f2f5f3] group-hover:text-emerald-300 transition-colors truncate">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => copyText(siteConfig.email, setCopiedEmail)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#101613] px-3 py-1.5 font-mono text-[11px] text-[#9ca6a1] hover:text-[#f2f5f3] hover:border-emerald-500/35 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 sm:p-5 flex items-center justify-between gap-3 hover:bg-[#101613]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101613] text-[#cbd5d0] group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors shrink-0">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64706a]">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[#f2f5f3]">{siteConfig.githubHandle}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#64706a] group-hover:text-emerald-400 transition-colors" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 sm:p-5 flex items-center justify-between gap-3 hover:bg-[#101613]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101613] text-[#cbd5d0] group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors shrink-0">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64706a]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#f2f5f3]">{siteConfig.linkedinHandle}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#64706a] group-hover:text-emerald-400 transition-colors" />
              </a>

              <div className="p-4 sm:p-5 flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101613] text-[#cbd5d0] shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64706a]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#f2f5f3]">{siteConfig.location}</p>
                </div>
              </div>
            </div>

            {/* Availability card */}
            <div className="rounded-xl border border-white/[0.08] bg-[#0b0f0d] p-5 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Current Focus &amp; Availability</span>
              </div>
              <ul className="space-y-2">
                {siteConfig.availability.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9ca6a1]">
                    <span className="mt-2 h-1 w-1 rounded-full bg-emerald-400/70 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right: Honest Direct Mail Composer */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleOpenMailClient}
              className="rounded-2xl border border-white/[0.09] bg-[#0b0f0d] p-6 sm:p-8 space-y-5"
              noValidate
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#f2f5f3]">
                    Compose a Direct Email
                  </h3>
                  <p className="text-xs text-[#7c8781] mt-0.5">
                    Draft your message here to launch your email client pre-addressed to{' '}
                    <span className="font-mono text-[#cbd5d0]">{siteConfig.email}</span>.
                  </p>
                </div>
                <span className="font-mono text-[11px] rounded border border-white/[0.08] bg-[#060807] px-2.5 py-1 text-[#8b9590]">
                  mailto://direct
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[#9ca6a1] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-lg border border-white/[0.09] bg-[#060807] px-4 py-2.5 text-sm text-[#f2f5f3] placeholder:text-[#4e5953] focus:border-emerald-500/60 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs text-[#9ca6a1] mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Engineering Role / Collaboration"
                    className="w-full rounded-lg border border-white/[0.09] bg-[#060807] px-4 py-2.5 text-sm text-[#f2f5f3] placeholder:text-[#4e5953] focus:border-emerald-500/60 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[#9ca6a1] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your team, role, or engineering project..."
                  className="w-full rounded-lg border border-white/[0.09] bg-[#060807] px-4 py-3 text-sm text-[#f2f5f3] placeholder:text-[#4e5953] focus:border-emerald-500/60 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-colors resize-none"
                />
              </div>

              {validationError && (
                <p className="font-mono text-xs text-amber-400" role="alert">
                  {validationError}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#04110b] hover:bg-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#101613] px-5 py-3 font-mono text-xs text-[#cbd5d0] hover:border-emerald-500/40 hover:text-[#f2f5f3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
