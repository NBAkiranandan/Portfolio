import { ReactNode } from 'react'

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ScrollProgressBar() {
  return <div className="scroll-track" aria-hidden="true" />
}
interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>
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
  const alignment =
    align === 'center'
      ? 'text-center mx-auto items-center'
      : 'text-left items-start'

  return (
    <Reveal className={`flex flex-col ${alignment} max-w-2xl mb-14`}>
      <div className="chapter inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-accentink/90 mb-4">
        <span className="text-accentink/70">{index}</span>
        <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.025em] text-ink leading-[1.12]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[1.0625rem] text-quiet leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  )
}
