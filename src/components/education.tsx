'use client'

import { GraduationCap, Award, BadgeCheck } from 'lucide-react'
import { educationItems, achievements, certifications } from '@/data/portfolio'
import { SectionHeader, Reveal } from './motion'

export function Education() {
  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#060807]"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          label="Credentials"
          title="Education, Achievements & Certifications"
          description="Academic foundation in Computer Science Engineering paired with consistent DSA problem solving and foundational programming certifications."
          id="education-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education column */}
          <Reveal className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590] mb-2">
              <GraduationCap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Academic Background</span>
            </div>

            {educationItems.map((edu) => (
              <article
                key={edu.institution}
                className="rounded-xl border border-white/[0.08] bg-[#0b0f0d] p-6 hover:border-emerald-500/35 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/[0.06]">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#f2f5f3]">
                      {edu.institution}
                    </h3>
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

          {/* Achievements & Certifications column */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-white/[0.08] bg-[#0b0f0d] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590] pb-4 border-b border-white/[0.07]">
                <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Achievements</span>
              </div>
              <ul className="mt-4 space-y-3">
                {achievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#cbd5d0] leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0b0f0d] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590] pb-4 border-b border-white/[0.07]">
                <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Certifications</span>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {certifications.map((cert) => (
                  <div
                    key={cert}
                    className="rounded-lg border border-white/[0.07] bg-[#060807] px-3.5 py-2.5 font-mono text-xs text-[#d1dbd6]"
                  >
                    {cert}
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
