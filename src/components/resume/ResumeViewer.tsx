'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { FileText } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'
import { ResumeActions } from './ResumeActions'
import { ResumeToolbar } from './ResumeToolbar'

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

const PDF_URL = '/resume.pdf'
const MIN_ZOOM = 0.6
const MAX_ZOOM = 1.6

function LoadingDocument() {
  return (
    <div
      className="grid min-h-[380px] place-items-center px-4 py-8"
      role="status"
      aria-label="Loading PDF pages"
    >
      <div className="resume-loading-pulse flex flex-col items-center gap-4 text-center">
        <span
          className="h-10 w-10 rounded-full border-2 border-emerald-400/20 border-t-emerald-400 animate-spin"
          aria-hidden="true"
        />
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
          Open or download the original PDF to read the document in your browser.
        </p>
        <a
          href={PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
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
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false)
  const [isOverlayFullscreen, setIsOverlayFullscreen] = useState(false)

  const isFullscreen = isNativeFullscreen || isOverlayFullscreen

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
      }
    )

    pageRefs.current.forEach((page) => {
      if (page) observer.observe(page)
    })

    return () => observer.disconnect()
  }, [pageCount])

  useEffect(() => {
    const updateFullscreenState = () => {
      setIsNativeFullscreen(document.fullscreenElement === shellRef.current)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOverlayFullscreen) {
        setIsOverlayFullscreen(false)
      }
    }

    document.addEventListener('fullscreenchange', updateFullscreenState)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('fullscreenchange', updateFullscreenState)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOverlayFullscreen])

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

    if (isOverlayFullscreen) {
      setIsOverlayFullscreen(false)
      return
    }

    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen()
      } else if (typeof shell.requestFullscreen === 'function') {
        await shell.requestFullscreen()
      } else {
        setIsOverlayFullscreen(true)
      }
    } catch {
      // Fallback to CSS overlay fullscreen (e.g. mobile Safari or embedded frames)
      setIsOverlayFullscreen(true)
    }
  }, [isOverlayFullscreen])

  const goToPage = useCallback(
    (page: number) => {
      const nextPage = Math.min(pageCount, Math.max(1, page))
      pageRefs.current[nextPage - 1]?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      setCurrentPage(nextPage)
    },
    [pageCount, reduceMotion]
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
    Math.max(240, Math.min((containerWidth || 720) - 28, 900)) * zoom
  )
  const viewerHeightClass = isFullscreen
    ? 'min-h-0 flex-1'
    : 'h-[min(72vh,820px)] min-h-[380px]'

  return (
    <div
      ref={shellRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-[100] flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-[#060807] p-3 sm:p-6'
          : 'relative flex flex-col'
      }
    >
      <ResumeActions
        pdfUrl={PDF_URL}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <div className="rounded-2xl bg-gradient-to-br from-emerald-400/25 via-white/[0.07] to-transparent p-px shadow-[0_28px_90px_rgba(0,0,0,0.36)]">
        <div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0f0d]">
          <ResumeToolbar
            pdfUrl={PDF_URL}
            pageCount={pageCount}
            currentPage={currentPage}
            zoom={zoom}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            fitToWidth={fitToWidth}
            isLoading={isLoading}
            isFullscreen={isFullscreen}
            onPrevPage={() => goToPage(currentPage - 1)}
            onNextPage={() => goToPage(currentPage + 1)}
            onZoomOut={() => zoomBy(-0.1)}
            onZoomIn={() => zoomBy(0.1)}
            onFitWidth={fitWidth}
            onToggleFullscreen={toggleFullscreen}
          />

          <div
            ref={viewportRef}
            className={`${viewerHeightClass} relative overflow-auto overscroll-contain bg-[#080c0a] [scrollbar-color:rgba(110,125,116,0.45)_transparent] [scrollbar-width:thin]`}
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
                      key={`resume-page-${index + 1}`}
                      ref={(node) => {
                        pageRefs.current[index] = node
                      }}
                      data-page={index + 1}
                      aria-label={`Resume page ${index + 1}`}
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
              {pageCount > 0
                ? `Page ${currentPage} of ${pageCount}`
                : isLoading
                  ? 'Loading'
                  : 'Unavailable'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
