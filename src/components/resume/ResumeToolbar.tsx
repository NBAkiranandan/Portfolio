'use client'

import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Maximize,
  Minimize,
  Minus,
  Plus,
  ScanLine,
} from 'lucide-react'

interface ResumeToolbarProps {
  pdfUrl: string
  pageCount: number
  currentPage: number
  zoom: number
  minZoom: number
  maxZoom: number
  fitToWidth: boolean
  isLoading: boolean
  isFullscreen: boolean
  onPrevPage: () => void
  onNextPage: () => void
  onZoomOut: () => void
  onZoomIn: () => void
  onFitWidth: () => void
  onToggleFullscreen: () => void
}

const toolbarButtonClass =
  'inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#101613] px-2.5 text-xs text-[#cbd5d0] transition duration-200 hover:scale-[1.03] hover:border-emerald-500/35 hover:bg-emerald-500/[0.08] hover:text-[#f2f5f3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100'

export function ResumeToolbar({
  pdfUrl,
  pageCount,
  currentPage,
  zoom,
  minZoom,
  maxZoom,
  fitToWidth,
  isLoading,
  isFullscreen,
  onPrevPage,
  onNextPage,
  onZoomOut,
  onZoomIn,
  onFitWidth,
  onToggleFullscreen,
}: ResumeToolbarProps) {
  return (
    <div className="border-b border-white/[0.07] bg-[#0d120f]/95 px-3 py-3 backdrop-blur-md sm:px-4">
      <div className="flex flex-col gap-3">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-300">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-mono text-xs font-medium text-[#e1e8e4] sm:text-[13px]">
                Akira_Resume.pdf
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.13em] text-[#75817a]">
                {pageCount > 0
                  ? `${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`
                  : isLoading
                    ? 'Loading document'
                    : 'PDF document'}
              </p>
            </div>
          </div>

          <a
            href={pdfUrl}
            download="Akira_Resume.pdf"
            className={toolbarButtonClass}
            aria-label="Download Akira_Resume.pdf"
            title="Download Akira_Resume.pdf"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrevPage}
              disabled={currentPage <= 1 || pageCount === 0}
              className={toolbarButtonClass}
              aria-label="Previous page"
              title="Previous page"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className="min-w-[5rem] text-center font-mono text-[10px] tabular-nums text-[#98a39d]"
              aria-live="polite"
            >
              {pageCount > 0 ? `${currentPage} / ${pageCount}` : '— / —'}
            </span>
            <button
              type="button"
              onClick={onNextPage}
              disabled={currentPage >= pageCount || pageCount === 0}
              className={toolbarButtonClass}
              aria-label="Next page"
              title="Next page"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onZoomOut}
              disabled={zoom <= minZoom}
              className={toolbarButtonClass}
              aria-label="Zoom out"
              title="Zoom out"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className="min-w-[3.25rem] text-center font-mono text-[10px] tabular-nums text-[#98a39d]"
              aria-live="polite"
            >
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={onZoomIn}
              disabled={zoom >= maxZoom}
              className={toolbarButtonClass}
              aria-label="Zoom in"
              title="Zoom in"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onFitWidth}
              className={`${toolbarButtonClass}${
                fitToWidth ? ' border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-200' : ''
              }`}
              aria-label="Fit PDF to width"
              aria-pressed={fitToWidth}
              title="Fit to width"
            >
              <ScanLine className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Fit</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className={toolbarButtonClass}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
              aria-pressed={isFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
