'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/components/motion'

const documentDetails = [
  { label: 'DOCUMENT', value: 'Professional Resume' },
  { label: 'FORMAT', value: 'PDF Document' },
  { label: 'STATUS', value: 'Latest Version' },
  { label: 'ACCESS', value: 'View & Download' },
]

export function ResumeInfo() {
  const reduceMotion = useReducedMotion() ?? false

  return (
    <motion.aside
      className="lg:col-span-3"
      aria-label="Resume document information"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.16, ease: EASE_OUT_EXPO }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0f0d]/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur sm:p-6">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-400/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400/80">
              Dossier / 01
            </p>
            <h3 className="mt-1.5 font-display text-lg font-medium text-[#f2f5f3]">
              Document Record
            </h3>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-300">
            <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
        </div>

        <dl className="relative divide-y divide-white/[0.06]">
          {documentDetails.map((detail, idx) => (
            <motion.div
              key={detail.label}
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : 0.18 + idx * 0.06,
                ease: EASE_OUT_EXPO,
              }}
              className="flex items-start justify-between gap-3 py-4 first:pt-5"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#78837d]">
                {detail.label}
              </dt>
              <dd className="text-right text-xs font-medium text-[#d4ddd8]">{detail.value}</dd>
            </motion.div>
          ))}
        </dl>

        <p className="relative mt-1 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-[#7f8a84]">
          The original document is available to inspect inline and download in full quality as{' '}
          <span className="font-mono text-[#cbd5d0]">Akira_Resume.pdf</span>.
        </p>
      </div>
    </motion.aside>
  )
}
