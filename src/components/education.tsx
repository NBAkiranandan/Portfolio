'use client'

import { Briefcase, GraduationCap, BadgeCheck, ExternalLink, Github } from 'lucide-react'
import { experienceItems, educationItems, certifications } from '@/data/portfolio'
import { SectionHeader, Reveal } from './motion'

export function Education() {
  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0b0f0d]/50"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          label="Experience & Credentials"
          title="Internship, Education & Certifications"
          description="In-house software development experience building live university portals alongside a Computer Science Engineering degree and programming certifications."
          id="education-heading"
        />

        {/* Experience block */}
        <Reveal className="mb-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590] mb-4">
            <Briefcase className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Experience</span>
          </div>

          {experienceItems.map((exp) => (
            <article
              key={exp.role + exp.period}
              className="rounded-2xl border border-emerald-500/25 bg-[#060807] p-6 sm:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.07]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      {exp.type}
                    </span>
                    <span className="font-mono text-xs text-[#8b9590]">{exp.period}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#f2f5f3]">
                    {exp.role} — <span className="text-emerald-300">{exp.organization}</span>
                  </h3>
                  <p className="mt-1 text-sm text-[#cbd5d0]">{exp.projectTitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={exp.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#04110b] hover:bg-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Application</span>
                  </a>
                  <a
                    href={exp.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#0b0f0d] px-3.5 py-2 text-xs font-medium text-[#f2f5f3] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#9ca6a1] leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education column */}
          <Reveal delay={0.06} className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590] mb-2">
              <GraduationCap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Education</span>
            </div>

            {educationItems.map((edu) => (
              <article
                key={edu.institution}
                className="rounded-xl border border-white/[0.08] bg-[#060807] p-6 hover:border-emerald-500/35 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/[0.06]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#f2f5f3]">
                        {edu.institution}
                      </h3>
                      {edu.period && (
                        <span className="font-mono text-[11px] text-[#7c8781]">{edu.period}</span>
                      )}
                    </div>
                    <p className="text-sm text-[#9ca6a1] mt-1">{edu.degree}</p>
                  </div>
                  <div className="inline-flex items-baseline gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 self-start shrink-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">
                      {edu.scoreLabel}
                    </span>
                    <span className="font-mono text-sm font-semibold text-emerald-300">
                      {edu.scoreValue}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {edu.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9ca6a1] leading-relaxed"
                    >
                      <span className="mt-2 h-1 w-1 rounded-full bg-emerald-400/75 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>

          {/* Certifications column */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590] mb-4">
              <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Certifications</span>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#060807] p-6">
              <div className="grid grid-cols-1 gap-3">
                {certifications.map((cert, idx) => (
                  <div
                    key={cert}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-[#0b0f0d] px-4 py-3"
                  >
                    <span className="font-mono text-xs sm:text-[13px] text-[#d1dbd6]">{cert}</span>
                    <span className="font-mono text-[10px] text-emerald-400/80">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
