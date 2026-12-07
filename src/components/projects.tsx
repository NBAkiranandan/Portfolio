'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Layers,
  X,
  CheckCircle2,
  Activity,
} from 'lucide-react'
import { projects, siteConfig, ProjectItem } from '@/data/portfolio'
import { SectionHeader, Reveal, EASE_OUT_EXPO } from './motion'
import { ProjectVisual } from './project-visual'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const activeProject = projects.find((p) => p.id === 'devpilot')
  const deployedFeatured = projects.find((p) => p.featured) || projects[1]
  const otherProjects = projects.filter(
    (p) => p.id !== deployedFeatured.id && p.id !== activeProject?.id
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#060807]"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="03"
              label="Selected Work"
              title="Featured Engineering Projects"
              description="AI-powered codebase tooling, a live production MERN portal built during my university internship, and object-oriented Java desktop engineering."
              id="projects-heading"
            />
          </div>

          <Reveal delay={0.1}>
            <a
              href={siteConfig.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0b0f0d] px-4 py-2.5 font-mono text-xs text-[#cbd5d0] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors self-start sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>All Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        {/* 01 // DevPilot — AI-Powered GitHub Repository Analysis Platform */}
        {activeProject && (
          <Reveal className="mb-8">
            <article className="group relative rounded-2xl border border-emerald-500/25 bg-[#0b0f0d] p-6 sm:p-8 hover:border-emerald-500/45 transition-colors duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 min-w-0 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-emerald-400">
                      {`${activeProject.index} // CURRENTLY BUILDING`}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      <Activity className="h-3 w-3 animate-pulse" aria-hidden="true" />
                      Active Build
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#f2f5f3] tracking-tight">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#cbd5d0]">
                      {activeProject.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-[#9ca6a1] leading-relaxed">
                    {activeProject.solution}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-white/[0.07] bg-[#060807] px-2.5 py-1 font-mono text-[11px] text-[#cbd5d0]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {activeProject.github && (
                        <a
                          href={activeProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#060807] px-3.5 py-2 text-xs font-medium text-[#f2f5f3] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#101613] px-4 py-2 font-mono text-xs text-[#cbd5d0] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Architecture &amp; Specs</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <ProjectVisual projectId={activeProject.id} />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 02 // Flagship Deployed Project — OBCPMP */}
        <Reveal className="mb-8">
          <article className="group relative rounded-2xl border border-white/[0.09] bg-[#0b0f0d] p-6 sm:p-8 lg:p-10 hover:border-emerald-500/35 transition-colors duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 min-w-0 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="font-mono text-xs text-emerald-400">
                      {`${deployedFeatured.index} // DEPLOYED IN PRODUCTION`}
                    </span>
                    <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      {deployedFeatured.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#f2f5f3] tracking-tight">
                    {deployedFeatured.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#cbd5d0]">
                    {deployedFeatured.tagline}
                  </p>

                  <div className="mt-6 space-y-4 text-sm text-[#9ca6a1] leading-relaxed">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#64706a] block mb-1">
                        Problem
                      </span>
                      <p>{deployedFeatured.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400/80 block mb-1">
                        Solution
                      </span>
                      <p>{deployedFeatured.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/[0.07]">
                  <div className="flex flex-wrap gap-2">
                    {deployedFeatured.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.07] bg-[#060807] px-2.5 py-1 font-mono text-[11px] text-[#cbd5d0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {deployedFeatured.live && (
                      <a
                        href={deployedFeatured.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#04110b] hover:bg-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Application</span>
                      </a>
                    )}
                    {deployedFeatured.github && (
                      <a
                        href={deployedFeatured.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#060807] px-4 py-2 text-xs font-medium text-[#f2f5f3] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(deployedFeatured)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#101613] px-4 py-2 font-mono text-xs text-[#cbd5d0] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Architecture &amp; Specs</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <ProjectVisual projectId={deployedFeatured.id} />
              </div>
            </div>
          </article>
        </Reveal>

        {/* 03 // AVVJ Cart */}
        {otherProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-8">
            {otherProjects.map((project, idx) => (
              <Reveal key={project.id} delay={0.08 * (idx + 1)}>
                <article className="group rounded-2xl border border-white/[0.08] bg-[#0b0f0d] p-6 sm:p-8 hover:border-emerald-500/35 transition-colors duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 min-w-0">
                      <ProjectVisual projectId={project.id} />
                    </div>

                    <div className="lg:col-span-7 min-w-0 flex flex-col justify-between space-y-5">
                      <div>
                        <span className="font-mono text-xs text-emerald-400/85 block mb-2">
                          {`${project.index} // ${project.category}`}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-[#f2f5f3] group-hover:text-emerald-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm font-medium text-[#cbd5d0]">
                          {project.tagline}
                        </p>
                        <p className="mt-3 text-sm text-[#9ca6a1] leading-relaxed">
                          {project.solution}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.07] space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-white/[0.07] bg-[#060807] px-2.5 py-1 font-mono text-[11px] text-[#9ca6a1]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#101613] px-3.5 py-2 text-xs font-medium text-[#f2f5f3] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                              >
                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-[#cbd5d0] hover:border-emerald-500/40 transition-colors"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Live</span>
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#8b9590] hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-2 py-1"
                          >
                            <span>Architecture &amp; Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0b0f0d] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <div>
                  <span className="font-mono text-xs text-emerald-400">
                    {`${selectedProject.index} // ${selectedProject.category}`}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-display text-2xl font-semibold text-[#f2f5f3]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg border border-white/[0.08] text-[#8b9590] hover:text-[#f2f5f3] hover:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="py-6 space-y-6 text-sm">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#64706a] mb-2">
                    Overview
                  </h4>
                  <p className="text-[#cbd5d0] leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/[0.07] bg-[#060807] p-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#64706a] mb-1.5">
                      Problem / Scope
                    </h4>
                    <p className="text-xs text-[#9ca6a1] leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">
                      Architecture Notes
                    </h4>
                    <ul className="space-y-1.5 text-xs text-[#cbd5d0]">
                      {selectedProject.architectureNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-emerald-400 shrink-0" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#64706a] mb-3">
                    Key Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-[#cbd5d0]">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#64706a] mb-2.5">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-white/[0.08] bg-[#060807] px-2.5 py-1 font-mono text-[11px] text-[#d1dbd6]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/[0.1] px-4 py-2 text-xs font-medium text-[#9ca6a1] hover:text-[#f2f5f3] transition-colors"
                >
                  Close
                </button>
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live Application</span>
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#04110b] hover:bg-emerald-400 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>Open Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
