'use client'

import { Download, ExternalLink, Maximize, Minimize } from 'lucide-react'

interface ResumeActionsProps {
  pdfUrl: string
  isFullscreen: boolean
  onToggleFullscreen: () => void
}

export function ResumeActions({
  pdfUrl,
  isFullscreen,
  onToggleFullscreen,
}: ResumeActionsProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <a
        href={pdfUrl}
        download="Akira_Resume.pdf"
        className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-emerald-400 px-5 text-sm font-semibold text-[#04110b] shadow-[0_10px_34px_rgba(16,185,129,0.14)] transition duration-200 hover:scale-[1.02] hover:bg-emerald-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        <Download
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
          aria-hidden="true"
        />
        <span>Download Resume</span>
      </a>

      <button
        type="button"
        onClick={onToggleFullscreen}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#0b0f0d]/90 px-5 text-sm font-medium text-[#cbd5d0] transition duration-200 hover:scale-[1.02] hover:border-emerald-500/35 hover:bg-white/[0.04] hover:text-[#f2f5f3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        aria-pressed={isFullscreen}
        title={isFullscreen ? 'Exit fullscreen view' : 'View resume in fullscreen'}
      >
        {isFullscreen ? (
          <Minimize className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Maximize className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}</span>
      </button>

      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-transparent px-4 font-mono text-xs text-[#8b9590] transition-colors hover:border-emerald-500/30 hover:text-emerald-300 sm:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Open Original PDF</span>
      </a>
    </div>
  )
}
