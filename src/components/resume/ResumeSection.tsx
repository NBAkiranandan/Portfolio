'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { Download } from 'lucide-react'
import {
  siteConfig as me,
  educationItems,
  experienceItems,
  certifications,
  projects,
  skillCategories,
} from '@/data/portfolio'
import { SectionHeader } from '../motion'
const PDF = dynamic(() => import('./ResumeViewer'), {
  ssr: false,
  loading: () => <p role="status">Loading PDF inspector…</p>,
})
const tabs = [
  'Identity',
  'Timeline',
  'Competencies',
  'Projects',
  'Certifications',
  'Contact',
]
export function ResumeSection() {
  const [pdf, show] = useState(false),
    [tab, select] = useState(0)
  const exp = experienceItems[0]
  return (
    <section id="resume" className="module">
      <div className="wrap">
        <div className="between workhead">
          <SectionHeader
            index="05"
            label="Résumé archive"
            title="Professional dossier"
          />
          <a
            href="/resume.pdf"
            download="NB_Akiranandan_Resume.pdf"
            className="line-btn"
          >
            <Download size={16} />
            Download PDF
          </a>
        </div>
        <div className="dossier">
          <div className="doc-mode">
            <button aria-pressed={!pdf} onClick={() => show(false)}>
              Interactive dossier
            </button>
            <button aria-pressed={pdf} onClick={() => show(true)}>
              Original PDF
            </button>
            <small>NB　 /　 CV–01</small>
          </div>
          {pdf ? (
            <PDF />
          ) : (
            <div className="doc-body">
              <div
                className="doc-nav"
                role="group"
                aria-label="Dossier sections"
              >
                {tabs.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => select(i)}
                    aria-pressed={tab === i}
                  >
                    <small>0{i + 1}</small>
                    {t}
                  </button>
                ))}
              </div>
              <div className="sheet" key={tab} aria-live="polite">
                <small>
                  Record　0{tab + 1}　/　{tabs[tab]}
                </small>
                {tab === 0 && (
                  <>
                    <h3>{me.name}</h3>
                    <h4>{me.role}</h4>
                    <p>
                      Computer Science Engineering student with hands-on
                      experience in full-stack development, Java backend
                      development, and AI-powered application development.
                      Skilled in Java, Spring Boot, React, Next.js, and REST API
                      development with PostgreSQL and MongoDB.
                    </p>
                    <p>
                      Built role-based applications and explored
                      Retrieval-Augmented Generation (RAG) and Agentic AI
                      through independent projects. Seeking Software Engineering
                      and SDE internship opportunities.
                    </p>
                    <small>{me.location}</small>
                  </>
                )}
                {tab === 1 && (
                  <div className="timeline">
                    {educationItems.map((e) => (
                      <div key={e.institution}>
                        <small>{e.period || 'Junior college'}</small>
                        <h4>{e.institution}</h4>
                        <p>
                          {e.degree} · {e.scoreValue} {e.scoreLabel}
                        </p>
                      </div>
                    ))}
                    <div>
                      <small>{exp.period}</small>
                      <h4>
                        {exp.role} · {exp.organization}
                      </h4>
                      <a href="#outcome-based-curriculum-portal">
                        {exp.projectTitle} ↗
                      </a>
                      <ul>
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {tab === 2 &&
                  skillCategories.map((c) => (
                    <div key={c.id}>
                      <h4>{c.title}</h4>
                      <div className="skill-links">
                        {c.skills.map((s) => (
                          <a
                            key={s.name}
                            href="#skills"
                            onClick={() => {
                              try {
                                sessionStorage.setItem('skill', s.name)
                              } catch {}
                              window.dispatchEvent(new Event('guide-skill'))
                            }}
                          >
                            {s.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                {tab === 3 &&
                  projects.map((p) => (
                    <div key={p.id}>
                      <h4>
                        <a href={'#' + p.id}>{p.title} ↗</a>
                      </h4>
                      <p>{p.longDescription}</p>
                      <small>{p.tech.join(' · ')}</small>
                    </div>
                  ))}
                {tab === 4 && (
                  <>
                    <h3>Certifications</h3>
                    {certifications.map((c) => (
                      <h4 key={c}>{c}</h4>
                    ))}
                  </>
                )}
                {tab === 5 && (
                  <>
                    <h3>{me.name}</h3>
                    <p>{me.location}</p>
                    <a href={'mailto:' + me.email}>{me.email}</a>
                    <a href={me.phoneHref}>{me.phone}</a>
                    <a href={me.linkedin}>LinkedIn ↗</a>
                    <a href={me.github}>GitHub ↗</a>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
