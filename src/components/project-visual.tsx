'use client'

import { ShieldCheck, Globe, ShoppingBag, Database, GitBranch, Sparkles, Cpu } from 'lucide-react'

export function ProjectVisual({ projectId }: { projectId: string }) {
  if (projectId === 'outcome-based-curriculum-portal') {
    return (
      <div className="relative h-full min-h-[310px] rounded-xl border border-white/[0.08] bg-[#080c0a] overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0e1411] px-4 py-2.5 gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </div>
          <span className="font-mono text-[10px] text-[#9ca6a1] truncate">
            curriculumportal.adityauniversity.in
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400 shrink-0">
            <Globe className="h-3 w-3" />
            Live
          </span>
        </div>

        <div className="p-5 sm:p-6 space-y-4 bg-dot-matrix flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {['Admin', 'HOD', 'Coordinator', 'Faculty'].map((role, idx) => (
              <div
                key={role}
                className={`rounded-lg border px-2.5 py-2 ${
                  idx === 0
                    ? 'border-emerald-500/35 bg-emerald-500/[0.08]'
                    : 'border-white/[0.07] bg-[#0b0f0d]/95'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#8b9590]">
                    RBAC
                  </span>
                  <ShieldCheck
                    className={`h-3 w-3 ${idx === 0 ? 'text-emerald-400' : 'text-[#64706a]'}`}
                  />
                </div>
                <div className="font-display text-xs font-semibold text-[#f2f5f3] truncate">
                  {role}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-[#0b0f0d]/95 p-4 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#8b9590]">
              <span>OBCPMP WORKFLOW</span>
              <span className="text-emerald-400">JWT · ZUSTAND</span>
            </div>
            <div className="space-y-2">
              {[
                { module: 'Curriculum & Syllabus Versioning', tag: 'Mongoose' },
                { module: 'CO–PO Outcome Mapping Matrix', tag: 'REST API' },
                { module: 'Semester-Wise Dynamic Rendering', tag: 'React + TS' },
              ].map((row) => (
                <div
                  key={row.module}
                  className="flex items-center justify-between rounded border border-white/[0.05] bg-[#101613] px-3 py-2 gap-2"
                >
                  <span className="text-xs text-[#d1dbd6] truncate">{row.module}</span>
                  <span className="font-mono text-[10px] text-emerald-400 shrink-0">{row.tag}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#64706a]">
            <span>MERN Stack · Data Seeding</span>
            <span>Aditya University</span>
          </div>
        </div>
      </div>
    )
  }

  if (projectId === 'devpilot') {
    return (
      <div className="relative h-64 rounded-xl border border-emerald-500/20 bg-[#080c0a] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0e1411] px-3.5 py-2">
          <span className="font-mono text-[10px] text-[#9ca6a1]">devpilot // rag-code-index</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
            <Sparkles className="h-3 w-3 animate-pulse" />
            RAG · Agentic AI
          </span>
        </div>

        <div className="p-4 bg-dot-matrix flex-1 flex flex-col justify-between gap-2.5 font-mono">
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: GitBranch, label: 'Repo Index', sub: 'GitHub Code' },
              { icon: Database, label: 'Context', sub: 'RAG + Postgres' },
              { icon: Cpu, label: 'Agentic AI', sub: 'Spring Boot' },
            ].map((node, i) => (
              <div
                key={node.label}
                className={`rounded-md border p-2.5 ${
                  i === 1
                    ? 'border-emerald-500/30 bg-emerald-500/[0.07]'
                    : 'border-white/[0.07] bg-[#0b0f0d]'
                }`}
              >
                <node.icon className="h-3.5 w-3.5 text-emerald-400 mb-1" />
                <div className="text-[10px] font-semibold text-[#f2f5f3]">{node.label}</div>
                <div className="text-[9px] text-[#8b9590] truncate">{node.sub}</div>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-white/[0.07] bg-[#0b0f0d] px-3 py-2.5 flex items-center justify-between text-[10px]">
            <span className="text-[#9ca6a1]">Next.js · React · Java Spring Boot</span>
            <span className="text-emerald-400">PostgreSQL</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-56 rounded-lg border border-white/[0.08] bg-[#080c0a] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0e1411] px-3.5 py-2">
        <span className="font-mono text-[10px] text-[#7c8781]">avvj-cart // java-swing-desktop</span>
        <span className="font-mono text-[10px] text-emerald-400">JDBC · SQL</span>
      </div>

      <div className="p-4 bg-dot-matrix flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-md border border-white/[0.07] bg-[#0b0f0d] p-3">
            <div className="flex items-center gap-1.5 text-emerald-400 mb-1.5">
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="font-mono text-[10px] uppercase">Swing UI</span>
            </div>
            <div className="text-[11px] text-[#9ca6a1]">Catalog &amp; Cart Workflows</div>
          </div>
          <div className="rounded-md border border-emerald-500/25 bg-emerald-500/[0.05] p-3">
            <div className="flex items-center gap-1.5 text-emerald-300 mb-1.5">
              <Database className="h-3.5 w-3.5" />
              <span className="font-mono text-[10px] uppercase">SQL Store</span>
            </div>
            <div className="text-[11px] text-[#cbd5d0]">Order Processing</div>
          </div>
        </div>

        <div className="rounded-md border border-white/[0.07] bg-[#0b0f0d] px-3 py-2 flex items-center justify-between font-mono text-[10px]">
          <span className="text-[#8b9590]">Encapsulation · Inheritance · OOP</span>
          <span className="text-emerald-400">JDBC Connected</span>
        </div>
      </div>
    </div>
  )
}
