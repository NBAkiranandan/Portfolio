'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Code2,
  Globe,
  Server,
  Coffee,
  Database,
  Cpu,
  Wrench,
} from 'lucide-react'
import { skillCategories } from '@/data/portfolio'
import { SectionHeader, Reveal, EASE_OUT_EXPO } from './motion'

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  'java-backend': Coffee,
  databases: Database,
  'core-cs': Cpu,
  tools: Wrench,
}

const shortLabels: Record<string, string> = {
  languages: 'Languages',
  frontend: 'Frontend',
  backend: 'Backend',
  'java-backend': 'Java Backend',
  databases: 'Databases',
  'core-cs': 'Core CS',
  tools: 'Tools',
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory)

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0b0f0d]/50"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="02"
              label="Technical Skills"
              title="Languages, Frameworks & Core CS"
              description="Technologies and computer science foundations spanning full-stack MERN engineering, Java/Spring & .NET backends, relational/NoSQL databases, and Agile tooling."
              id="skills-heading"
            />
          </div>

          <Reveal
            delay={0.1}
            className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#060807] p-1.5 self-start"
          >
            <FilterButton
              active={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              label="All"
            />
            {skillCategories.map((cat) => (
              <FilterButton
                key={cat.id}
                active={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                label={shortLabels[cat.id] || cat.title}
              />
            ))}
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="space-y-6"
          >
            {visibleCategories.map((category) => {
              const Icon = categoryIcons[category.id] || Code2

              return (
                <div
                  key={category.id}
                  className="rounded-xl border border-white/[0.08] bg-[#060807]/90 p-6 sm:p-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.07]">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#f2f5f3]">
                          {category.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#7c8781]">{category.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#64706a] self-start sm:self-center">
                      {category.skills.length} items
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex flex-col justify-between rounded-lg border border-white/[0.06] bg-[#0b0f0d] px-4 py-3.5 hover:border-emerald-500/35 hover:bg-[#101613] transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-sm text-[#f2f5f3] group-hover:text-emerald-300 transition-colors">
                            {skill.name}
                          </span>
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-white/15 group-hover:bg-emerald-400 transition-colors shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="mt-1.5 font-mono text-[11px] text-[#7c8781] leading-snug">
                          {skill.context}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function FilterButton({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative px-3 py-1.5 rounded-lg font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
        active ? 'text-emerald-300' : 'text-[#8b9590] hover:text-[#f2f5f3]'
      }`}
    >
      {active && (
        <motion.span
          layoutId="skills-filter-pill"
          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
          className="absolute inset-0 rounded-lg bg-emerald-500/12 border border-emerald-500/30"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{label}</span>
    </button>
  )
}
