'use client'
import { useState, useRef, useEffect } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Pause,
  Play,
  Layers,
  AudioLines,
  Github,
  Linkedin,
  Mail,
  Phone,
  Check,
} from 'lucide-react'
import { siteConfig as me } from '@/data/portfolio'
export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [expanded, expand] = useState(false),
    [paused, pause] = useState(false),
    [boot, setBoot] = useState(false),
    [copied, copy] = useState(false)
  const timer = useRef<number>()
  useEffect(() => {
    let cancelled = false,
      dispose: (() => void) | undefined,
      init = 0
    try {
      if (
        !sessionStorage.getItem('assembled') &&
        !matchMedia('(prefers-reduced-motion:reduce)').matches
      ) {
        setBoot(true)
        init = window.setTimeout(() => setBoot(false), 1950)
        queueMicrotask(() => {
          if (!cancelled) sessionStorage.setItem('assembled', '1')
        })
      }
    } catch {}
    void import('./reactor')
      .then(({ render }) => {
        if (canvas.current && !cancelled) dispose = render(canvas.current)
      })
      .catch(() => canvas.current?.classList.remove('ready'))
    return () => {
      cancelled = true
      dispose?.()
      clearTimeout(init)
      clearTimeout(timer.current)
    }
  }, [])
  async function email() {
    try {
      await navigator.clipboard.writeText(me.email)
      copy(true)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => copy(false), 1800)
    } catch {
      location.href = 'mailto:' + me.email
    }
  }
  return (
    <section id="hero" data-boot={boot}>
      <div className="stage">
        <div className="identity">
          <div className="kicker">
            <i />
            Available for internships
          </div>
          <h1>
            NB Akiranandan<span>.</span>
          </h1>
          <div className="role">Software Engineer</div>
          <p>
            Computer Science student building full-stack applications, Java
            backends, and AI systems with RAG and agentic workflows.
          </p>
          <div className="actions">
            <a href="#projects" className="primary">
              Explore projects <ArrowUpRight size={19} />
            </a>
            <a href="#resume">
              <FileText size={17} />
              View résumé
            </a>
          </div>
          <div className="social">
            <a href={me.github} aria-label="GitHub">
              <Github />
            </a>
            <a href={me.linkedin} aria-label="LinkedIn">
              <Linkedin />
            </a>
            <button onClick={email} aria-label="Copy email" title={me.email}>
              {copied ? <Check /> : <Mail />}
            </button>
            <a href={me.phoneHref} aria-label="Call Akiranandan">
              <Phone />
            </a>
            {copied && <span role="status">Email copied</span>}
          </div>
        </div>
        <div
          className="machine"
          data-boot={boot}
          data-paused={paused}
          data-expanded={expanded}
        >
          <canvas aria-hidden ref={canvas} />
          <div className="notation topnote" aria-hidden>
            AX–01　 /　 {expanded ? 'ASSEMBLY' : 'CORE'}
          </div>
          <div className="notation botnote" aria-hidden>
            {expanded ? 'LAYER VIEW' : 'INDUCTION RING'}
          </div>
          <div className="assembly">
            <button aria-pressed={expanded} onClick={() => expand(!expanded)}>
              <Layers size={15} />
              {expanded ? 'Reassemble' : 'Exploded view'}
            </button>
            <button
              className="pause"
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>
      </div>
      <div className="hero-base">
        <a href="#about">
          <ArrowDown size={17} /> Scroll to explore
        </a>
        {boot ? (
          <button onClick={() => setBoot(false)}>Skip intro　×</button>
        ) : (
          <span>Portfolio　 /　 {me.location}</span>
        )}
        <button
          onClick={() => window.dispatchEvent(new Event('portfolio-guide'))}
        >
          <AudioLines size={18} />
          Portfolio guide <kbd>Ctrl K</kbd>
        </button>
      </div>
    </section>
  )
}
