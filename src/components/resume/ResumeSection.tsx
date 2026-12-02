'use client'

import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'framer-motion'
import { FileText } from 'lucide-react'

const ResumeViewer = dynamic(() => import('./ResumeViewer'), {
  ssr: false,
  loading: () => (
    <div
      className="grid min-h-[520px] place-items-center rounded-2xl border border-white/[0.08] bg-[#0b0f0d]"
      role="status"
      aria-label="Loading resume viewer"
    >
      <div className="resume-loading-pulse flex flex-col items-center gap-4 text-center">
        <span className="h-10 w-10 rounded-full border-2 border-emerald-400/20 border-t-emerald-400 animate-spin" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590]">
          Preparing document
        </span>
      </div>
    </div>
  ),
})

const documentDetails = [
  { label: 'Document', value: 'Professional Resume' },
  { label: 'Format', value: 'PDF Document' },
  { label: 'Status', value: 'Latest Version' },
  { label: 'Access', value: 'View & Download' },
]

export function ResumeSection() {
  const reduceMotion = useReducedMotion() ?? false
  const revealTransition = {
    duration: reduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1] as const,
  }

  return (
    <section
      id="resume"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-[#060807] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="resume-heading"
    >
      <motion.div
        className="pointer-events-none absolute -top-24 left-[42%] h-[28rem] w-[28rem] rounded-full bg-emerald-500/[0.07] blur-[120px]"
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.45, 0.8, 0.45], scale: [0.96, 1.04, 0.96] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            className="lg:col-span-8"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={revealTransition}
          >
            <p className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400/90">
              <span className="text-emerald-500/70">05</span>
              <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
              <span>MY PROFESSIONAL PROFILE</span>
            </p>

            <h2
              id="resume-heading"
              className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-[#f2f5f3] sm:text-4xl lg:text-[2.9rem]"
            >
              Beyond the Code.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9ca6a1] sm:text-[1.0625rem]">
              A closer look at my journey, technical expertise, projects, and the experiences shaping my development career.
            </p>
          </motion.div>

          <motion.div
            className="lg:col-span-4 lg:justify-self-end"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.12 }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-2">
              <motion.span
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.55)]"
                aria-hidden="true"
                animate={reduceMotion ? undefined : { opacity: [0.7, 1, 0.7], scale: [0.9, 1.12, 0.9] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-200/90 sm:text-[11px]">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <motion.div
            className="min-w-0 lg:col-span-9"
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.08 }}
          >
            <ResumeViewer />
          </motion.div>

          <motion.aside
            className="lg:col-span-3"
            aria-label="Resume document information"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.16 }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0f0d]/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-400/[0.06] blur-3xl" aria-hidden="true" />

              <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400/80">
                    Dossier / 01
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-medium text-[#f2f5f3]">
                    Document record
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-300">
                  <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </div>

              <dl className="relative divide-y divide-white/[0.06]">
                {documentDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start justify-between gap-3 py-4 first:pt-5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#78837d]">
                      {detail.label}
                    </dt>
                    <dd className="text-right text-xs font-medium text-[#d4ddd8]">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="relative mt-1 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-[#7f8a84]">
                The original document is available to view and download in full quality.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}