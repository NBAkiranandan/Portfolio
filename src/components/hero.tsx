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
  Check,
} from 'lucide-react'
import { siteConfig as me } from '@/data/portfolio'
export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [expanded, expand] = useState(false),
    [paused, pause] = useState(false),
    [boot, setBoot] = useState(false),
    [copied, copy] = useState(false)
  const [enable, setEnable] = useState(false)
  const [state, setState] = useState<
    'poster' | 'loading' | 'ready' | 'fallback'
  >('poster')
  const timer = useRef<number>()
  useEffect(() => {
    let cancelled = false,
      init = 0
    try {
      if (
        !sessionStorage.getItem('assembled') &&
        !matchMedia('(max-width: 850px), (prefers-reduced-motion:reduce)')
          .matches
      ) {
        setBoot(true)
        init = window.setTimeout(() => setBoot(false), 1950)
        queueMicrotask(() => {
          if (!cancelled) sessionStorage.setItem('assembled', '1')
        })
      }
    } catch {}
    if (
      !matchMedia('(max-width: 850px), (prefers-reduced-motion: reduce)')
        .matches
    )
      setEnable(true)
    return () => {
      cancelled = true
      clearTimeout(init)
      clearTimeout(timer.current)
    }
  }, [])
  useEffect(() => {
    if (!enable || !canvas.current) return
    let cancelled = false,
      dispose: (() => void) | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setState('loading')
      void import('./reactor')
        .then(({ render }) => {
          if (cancelled || !canvas.current) return
          dispose = render(canvas.current)
          setState(dispose ? 'ready' : 'fallback')
        })
        .catch(() => {
          if (!cancelled) setState('fallback')
        })
    })
    observer.observe(canvas.current)
    return () => {
      cancelled = true
      observer.disconnect()
      dispose?.()
    }
  }, [enable])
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
            Open to internships
          </div>
          <h1>
            NB Akiranandan<span>.</span>
          </h1>
          <div className="role">Software Engineer</div>
          <p>
            I build Java services and full-stack applications, from a university
            curriculum portal to <a href="#devpilot">DevPilot</a>, an AI
            assistant for GitHub repositories.
          </p>
          <div className="credentials">
            <strong>B.Tech · Computer Science and Engineering</strong>
            <span>Aditya University · Expected 2028 · 8.49 CGPA</span>
          </div>
          <div className="seeking">
            Software Engineering · Full-Stack · AI Engineering
          </div>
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
              <Github /> GitHub
            </a>
            <a href={me.linkedin} aria-label="LinkedIn">
              <Linkedin /> LinkedIn
            </a>
            <button onClick={email} aria-label="Copy email" title={me.email}>
              {copied ? <Check /> : <Mail />}
            </button>
            <a href="#contact">
              Contact <ArrowUpRight />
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
          <picture>
            <source media="(max-width: 520px)" srcSet="/reactor-compact.webp" />
            <img
              alt=""
              src="/ax-01.webp"
              width={747}
              height={747}
              fetchPriority="high"
            />
          </picture>
          <canvas aria-hidden ref={canvas} />
          <div className="notation topnote" aria-hidden>
            AX–01　 /　 {expanded ? 'ASSEMBLY' : 'CORE'}
          </div>
          <div className="notation botnote" aria-hidden>
            {expanded ? 'LAYER VIEW' : 'INDUCTION RING'}
          </div>
          {state === 'poster' || state === 'loading' ? (
            <button
              type="button"
              className="launch"
              disabled={state === 'loading'}
              onClick={() => setEnable(true)}
            >
              <Play size={14} />
              {state === 'poster' ? 'Explore in 3D' : 'Starting 3D…'}
            </button>
          ) : null}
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
