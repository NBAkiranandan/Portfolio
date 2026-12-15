import {
  experienceItems,
  educationItems,
  certifications,
} from '@/data/portfolio'
import { SectionHeader } from './motion'
export function Education() {
  const job = experienceItems[0]
  return (
    <section className="module" id="education">
      <div className="wrap">
        <SectionHeader
          index="04"
          label="Experience & education"
          title="Engineering timeline"
        />
        <div className="history">
          <div>
            <small>{job.period}</small>
            <article>
              <small>
                {job.organization}　 /　 {job.type}
              </small>
              <h3>{job.role}</h3>
              <p>{job.projectTitle}</p>
              <details>
                <summary>Internship contributions</summary>
                <ul>
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </details>
              <div className="work-links">
                <a href="#outcome-based-curriculum-portal">
                  Explore architecture ↗
                </a>
                <a href={job.live}>Live application ↗</a>
                <a href={job.github}>GitHub ↗</a>
              </div>
            </article>
          </div>
          {educationItems.map((e) => (
            <div key={e.institution}>
              <small>{e.period || 'Junior college'}</small>
              <article>
                <small>{e.degree}</small>
                <h3>{e.institution}</h3>
                <strong>
                  {e.scoreLabel}　{e.scoreValue}
                </strong>
                <ul>
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Achievements() {
  return (
    <section id="achievements" className="module">
      <div className="wrap">
        <SectionHeader
          index="05"
          label="Recognition & training"
          title="Achievements"
        />
        <div className="milestones">
          <article>
            <small>Competition · 2026</small>
            <h3>Adobe Hackathon</h3>
            <strong>Shortlisted</strong>
          </article>
          <article>
            <small>Internship · 2026</small>
            <h3>Aditya University</h3>
            <p>
              Led the OBCPMP team during an in-house software development
              internship.
            </p>
            <a href="#outcome-based-curriculum-portal">Explore the portal ↗</a>
          </article>
          <article>
            <small>Academic record</small>
            <h3>8.49 CGPA</h3>
            <p>
              B.Tech in Computer Science and Engineering, expected 2028. Scored
              97.2% at Narayana Junior College.
            </p>
          </article>
        </div>
        <div className="awards">
          <h3>Certifications</h3>
          <ul className="stack">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
