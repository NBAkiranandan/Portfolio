import { Github, ArrowUpRight } from 'lucide-react'
import { projects, siteConfig } from '@/data/portfolio'
import { SectionHeader } from './motion'
import { Pipeline, Institution, Cart } from './project-visual'

const records = [
  [
    'DevPilot',
    'How do you find the right lines of code in a repository you’ve never seen?',
    'I’m building a code assistant with Next.js and Spring Boot. It retrieves source passages from PostgreSQL and streams answers with citations back to files and line ranges.',
    Pipeline,
  ],
  [
    'OBCPMP',
    'How can departments trace course outcomes across syllabus revisions?',
    'I led development of Aditya University’s curriculum planning portal. Role-specific React views share a JWT-protected Express API for syllabus versions, outcome mapping and reporting.',
    Institution,
  ],
  [
    'AVVJ Cart',
    'How do cart selections become a persistent order?',
    'I built a Java Swing storefront with separate objects for the interface, cart and order workflow. JDBC connects those operations to MySQL.',
    Cart,
  ],
] as const
export function Projects() {
  return (
    <section id="projects" className="module">
      <div className="wrap">
        <div className="between workhead">
          <SectionHeader
            index="03"
            label="Project archive"
            title="Engineering systems"
          />
          <a href={siteConfig.githubRepos}>All repositories ↗</a>
        </div>
        {projects.map((p, i) => {
          const [name, question, contribution, Demo] = records[i]
          return (
            <article id={p.id} className={'system ' + p.id} key={p.id}>
              <div className="record">
                <small>
                  {p.index}　/　{p.category}
                </small>
                <h3>{name}</h3>
                <h4>{question}</h4>
                <p>{contribution}</p>
                <ul className="stack">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="work-links">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={17} /> Repository
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer">
                      Live portal <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
              <Demo />
              <details>
                <summary>
                  Technical dossier <span>＋</span>
                </summary>
                <div>
                  <div>
                    <small>Engineering problem</small>
                    <p>{p.problem}</p>
                  </div>
                  <div>
                    <small>Implementation</small>
                    <p>{p.solution}</p>
                  </div>
                  <div>
                    <small>Architecture</small>
                    <ul>
                      {[...p.architectureNotes, ...p.features].map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </article>
          )
        })}
      </div>
    </section>
  )
}
