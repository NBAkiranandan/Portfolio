'use client'

import { ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/80 via-emerald-400 to-emerald-500/80 origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  )
}

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  description?: string
  id?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  id,
  align = 'left',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'

  return (
    <Reveal className={`flex flex-col ${alignment} max-w-2xl mb-14`}>
      <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400/90 mb-4">
        <span className="text-emerald-500/70">{index}</span>
        <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.025em] text-[#f2f5f3] leading-[1.12]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[1.0625rem] text-[#9ca6a1] leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  )
}
