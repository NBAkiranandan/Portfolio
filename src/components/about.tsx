import { engineeringPillars, profileMetadata } from '@/data/portfolio'
import { SectionHeader } from './motion'
export function About() {
  return (
    <section className="module" id="about">
      <div className="wrap profile">
        <div>
          <SectionHeader
            index="01"
            label="Engineer profile"
            title="From the interface to the database."
          />
          <p>
            I’m a Computer Science Engineering student at Aditya University,
            graduating in 2028. During my internship there, I led development of
            a curriculum planning portal used by academic departments.
          </p>
          <p>
            I’m currently building DevPilot to help developers trace unfamiliar
            code. I’m looking for a software engineering internship where I can
            work on full-stack applications, Java services or AI systems.
          </p>
          <details>
            <summary>Profile details　＋</summary>
            <dl>
              {profileMetadata.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
        <div>
          {engineeringPillars.map((p, i) => (
            <details key={p.index} open={!i}>
              <summary>
                <small>{p.index}</small>
                {p.title}
                <span>＋</span>
              </summary>
              <small>{p.subtitle}</small>
              <p>{p.description}</p>
              <ul className="stack">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
