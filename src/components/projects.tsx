import Image from 'next/image'
import { Github, ArrowUpRight } from 'lucide-react'
import { projects, siteConfig } from '@/data/portfolio'
import { SectionHeader } from './motion'
import { Pipeline, Institution, Cart } from './project-visual'

const records = [
  [
    'DevPilot',
    'AI-powered GitHub repository intelligence',
    'Ask a question about a repository and follow the answer back to the code. I built a retrieval-augmented generation (RAG) pipeline that indexes changed files and streams answers with file and line citations.',
    Pipeline,
  ],
  [
    'OBCPMP',
    'Outcome-Based Curriculum Planning and Mapping Portal',
    'I led the team at Aditya University and built Express APIs, JWT authentication, role permissions and MongoDB schemas. I also implemented syllabus versions and course-to-program outcome mapping.',
    Institution,
  ],
  [
    'AVVJ Cart',
    'A Java desktop storefront backed by MySQL',
    'I separated the Swing interface from cart state and JDBC persistence. Customers browse and update quantities while suppliers and administrators use dedicated dashboards.',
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
                  Read case study · {name} <span>＋</span>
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
                      {p.architectureNotes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div>
                  <div>
                    <small>Current capabilities</small>
                    <ul>
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  {p.id === 'devpilot' ? (
                    <>
                      <div>
                        <small>Engineering challenge & decision</small>
                        <p>
                          Re-embedding a whole repository wastes work. I compare
                          each file’s GitHub SHA with the stored hash, skip
                          unchanged files and keep file paths and line ranges
                          with each chunk so results can be checked against the
                          source.
                        </p>
                      </div>
                      <div>
                        <small>Roadmap · Experimental</small>
                        <p>
                          Explore agentic AI for multi-step repository
                          questions. The current implementation uses retrieval
                          and conversational responses. The diagram is a local
                          simulation.
                        </p>
                      </div>
                    </>
                  ) : p.id === 'avvj-cart' ? (
                    <div>
                      <small>Design decision</small>
                      <p>
                        The quantity selector changes the cart before an order
                        is placed. The interface can recalculate the total
                        independently of the JDBC operation that persists the
                        order.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <small>Team leadership</small>
                      <p>
                        I led development across four role-specific workflows. I
                        implemented the shared data model, access checks and
                        React views that connect semester planning to outcome
                        reporting.
                      </p>
                    </div>
                  )}
                </div>
                {p.media?.map((m) =>
                  m.kind === 'image' ? (
                    <Image
                      key={m.src}
                      src={m.src}
                      alt={m.alt}
                      width={m.width}
                      height={m.height}
                      sizes="(max-width: 850px) 90vw, 60vw"
                    />
                  ) : (
                    <video
                      key={m.src}
                      controls
                      playsInline
                      preload="none"
                      aria-label={m.label}
                      src={m.src}
                    >
                      <track
                        kind="captions"
                        srcLang="en"
                        src={m.captions}
                        default
                      />
                    </video>
                  ),
                )}
              </details>
            </article>
          )
        })}
      </div>
    </section>
  )
}
