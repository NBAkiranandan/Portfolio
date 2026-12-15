'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import {
  FileText,
  Maximize,
  Minimize,
  Minus,
  Plus,
  MoveHorizontal,
  Scan,
  Search,
} from 'lucide-react'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

const PDF_URL = '/resume.pdf'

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
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-quiet">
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
    <div
      className="grid min-h-[380px] place-items-center px-5 py-10 text-center"
      role="alert"
    >
      <div className="max-w-sm">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.06] text-amber-300">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-lg font-medium text-ink">
          The inline preview is unavailable
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-quiet">
          Open or download the original PDF to read the document in your
          browser.
        </p>
        <a
          href={PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-4 text-sm font-medium text-accentink transition hover:bg-emerald-500/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Open original PDF
        </a>
      </div>
    </div>
  )
}

export default function ResumeViewer() {
  const shell = useRef<HTMLDivElement>(null),
    viewport = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false),
    [overlay, setOverlay] = useState(false)
  const [dimensions, size] = useState([0, 0]),
    [ratio, aspect] = useState(595.28 / 841.89)
  const [fit, setFit] = useState<'page' | 'width' | 'custom'>('page'),
    [zoom, setZoom] = useState(1)
  const [ready, loaded] = useState(false),
    [query, search] = useState(''),
    [hit, setHit] = useState(-1),
    [count, total] = useState(0)
  const [layer, rendered] = useState(0)
  // A new callback on each render rebuilds the text layer and clears search matches.
  const textReady = useCallback(() => rendered((v) => v + 1), [])
  const fullscreen = full || overlay
  const w = Math.max(160, dimensions[0] - 26)
  const pageWidth = Math.round(
    fit === 'page'
      ? Math.min(w, (dimensions[1] - 38) * ratio)
      : w * (fit === 'width' ? 1 : zoom),
  )
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) =>
      size([entry.contentRect.width, entry.contentRect.height]),
    )
    ro.observe(viewport.current!)
    const update = () => setFull(document.fullscreenElement === shell.current)
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOverlay(false)
    }
    document.addEventListener('fullscreenchange', update)
    window.addEventListener('keydown', close)
    return () => {
      ro.disconnect()
      document.removeEventListener('fullscreenchange', update)
      window.removeEventListener('keydown', close)
    }
  }, [])
  useEffect(() => {
    const spans = Array.from(
      viewport.current!.querySelectorAll<HTMLElement>(
        '.react-pdf__Page__textContent span[role="presentation"]',
      ),
    )
    const matches = spans.filter(
      (s) =>
        query.trim() &&
        s.textContent?.toLowerCase().includes(query.trim().toLowerCase()),
    )
    spans.forEach((s) => s.classList.remove('found'))
    total(matches.length)
    const target = matches[hit < 0 ? 0 : hit % matches.length]
    if (target) {
      target.classList.add('found')
      const view = viewport.current!
      const box = view.getBoundingClientRect(),
        match = target.getBoundingClientRect()
      view.scrollTop += match.top - box.top - box.height / 2
      if (match.left < box.left || match.right > box.right)
        view.scrollLeft += match.left - box.left - 16
    }
  }, [query, hit, layer])
  async function toggle() {
    if (overlay) {
      setOverlay(false)
      return
    }
    if (full) {
      await document.exitFullscreen()
      return
    }
    try {
      await shell.current!.requestFullscreen()
    } catch {
      setOverlay(true)
    }
  }
  const change = (delta: number) => {
    setFit('custom')
    setZoom(Math.min(3, Math.max(0.25, pageWidth / w + delta)))
  }
  return (
    <div ref={shell} className={'pdf-lab ' + (fullscreen ? 'full' : '')}>
      <div className="pdf-tools" role="group" aria-label="PDF controls">
        <span className="sr-only" role="status">
          {query &&
            (count ? 'Match ' + (hit + 1) + ' of ' + count : 'No matches')}
        </span>
        <label>
          <Search size={16} />
          <input
            type="search"
            aria-label="Search PDF"
            placeholder="Find text"
            title="Enter for next, Shift + Enter for previous"
            value={query}
            onChange={(e) => {
              search(e.target.value)
              setHit(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter')
                setHit(
                  (i) =>
                    (i + (e.shiftKey ? -1 : 1) + count) % Math.max(1, count),
                )
            }}
          />
        </label>
        {query && (
          <button
            onClick={() => setHit((i) => (i + 1) % Math.max(1, count))}
            aria-label="Next match"
            disabled={!count}
          >
            {count ? hit + 1 : 0}/{count} ↓
          </button>
        )}
        <button
          aria-label="Zoom out"
          disabled={!ready || pageWidth / w <= 0.251}
          onClick={() => change(-0.15)}
        >
          <Minus />
        </button>
        <span>{Math.round((pageWidth / w) * 100)}%</span>
        <button
          aria-label="Zoom in"
          disabled={!ready || pageWidth / w >= 2.999}
          onClick={() => change(0.15)}
        >
          <Plus />
        </button>
        <button
          aria-label="Fit PDF to width"
          aria-pressed={fit === 'width'}
          onClick={() => setFit('width')}
        >
          <MoveHorizontal />
          Width
        </button>
        <button
          aria-label="Fit to page"
          aria-pressed={fit === 'page'}
          onClick={() => setFit('page')}
        >
          <Scan />
          Page
        </button>
        <button
          aria-label={fullscreen ? 'Exit fullscreen' : 'View fullscreen'}
          onClick={toggle}
        >
          {fullscreen ? <Minimize /> : <Maximize />}
        </button>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Open ↗
        </a>
      </div>
      <div
        ref={viewport}
        className="pdf-window"
        role="region"
        aria-label="Original résumé"
        tabIndex={0}
      >
        <Document
          file={PDF_URL}
          loading={<LoadingDocument />}
          error={<UnavailableDocument />}
        >
          {pageWidth > 0 && (
            <div className="resume-pdf-page" style={{ width: pageWidth }}>
              <Page
                width={pageWidth}
                pageNumber={1}
                onLoadSuccess={(p) => {
                  aspect(p.originalWidth / p.originalHeight)
                  loaded(true)
                }}
                onRenderTextLayerSuccess={textReady}
                renderAnnotationLayer
                renderTextLayer
                error={<UnavailableDocument />}
                devicePixelRatio={Math.min(
                  devicePixelRatio,
                  2,
                  3000 / pageWidth,
                )}
              />
            </div>
          )}
        </Document>
      </div>
    </div>
  )
}
