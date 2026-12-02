'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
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
import { useReducedMotion } from 'framer-motion'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

const PDF_URL = '/resume.pdf'
const MIN_ZOOM = 0.6
const MAX_ZOOM = 1.6

const toolbarButtonClass =
  'inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#101613] px-2.5 text-xs text-[#cbd5d0] transition duration-200 hover:scale-[1.03] hover:border-emerald-500/35 hover:bg-emerald-500/[0.08] hover:text-[#f2f5f3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100'

function LoadingDocument() {
  return (
    <div className="grid min-h-[380px] place-items-center px-4 py-8" role="status" aria-label="Loading PDF pages">
      <div className="resume-loading-pulse flex flex-col items-center gap-4 text-center">
        <span className="h-10 w-10 rounded-full border-2 border-emerald-400/20 border-t-emerald-400 animate-spin" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#89948e]">
          Rendering your resume
        </span>
        <span className="h-1 w-36 overflow-hidden rounded-full bg-white/[0.06]">
          <span className="block h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-500/30 to-emerald-300" />
        </span>
      </div>
    </div>
  )
}

function UnavailableDocument() {
  return (
    <div className="grid min-h-[380px] place-items-center px-5 py-10 text-center" role="alert">
      <div className="max-w-sm">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.06] text-amber-300">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-lg font-medium text-[#f2f5f3]">
          The inline preview is unavailable
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9ca6a1]">
          Open the original PDF to read the document in your browser.
        </p>
        <a
          href={PDF_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-4 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Open original PDF
        </a>
      </div>
    </div>
  )
}

export default function ResumeViewer() {
  const reduceMotion = useReducedMotion() ?? false
  const shellRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const pageRefs = useRef<Array<HTMLDivElement | null>>([])
  const [containerWidth, setContainerWidth] = useState(0)
  const [pageCount, setPageCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [fitToWidth, setFitToWidth] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) setContainerWidth(entry.contentRect.width)
    })

    observer.observe(viewport)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport || pageCount < 1) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visiblePage = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        const nextPage = Number(visiblePage?.target.getAttribute('data-page'))
        if (nextPage > 0) setCurrentPage(nextPage)
      },
      {
        root: viewport,
        threshold: [0.2, 0.45, 0.7],
      },
    )

    pageRefs.current.forEach((page) => {
      if (page) observer.observe(page)
    })

    return () => observer.disconnect()
  }, [pageCount])

  useEffect(() => {
    const updateFullscreenState = () => {
      setIsFullscreen(document.fullscreenElement === shellRef.current)
    }

    document.addEventListener('fullscreenchange', updateFullscreenState)
    return () => document.removeEventListener('fullscreenchange', updateFullscreenState)
  }, [])

  const handleLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setPageCount(numPages)
    setCurrentPage(1)
    setIsLoading(false)
    setHasError(false)
  }, [])

  const handleLoadError = useCallback(() => {
    setIsLoading(false)
    setHasError(true)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    const shell = shellRef.current
    if (!shell) return

    setFullscreenError(false)
    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen()
      } else if (typeof shell.requestFullscreen === 'function') {
        await shell.requestFullscreen()
      } else {
        setFullscreenError(true)
      }
    } catch {
      setFullscreenError(true)
    }
  }, [])

  const goToPage = useCallback(
    (page: number) => {
      const nextPage = Math.min(pageCount, Math.max(1, page))
      pageRefs.current[nextPage - 1]?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      setCurrentPage(nextPage)
    },
    [pageCount, reduceMotion],
  )

  const zoomBy = (amount: number) => {
    setFitToWidth(false)
    setZoom((value) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((value + amount).toFixed(2)))))
  }

  const fitWidth = () => {
    setFitToWidth(true)
    setZoom(1)
  }

  const pageWidth = Math.round(
    Math.max(240, Math.min((containerWidth || 720) - 28, 900)) * zoom,
  )
  const viewerHeightClass = isFullscreen
    ? 'min-h-0 flex-1'
    : 'h-[min(70vh,780px)] min-h-[380px]'

  return (
    <div
      ref={shellRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-[100] flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-[#060807] p-4 sm:p-6'
          : 'relative flex flex-col'
      }
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={PDF_URL}
          download="Akira_Resume.pdf"
          className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-emerald-400 px-5 text-sm font-semibold text-[#04110b] shadow-[0_10px_34px_rgba(16,185,129,0.12)] transition duration-200 hover:scale-[1.02] hover:bg-emerald-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          Download Resume
        </a>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#0b0f0d]/90 px-5 text-sm font-medium text-[#cbd5d0] transition duration-200 hover:scale-[1.02] hover:border-emerald-500/35 hover:bg-white/[0.04] hover:text-[#f2f5f3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          aria-pressed={isFullscreen}
          title="Toggle fullscreen document view"
        >
          {isFullscreen ? (
            <Minimize className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Maximize className="h-4 w-4" aria-hidden="true" />
          )}
          {isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
        </button>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-emerald-400/25 via-white/[0.07] to-transparent p-px shadow-[0_28px_90px_rgba(0,0,0,0.36)]">
        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0f0d]">
          <div className="border-b border-white/[0.07] bg-[#0d120f]/95 px-3 py-3 sm:px-4">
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
                        ? pageCount + (pageCount === 1 ? ' page' : ' pages')
                        : isLoading
                          ? 'Loading document'
                          : 'PDF document'}
                    </p>
                  </div>
                </div>

                <a
                  href={PDF_URL}
                  download="Akira_Resume.pdf"
                  className={toolbarButtonClass}
                  aria-label="Download Akira Resume PDF"
                  title="Download original PDF"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage <= 1 || pageCount === 0}
                    className={toolbarButtonClass}
                    aria-label="Previous page"
                    title="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[5.5rem] text-center font-mono text-[10px] tabular-nums text-[#98a39d]" aria-live="polite">
                    {pageCount > 0 ? currentPage + ' / ' + pageCount : '— / —'}
                  </span>
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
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
                    onClick={() => zoomBy(-0.1)}
                    disabled={zoom <= MIN_ZOOM}
                    className={toolbarButtonClass}
                    aria-label="Zoom out"
                    title="Zoom out"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.5rem] text-center font-mono text-[10px] tabular-nums text-[#98a39d]" aria-live="polite">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => zoomBy(0.1)}
                    disabled={zoom >= MAX_ZOOM}
                    className={toolbarButtonClass}
                    aria-label="Zoom in"
                    title="Zoom in"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={fitWidth}
                    className={
                      toolbarButtonClass +
                      (fitToWidth ? ' border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-200' : '')
                    }
                    aria-label="Fit PDF to width"
                    aria-pressed={fitToWidth}
                    title="Fit to width"
                  >
                    <ScanLine className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleFullscreen}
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

          {fullscreenError && (
            <p className="border-b border-amber-400/15 bg-amber-400/[0.04] px-4 py-2 text-xs text-amber-200/80" role="status">
              Fullscreen is unavailable in this browser. The original PDF remains available below.
            </p>
          )}

          <div
            ref={viewportRef}
            className={
              viewerHeightClass +
              ' relative overflow-auto overscroll-contain bg-[#080c0a] [scrollbar-color:rgba(110,125,116,0.45)_transparent] [scrollbar-width:thin]'
            }
            role="region"
            aria-label="Interactive resume PDF pages"
            aria-busy={isLoading}
          >
            {hasError ? (
              <UnavailableDocument />
            ) : (
              <Document
                file={PDF_URL}
                className="min-h-full"
                onLoadSuccess={handleLoadSuccess}
                onLoadError={handleLoadError}
                onSourceError={handleLoadError}
                loading={<LoadingDocument />}
                error={<UnavailableDocument />}
              >
                <div className="flex min-h-full min-w-full flex-col items-center gap-5 px-3 py-5 sm:gap-6">
                  {Array.from({ length: pageCount }, (_, index) => (
                    <div
                      key={'resume-page-' + (index + 1)}
                      ref={(node) => {
                        pageRefs.current[index] = node
                      }}
                      data-page={index + 1}
                      aria-label={'Resume page ' + (index + 1)}
                      className="resume-pdf-page w-fit max-w-none scroll-mt-4 overflow-hidden rounded-sm bg-white shadow-[0_18px_50px_rgba(0,0,0,0.42)]"
                    >
                      <Page
                        pageNumber={index + 1}
                        width={pageWidth}
                        renderTextLayer
                        renderAnnotationLayer
                      />
                    </div>
                  ))}
                </div>
              </Document>
            )}
          </div>

          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#0d120f]/80 px-3 py-2.5 sm:px-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6f7b74]">
              Original PDF · High-quality rendering
            </p>
            <p className="font-mono text-[10px] tabular-nums text-[#98a39d]" aria-live="polite">
              {pageCount > 0 ? 'Page ' + currentPage + ' of ' + pageCount : isLoading ? 'Loading' : 'Unavailable'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}