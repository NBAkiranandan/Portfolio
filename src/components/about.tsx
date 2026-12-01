'use client'

import { motion } from 'framer-motion'
import { engineeringPillars, profileMetadata } from '@/data/portfolio'
import { Reveal, SectionHeader, EASE_OUT_EXPO } from './motion'

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#060807]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left sticky editorial column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 min-w-0">
            <SectionHeader
              index="01"
              label="About & Mindset"
              title="Engineering full-stack systems from core CS fundamentals."
              id="about-heading"
            />

            <Reveal delay={0.08} className="space-y-4 text-[#9ca6a1] text-[15.5px] leading-[1.75]">
              <p>
                I am a Computer Science Engineering student at{' '}
                <span className="text-[#f2f5f3] font-medium">Aditya University</span> (8.46 CGPA)
                and a MERN stack developer focused on designing role-based, production-ready web
                applications.
              </p>
              <p>
                From building and deploying the{' '}
                <span className="text-[#f2f5f3] font-medium">
                  Outcome-Based Curriculum Planning and Mapping Portal
                </span>{' '}
                for university academic workflows to developing{' '}
                <span className="text-[#f2f5f3] font-medium">AVVJ Cart</span> in Java Swing and
                SQL, I enjoy owning the full engineering path—from database schemas and REST APIs
                to responsive user interfaces.
              </p>
              <p>
                Grounded in Data Structures &amp; Algorithms (C++ and Java), OOP, DBMS, Operating
                Systems, and Agile SDLC workflows, I am currently building{' '}
                <span className="text-[#f2f5f3] font-medium">DevPilot</span> and seeking Software
                Engineer / SDE internship or full-time opportunities at product-based companies.
              </p>
            </Reveal>

            {/* Technical specification table */}
            <Reveal
              delay={0.14}
              className="mt-10 rounded-xl border border-white/[0.08] bg-[#0b0f0d] overflow-hidden"
            >
              <div className="border-b border-white/[0.07] px-5 py-3 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8b9590]">
                  Profile Specification
                </span>
                <span className="font-mono text-[11px] text-emerald-400">verified</span>
              </div>
              <dl className="divide-y divide-white/[0.06]">
                {profileMetadata.map((item) => (
                  <div
                    key={item.label}
                    className="px-5 py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-[#64706a] shrink-0">{item.label}</dt>
                    <dd className="text-xs sm:text-[13px] text-[#d1dbd6] sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right architectural timeline & engineering pillars */}
          <div className="lg:col-span-7 min-w-0">
            <Reveal className="mb-8 flex items-center justify-between border-b border-white/[0.07] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8b9590]">
                Engineering Focus &amp; Capabilities
              </span>
              <span className="font-mono text-xs text-[#64706a]">04 Pillars</span>
            </Reveal>

            <div className="relative pl-6 sm:pl-8 border-l border-white/[0.08] space-y-10">
              {engineeringPillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="group relative rounded-xl border border-white/[0.07] bg-[#0b0f0d]/70 p-6 sm:p-7 hover:border-emerald-500/35 hover:bg-[#101613]/90 transition-colors duration-300"
                >
                  <span
                    className="absolute -left-[31px] sm:-left-[39px] top-7 h-3 w-3 rounded-full border-2 border-emerald-500/60 bg-[#060807] group-hover:border-emerald-400 group-hover:bg-emerald-500/30 transition-colors"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-emerald-400/80">{pillar.index}</span>
                      <h3 className="font-display text-xl font-semibold text-[#f2f5f3] tracking-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#64706a]">{pillar.subtitle}</span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#9ca6a1] leading-relaxed mt-2">
                    {pillar.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/[0.07] bg-[#060807]/70 px-2.5 py-1 font-mono text-[11px] text-[#9ca6a1] group-hover:border-emerald-500/20 group-hover:text-[#d1dbd6] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
