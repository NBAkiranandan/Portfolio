'use client'
import { useState, useRef, useEffect } from 'react'
import { skillCategories, projects } from '@/data/portfolio'
import { SectionHeader } from './motion'

import {
  Sparkles,
  Database,
  Network,
  Workflow,
  Bot,
  Boxes,
  Braces,
  Monitor,
  Layers,
} from 'lucide-react'

const logos: Record<string, string> = {
  Java: 'openjdk',
  'C++': 'cplusplus',
  Python: 'python',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'React.js': 'react',
  'Next.js': 'nextdotjs',
  HTML: 'html5',
  CSS: 'css3',
  'Tailwind CSS': 'tailwindcss',
  'Spring Boot': 'springboot',
  'Node.js': 'nodedotjs',
  'Express.js': 'express',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  Git: 'git',
  GitHub: 'github',
  Postman: 'postman',
}
function Mark({ name }: { name: string }) {
  const glyph = logos[name]
  if (glyph)
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <use href={'/technologies.svg#' + glyph} />
      </svg>
    )
  const Icon =
    (
      {
        SQL: Database,
        DBMS: Database,
        'REST APIs': Workflow,
        'Agentic AI': Bot,
        'AI Integration': Sparkles,
        'Operating Systems': Monitor,
        'Computer Networks': Network,
        OOP: Boxes,
        DSA: Braces,
      } as Record<string, typeof Network>
    )[name] || Layers
  return <Icon aria-hidden="true" />
}

const records = skillCategories.flatMap((c) =>
  c.skills.map((s) => ({
    ...s,
    domain: c.id,
    label: s.name.includes('(RAG)') ? 'RAG' : s.name,
  })),
)
const relationships = [
  ['OAuth2', 'Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'SQL'],
  ['Java', 'OOP', 'SQL', 'DBMS'],
  [
    'React.js',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'CSS',
    'HTML',
    'JavaScript',
  ],
  ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'DBMS'],
  [
    'Spring AI',
    'pgvector',
    'RAG',
    'Agentic AI',
    'AI Integration',
    'Python',
    'PostgreSQL',
  ],
  ['Docker', 'Git', 'GitHub', 'Postman', 'REST APIs', 'Computer Networks'],
  ['C', 'C++', 'DSA', 'OOP', 'Operating Systems', 'Computer Networks'],
]
function related(name: string) {
  return Array.from(
    new Set(relationships.filter((g) => g.includes(name)).flat()),
  ).filter((n) => n !== name)
}
const usage: Record<string, string[]> = {
  'REST APIs': ['devpilot', 'outcome-based-curriculum-portal'],
  'React.js': ['devpilot', 'outcome-based-curriculum-portal'],
  'AI Integration': ['devpilot'],
  GitHub: ['devpilot'],
  OAuth2: ['devpilot'],
  SQL: ['devpilot', 'avvj-cart'],
}
export function Skills() {
  const [selected, select] = useState('Spring Boot')
  useEffect(() => {
    function jump() {
      try {
        const query = sessionStorage.getItem('skill')
        sessionStorage.removeItem('skill')
        const match = records.find((r) => r.name === query)
        if (match) select(match.label)
      } catch {}
    }
    jump()
    window.addEventListener('guide-skill', jump)
    return () => window.removeEventListener('guide-skill', jump)
  }, [])
  const [list, toggle] = useState(false)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  const graph = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    )
    observer.observe(graph.current!)
    return () => observer.disconnect()
  }, [])
  const skill = records.find((r) => r.label === selected)!
  const category = skillCategories.find((c) => c.id === skill.domain)!
  const neighbors = related(selected)
  const matches = projects.filter(
    (p) => p.tech.includes(selected) || usage[selected]?.includes(p.id),
  )
  const cluster = records.filter((r) => r.domain === category.id)
  const simple = list || reduced
  return (
    <section className="module" id="skills">
      <div className="wrap">
        <div className="between workhead">
          <SectionHeader
            index="02"
            label="Engineering intelligence"
            title="Knowledge map"
          />
          <button
            className="line-btn"
            aria-pressed={!!simple}
            disabled={!!reduced}
            onClick={() => toggle(!list)}
          >
            {reduced ? 'List view' : simple ? 'Show map' : 'Show list'}　⇄
          </button>
        </div>
        <div
          className="domains"
          role="group"
          aria-label="Engineering disciplines"
        >
          {skillCategories.map((c, i) => (
            <button
              key={c.id}
              aria-pressed={c.id === skill.domain}
              onClick={() =>
                select(records.find((r) => r.domain === c.id)!.label)
              }
            >
              <small>0{i + 1}</small>
              {c.title}
            </button>
          ))}
        </div>
        <div className="knowledge">
          <div
            ref={graph}
            className={'graph ' + (simple ? 'simple' : '')}
            data-visible={visible}
            onPointerMove={(e) => {
              if (simple || e.pointerType !== 'mouse') return
              const b = e.currentTarget.getBoundingClientRect()
              e.currentTarget.style.setProperty(
                '--turn',
                ((e.clientX - b.left - b.width / 2) / b.width) * 9 + 'deg',
              )
            }}
            onPointerLeave={(e) =>
              e.currentTarget.style.removeProperty('--turn')
            }
          >
            <div key={category.id} className="tree">
              {cluster.map((n, i) => {
                const count = Math.ceil(cluster.length / 2),
                  left = i < count
                const y = left
                  ? ((i + 0.5) / count) * 100
                  : ((i - count + 0.5) / (cluster.length - count)) * 100
                const level = Math.round(y * 10) / 10
                return (
                  <div
                    key={n.name}
                    className={'branch ' + (left ? 'left' : 'right')}
                    style={{ top: level + '%' }}
                    data-active={selected === n.label}
                    data-linked={neighbors.includes(n.label)}
                  >
                    <button
                      onClick={() => select(n.label)}
                      aria-pressed={selected === n.label}
                      title={n.name}
                    >
                      <Mark name={n.label} />
                      <span>
                        {n.label}
                        {simple && <em>{n.context}</em>}
                      </span>
                    </button>
                  </div>
                )
              })}
              <div key={selected} className="junction" aria-hidden>
                <Mark name={selected} />
              </div>
            </div>
          </div>
          <aside className="inspector" aria-live="polite">
            <small>{category.title}</small>
            <h3>{selected}</h3>
            <p>{skill.context}</p>
            <small>Connected knowledge</small>
            <div className="tags">
              {neighbors.map((n) => (
                <button key={n} onClick={() => select(n)}>
                  {n}
                </button>
              ))}
            </div>
            <small>{matches.length ? 'Project records' : 'Discipline'}</small>
            {matches.length ? (
              matches.map((p) => (
                <a key={p.id} href={'#' + p.id}>
                  {p.id === 'outcome-based-curriculum-portal'
                    ? 'OBCPMP'
                    : p.title.split(' –')[0]}{' '}
                  ↗
                </a>
              ))
            ) : (
              <p>{category.subtitle}</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
