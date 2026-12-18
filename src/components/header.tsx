'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  ChevronDown,
  Command,
  Menu,
  X,
  Hexagon,
  ArrowUpRight,
  Search,
} from 'lucide-react'
import {
  siteConfig as me,
  projects,
  skillCategories,
  experienceItems,
  educationItems,
} from '@/data/portfolio'
const links = {
  hero: 'Overview',
  about: 'Profile',
  skills: 'Skills',
  projects: 'Projects',
  education: 'Experience',
  achievements: 'Achievements',
  resume: 'Résumé',
  blog: 'Writing',
  contact: 'Contact',
}
const modes = ['jarvis', 'ultron', 'vision']
const display = ['J.A.R.V.I.S.', 'ULTRON', 'VISION']
const entries = [
  ['Show projects', 'projects', 'DevPilot · OBCPMP · AVVJ Cart'],
  ['Open DevPilot', projects[0].id, projects[0].tagline],
  [
    'Explore technical skills',
    'skills',
    skillCategories.map((c) => c.title).join(' · '),
  ],
  ['Open résumé', 'resume', 'Interactive dossier, original PDF and download.'],
  [
    'View engineering experience',
    'education',
    experienceItems[0].role +
      ' · Aditya University · ' +
      experienceItems[0].period,
  ],
  ['Contact Akiranandan', 'contact', me.email],
  ['Rate my portfolio', 'feedback', 'Feedback · comments and suggestions'],
  [
    'Who is Akiranandan?',
    'about',
    me.name + ' · ' + me.role + ' · ' + me.location,
  ],
  [
    'Education',
    'education',
    educationItems[0].degree + ' · Aditya University · 8.49 CGPA',
  ],
  ['Achievements', 'achievements', 'Adobe Hackathon 2026 · Certifications'],
  ['Open GitHub', me.github, me.githubHandle],
  ...display.map((name, i) => [
    (i === 0 ? 'Return to ' : 'Switch to ') + name,
    'mode-' + i,
    'Interface theme · ' + ['Champagne', 'Crimson', 'Violet'][i],
  ]),
  ...projects.slice(1).map((p) => [p.title, p.id, p.tagline]),
  ['Technical writing', 'blog', 'Engineering journal and study notes'],
  ...skillCategories.flatMap((c) =>
    c.skills.map((s) => [s.name, 'skills', s.context]),
  ),
]
function lookup(query: string) {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f.]/g, '')
  const input = normalize(query).trim()
  const modePrefix = input.match(/^(?:switch|return)(?: +to)?(?: +(.*))?$/)
  if (modePrefix) {
    return entries.filter(
      ([, id]) =>
        id.startsWith('mode-') &&
        modes[Number(id.slice(5))].startsWith(modePrefix[1] || ''),
    )
  }
  const words = input
    .split(/[ ?]+/)
    .filter(
      (w) =>
        w &&
        ![
          'switch',
          'return',
          'the',
          'a',
          'to',
          'me',
          'his',
          'my',
          'what',
          'are',
          'show',
          'open',
          'view',
          'tell',
          'about',
          'go',
        ].includes(w),
    )
  if (!words.length) return entries.slice(0, 5)
  return entries
    .filter((row) => words.every((w) => normalize(row.join(' ')).includes(w)))
    .sort(
      (a, b) =>
        Number(b[1] === me.github && words[0] === 'github') -
          Number(a[1] === me.github && words[0] === 'github') ||
        Number(normalize(b[0]).endsWith(words.join(' '))) -
          Number(normalize(a[0]).endsWith(words.join(' '))) ||
        Number(normalize(b[0]).includes(words.join(' '))) -
          Number(normalize(a[0]).includes(words.join(' '))),
    )
}
export function Header() {
  const home = usePathname() === '/'
  const [mode, setMode] = useState(0),
    [open, menu] = useState(''),
    [active, mark] = useState(home ? 'hero' : 'blog')
  const [query, setQuery] = useState(''),
    [index, choose] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null),
    header = useRef<HTMLElement>(null)
  const results = lookup(query)
  function assist() {
    menu('')
    if (dialog.current?.open) return
    setQuery('')
    choose(0)
    dialog.current?.showModal()
    dialog.current?.querySelector('input')?.focus({ preventScroll: true })
  }
  function select(i: number) {
    const root = document.documentElement
    if (
      root.dataset.mode !== modes[i] &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      root
        .getAnimations()
        .filter((a) => a.id === 'reconfigure')
        .forEach((a) => a.cancel())
      const style = getComputedStyle(root)
      const from = {
        '--gold': style.getPropertyValue('--gold'),
        '--light': style.getPropertyValue('--light'),
      }
      root.dataset.mode = modes[i]
      root.animate(
        [
          from,
          {
            '--gold': style.getPropertyValue('--gold'),
            '--light': style.getPropertyValue('--light'),
          },
        ],
        {
          duration: 650,
          easing: 'cubic-bezier(.2,.65,.24,1)',
          id: 'reconfigure',
        },
      )
    } else root.dataset.mode = modes[i]
    setMode(i)
    menu('')
    try {
      localStorage.setItem('interface', modes[i])
    } catch {}
  }
  useEffect(() => {
    setMode(
      Math.max(0, modes.indexOf(document.documentElement.dataset.mode || '')),
    )
    // The reduced-motion list can change section heights after the browser's
    // first fragment jump. Align once after hydration and local font layout.
    const fragment = location.hash
    const navigation = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined
    let alignFrame = 0
    const cancelAlignment = () => {
      cancelAnimationFrame(alignFrame)
      alignFrame = 0
    }
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    if (home && fragment && navigation?.type !== 'back_forward') {
      inputs.forEach((type) =>
        window.addEventListener(type, cancelAlignment, {
          passive: true,
          once: true,
        }),
      )
      alignFrame = requestAnimationFrame(() => {
        void document.fonts.ready.then(() => {
          if (!alignFrame) return
          alignFrame = requestAnimationFrame(() => {
            if (location.hash === fragment)
              document
                .getElementById(fragment.slice(1))
                ?.scrollIntoView({ behavior: 'instant' })
          })
        })
      })
    }
    const sections = Object.keys(links).map((id) => document.getElementById(id))
    function scroll() {
      if (home)
        mark(
          sections
            .filter(
              (el) =>
                el &&
                el.getBoundingClientRect().top <
                  Math.max(115, innerHeight * 0.32),
            )
            .pop()?.id || 'hero',
        )
    }
    function key(e: KeyboardEvent) {
      if (
        !e.repeat &&
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === 'k'
      ) {
        e.preventDefault()
        if (!document.querySelector('[role="dialog"]')) assist()
      }
      if (e.key === 'Escape') {
        header.current
          ?.querySelector<HTMLButtonElement>('[aria-expanded=true]')
          ?.focus()
        menu('')
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) menu('')
    }
    window.addEventListener('portfolio-guide', assist)
    window.addEventListener('keydown', key)
    window.addEventListener('scroll', scroll)
    window.addEventListener('resize', scroll)
    document.addEventListener('pointerdown', outside)
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) =>
        entry.target.toggleAttribute('data-in', entry.isIntersecting),
      ),
    )
    document
      .querySelectorAll('.system,.machine')
      .forEach((node) => observer.observe(node))
    scroll()
    return () => {
      cancelAlignment()
      inputs.forEach((type) =>
        window.removeEventListener(type, cancelAlignment),
      )
      observer.disconnect()
      window.removeEventListener('portfolio-guide', assist)
      window.removeEventListener('keydown', key)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
      document.removeEventListener('pointerdown', outside)
    }
  }, [home])
  return (
    <>
      <header
        ref={header}
        className="bridge"
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            menu('')
        }}
      >
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <nav aria-label="Primary">
          <Link
            className="brand"
            href="/#hero"
            onClick={() => menu('')}
            aria-label={me.name + ' home'}
          >
            <svg width="46" viewBox="0 0 52 40" fill="currentColor" aria-hidden>
              <path d="M1 36 20 3h8L9 36Z" />
              <path d="M14 36 30 8 50 36H39L29 20l-3 6h4l4 6H22l-2 4Z" />
            </svg>
            <span>Akiranandan</span>
          </Link>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open === 'nav'}
            onClick={() => menu(open === 'nav' ? '' : 'nav')}
          >
            {open === 'nav' ? <X /> : <Menu />}
          </button>
          <div className={'modules ' + (open === 'nav' ? 'shown' : '')}>
            {Object.entries(links).map(([id, label]) => (
              <a
                href={'/#' + id}
                aria-current={active === id ? 'location' : undefined}
                key={id}
                onClick={() => menu('')}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="mode">
            <button
              aria-expanded={open === 'mode'}
              onClick={() => menu(open === 'mode' ? '' : 'mode')}
              aria-label={'Interface mode ' + display[mode]}
            >
              <Hexagon size={17} />
              {display[mode]}
              <ChevronDown size={14} />
            </button>
            {open === 'mode' && (
              <div className="switcher">
                <small>Interface mode</small>
                {display.map((label, i) => (
                  <button
                    key={label}
                    onClick={() => select(i)}
                    aria-pressed={mode === i}
                  >
                    <i
                      style={{
                        background: ['#e8be7f', '#ff6255', '#ce99ff'][i],
                      }}
                    />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            className="command"
            title="Portfolio guide · Ctrl K"
            aria-label="Open portfolio guide"
            onClick={assist}
          >
            <Command size={17} />
            <span>K</span>
          </button>
        </nav>
      </header>
      <dialog
        className="guide"
        ref={dialog}
        aria-label="Portfolio guide"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <div>
          <div className="between">
            <small>J.A.R.V.I.S.　 /　 Local commands</small>
            <button
              onClick={() => dialog.current?.close()}
              aria-label="Close guide"
            >
              <X />
            </button>
          </div>
          <label>
            <Search size={20} />
            <input
              placeholder="Try “Open DevPilot” or “Switch to VISION”"
              aria-controls="command-list"
              aria-describedby="suggestion"
              aria-label="Search portfolio"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                choose(0)
              }}
              onKeyDown={(e) => {
                if (
                  e.key === 'ArrowRight' &&
                  e.currentTarget.selectionStart === query.length &&
                  query.length &&
                  results[index] &&
                  query !== results[index][0]
                ) {
                  e.preventDefault()
                  setQuery(results[index][0])
                  choose(0)
                  return
                }
                if (!results.length) return
                if (e.key === 'Enter')
                  dialog.current
                    ?.querySelectorAll<HTMLElement>('.matches [data-chosen]')
                    [index]?.click()
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault()
                  const next =
                    (index +
                      (e.key === 'ArrowDown' ? 1 : -1) +
                      results.length) %
                    results.length
                  choose(next)
                  dialog.current
                    ?.querySelectorAll<HTMLElement>('.matches [data-chosen]')
                    [next]?.scrollIntoView({ block: 'nearest' })
                }
              }}
            />
          </label>
          <span id="suggestion" role="status" className="sr-only">
            {results.length} matches. {results[index]?.[0]}
          </span>
          <div className="matches" id="command-list">
            {results.map(([title, id, description], i) =>
              id.startsWith('mode-') ? (
                <button
                  key={id}
                  data-chosen={index === i}
                  onClick={() => {
                    select(Number(id.slice(5)))
                    dialog.current?.close()
                  }}
                >
                  <strong>{title}</strong>
                  <Hexagon size={16} />
                  <p>{description}</p>
                </button>
              ) : (
                <a
                  key={title}
                  href={id === me.github ? id : '/#' + id}
                  data-chosen={index === i}
                  onClick={() => {
                    if (id === 'skills') {
                      try {
                        sessionStorage.setItem('skill', title)
                      } catch {}
                      window.dispatchEvent(new Event('guide-skill'))
                    }
                    dialog.current?.close()
                  }}
                >
                  <strong>{title}</strong>
                  <ArrowUpRight size={16} />
                  <p>{description}</p>
                </a>
              ),
            )}
            {!results.length && (
              <p>Try a project name, Java, education, résumé or contact.</p>
            )}
          </div>
          <p>↑ ↓ Navigate　 → Complete　 Enter Select　 Esc Close</p>
        </div>
      </dialog>
    </>
  )
}
