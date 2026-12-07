'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Copy, Check } from 'lucide-react'
import { EASE_OUT_EXPO } from './motion'

type TabKey = 'profile' | 'stack' | 'focus'

const tabs: { key: TabKey; filename: string; rawText: string }[] = [
  {
    key: 'profile',
    filename: 'developer.ts',
    rawText: `export const developer = {
  name: "NB Akiranandan",
  education: "B.Tech CSE (Expected 2028) · 8.46 CGPA",
  internship: "Software Development Intern @ Aditya University",
  location: "Kurnool, Andhra Pradesh, India",
  focus: [
    "Full-Stack (Next.js, React, Node.js, MERN)",
    "Java Backend (Spring Boot, REST APIs)",
    "Databases (PostgreSQL, MongoDB, SQL)",
    "AI Systems (RAG & Agentic AI)",
  ],
  seeking: "Software Engineering & SDE Internships",
}`,
  },
  {
    key: 'stack',
    filename: 'stack.json',
    rawText: `{
  "languages": ["Java", "C++", "Python", "JavaScript", "TypeScript"],
  "frontend": ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  "backend": ["Spring Boot", "Node.js", "Express.js", "REST APIs"],
  "aiAndData": ["RAG", "Agentic AI", "PostgreSQL", "MongoDB", "SQL"]
}`,
  },
  {
    key: 'focus',
    filename: 'current.sh',
    rawText: `$ whoami
nb-akiranandan // full-stack, java backend & ai developer

$ ls ./builds
[01] DevPilot   (Next.js + Spring Boot + PostgreSQL + RAG)
[02] OBCPMP     (Deployed Live · curriculumportal.adityauniversity.in)
[03] AVVJ Cart  (Java Swing + JDBC + SQL + OOP)

$ status --ready
> Seeking Software Engineering & SDE internship roles.`,
  },
]

export function HeroTerminal() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile')
  const [copied, setCopied] = useState(false)

  const currentTab = tabs.find((t) => t.key === activeTab) || tabs[0]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.rawText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="relative rounded-xl border border-white/[0.09] bg-[#0b0f0d]/95 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#101613]/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <div
            className="flex items-center gap-1"
            role="tablist"
            aria-label="Developer specification files"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative px-2.5 py-1 rounded font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500 ${
                    selected ? 'text-emerald-300' : 'text-[#7c8781] hover:text-[#cbd5d0]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="terminal-tab-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded bg-emerald-500/10 border border-emerald-500/25"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.filename}</span>
                </button>
              )
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] text-[#7c8781] hover:text-[#f2f5f3] hover:bg-white/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500"
          aria-label={`Copy ${currentTab.filename}`}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="p-5 font-mono text-[12px] sm:text-[12.5px] leading-[1.7] overflow-x-auto min-h-[296px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          >
            {activeTab === 'profile' && <ProfileSnippet />}
            {activeTab === 'stack' && <StackSnippet />}
            {activeTab === 'focus' && <FocusSnippet />}
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#64706a]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>workspace // ready</span>
          </span>
          <span>akiranandan.cv</span>
        </div>
      </div>
    </div>
  )
}

function Line({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <div className="flex">
      <span className="w-7 shrink-0 select-none text-[#47524c] text-right pr-3">{num}</span>
      <span className="whitespace-pre">{children}</span>
    </div>
  )
}

function ProfileSnippet() {
  return (
    <div className="text-[#cbd5d0]">
      <Line num="01">
        <span className="text-emerald-400">export const</span>{' '}
        <span className="text-[#f2f5f3]">developer</span> = {'{'}
      </Line>
      <Line num="02">
        {'  '}
        <span className="text-[#8b9590]">name:</span>{' '}
        <span className="text-emerald-300">&quot;NB Akiranandan&quot;</span>,
      </Line>
      <Line num="03">
        {'  '}
        <span className="text-[#8b9590]">education:</span>{' '}
        <span className="text-emerald-300">&quot;B.Tech CSE (2028) · 8.46 CGPA&quot;</span>,
      </Line>
      <Line num="04">
        {'  '}
        <span className="text-[#8b9590]">location:</span>{' '}
        <span className="text-emerald-300">&quot;Kurnool, India&quot;</span>,
      </Line>
      <Line num="05">
        {'  '}
        <span className="text-[#8b9590]">focus:</span> [
      </Line>
      <Line num="06">
        {'    '}
        <span className="text-emerald-300">&quot;Full-Stack (Next.js, React, MERN)&quot;</span>,
      </Line>
      <Line num="07">
        {'    '}
        <span className="text-emerald-300">&quot;Java Backend (Spring Boot, REST)&quot;</span>,
      </Line>
      <Line num="08">
        {'    '}
        <span className="text-emerald-300">&quot;PostgreSQL &amp; MongoDB Schemas&quot;</span>,
      </Line>
      <Line num="09">
        {'    '}
        <span className="text-emerald-300">&quot;RAG &amp; Agentic AI Systems&quot;</span>,
      </Line>
      <Line num="10">{'  '}],</Line>
      <Line num="11">
        {'  '}
        <span className="text-[#8b9590]">seeking:</span>{' '}
        <span className="text-emerald-300">&quot;SWE &amp; SDE Internships&quot;</span>
      </Line>
      <Line num="12">{'}'}</Line>
    </div>
  )
}

function StackSnippet() {
  return (
    <div className="text-[#cbd5d0]">
      <Line num="01">{'{'}</Line>
      <Line num="02">
        {'  '}
        <span className="text-[#8b9590]">&quot;languages&quot;</span>: [
        <span className="text-emerald-300">&quot;Java&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;C++&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;Python&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;JS&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;TS&quot;</span>],
      </Line>
      <Line num="03">
        {'  '}
        <span className="text-[#8b9590]">&quot;frontend&quot;</span>: [
        <span className="text-emerald-300">&quot;React.js&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;Next.js&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;Tailwind CSS&quot;</span>],
      </Line>
      <Line num="04">
        {'  '}
        <span className="text-[#8b9590]">&quot;backend&quot;</span>: [
        <span className="text-emerald-300">&quot;Spring Boot&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;Node.js&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;Express.js&quot;</span>],
      </Line>
      <Line num="05">
        {'  '}
        <span className="text-[#8b9590]">&quot;ai&quot;</span>: [
        <span className="text-emerald-300">&quot;RAG&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;Agentic AI&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;AI Integration&quot;</span>],
      </Line>
      <Line num="06">
        {'  '}
        <span className="text-[#8b9590]">&quot;databases&quot;</span>: [
        <span className="text-emerald-300">&quot;PostgreSQL&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;MongoDB&quot;</span>,{' '}
        <span className="text-emerald-300">&quot;SQL&quot;</span>]
      </Line>
      <Line num="07">{'}'}</Line>
    </div>
  )
}

function FocusSnippet() {
  return (
    <div className="text-[#cbd5d0] space-y-0.5">
      <div>
        <span className="text-emerald-400">$</span> whoami
      </div>
      <div className="text-[#8b9590] pb-2">nb-akiranandan // full-stack, java &amp; ai developer</div>
      <div>
        <span className="text-emerald-400">$</span> ls ./builds
      </div>
      <div className="text-emerald-300/90">[01] DevPilot (Next.js + Spring Boot + RAG)</div>
      <div className="text-emerald-300/90">[02] OBCPMP (Live · curriculumportal.adityauniversity.in)</div>
      <div className="text-emerald-300/90 pb-2">[03] AVVJ Cart (Java Swing + JDBC + SQL)</div>
      <div>
        <span className="text-emerald-400">$</span> status --ready
      </div>
      <div className="text-[#f2f5f3] flex items-center gap-1.5">
        <span className="text-emerald-400">&gt;</span>
        <span>Seeking SWE &amp; SDE internship opportunities.</span>
        <span className="inline-block w-1.5 h-3.5 bg-emerald-400 animate-pulse" />
      </div>
    </div>
  )
}
