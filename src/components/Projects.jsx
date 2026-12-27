import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Eye, Globe, X } from 'lucide-react';
import { experienceHighlights, systemLogs } from '../data/portfolio.js';
import { useLiveProfile } from '../context/LiveProfileContext.jsx';

export default function Projects() {
  const { projects: featuredProjects } = useLiveProfile();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="surface-lavender-a relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d28d9]">
            Featured Work
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#09061a] sm:text-5xl">
            Projects That Define{' '}
            <span className="relative inline-block italic font-semibold text-[#5b21b6]">
              My Journey
              <svg
                className="pointer-events-none absolute -bottom-2 left-0 w-full"
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10 Q110 -2 218 9"
                  stroke="#8b5cf6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p className="mt-5 text-base text-slate-700 sm:text-lg">
            Every public repository on GitHub in priority order — grounded AI, DSA mastery,
            full-stack logs, and Python tooling.
          </p>
        </motion.div>

        {/* Pinned Featured Project Grid */}
        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative rounded-[2rem] border border-purple-300/75 bg-white/95 p-3.5 pt-8 shadow-[0_16px_42px_rgba(76,29,149,0.14)] transition-all duration-300 hover:scale-[1.015] hover:rotate-[0.6deg] hover:border-[#6d28d9] hover:bg-[#ddd6fe] hover:shadow-[0_26px_62px_rgba(76,29,149,0.28)]"
            >
              <div className="pin-hole absolute top-3 left-1/2 -translate-x-1/2" aria-hidden="true" />
              <div className="flex h-full flex-col rounded-[1.5rem] bg-[#f3efff] p-6 transition-colors duration-300 group-hover:bg-[#ede9fe] sm:p-7">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d28d9]">
                  {project.kicker}
                </p>
                <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#09061a] transition-colors group-hover:text-[#6d28d9]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {project.description}
                </p>

                {project.leetcodeBar && (
                  <div className="mt-4">
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div className="bg-emerald-500" style={{ width: `${(11 / 19) * 100}%` }} />
                      <div className="bg-amber-400" style={{ width: `${(7 / 19) * 100}%` }} />
                      <div className="bg-rose-500" style={{ width: `${(1 / 19) * 100}%` }} />
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                      {project.metrics}
                    </p>
                  </div>
                )}

                {!project.leetcodeBar && (
                  <p className="mt-4 font-mono text-[11px] font-semibold text-slate-500">
                    {project.metrics}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-purple-300 bg-white px-4 py-2 text-xs font-bold text-[#4c1d95] transition-colors hover:border-[#6d28d9] hover:bg-[#5b21b6] hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#6d28d9] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#09061a]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#09061a] transition-colors hover:text-[#6d28d9]"
                  >
                    Source Code
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Experience & Recognition strip */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {experienceHighlights.map((exp) => (
            <div
              key={exp.role}
              className="rounded-2xl border border-purple-300/75 bg-white/95 p-5 shadow-[0_12px_32px_rgba(76,29,149,0.11)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6d28d9] hover:bg-gradient-to-br hover:from-[#ede9fe] hover:to-[#c7d2fe] hover:shadow-[0_18px_42px_rgba(76,29,149,0.24)]"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d28d9]">
                {exp.period}
              </p>
              <h4 className="mt-1.5 text-lg font-extrabold text-[#09061a]">{exp.role}</h4>
              <p className="text-xs font-semibold text-slate-500">{exp.org}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{exp.detail}</p>
            </div>
          ))}
        </div>

        {/* System Logs & Other Repositories */}
        <div className="mt-20">
          <div className="flex items-center gap-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#4c1d95] whitespace-nowrap">
              System Logs &amp; Portfolio Links
            </h3>
            <div className="h-px w-full bg-purple-400/50" />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {systemLogs.map((log) => (
              <a
                key={log.title}
                href={log.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-purple-300/75 bg-white/95 p-5 shadow-[0_10px_28px_rgba(76,29,149,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6d28d9] hover:bg-gradient-to-br hover:from-[#ede9fe] hover:to-[#c7d2fe] hover:shadow-[0_18px_40px_rgba(76,29,149,0.24)]"
              >
                <div>
                  <p className="text-[15px] font-extrabold leading-snug text-[#09061a] group-hover:text-[#6d28d9]">
                    {log.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{log.subtitle}</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-slate-200 bg-[#f4f3fa] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4c1d95] group-hover:border-[#8b5cf6] group-hover:bg-[#6d28d9] group-hover:text-white transition-colors">
                    {log.badge}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#6d28d9]" />
                </div>
              </a>
            ))}
          </div>
        </div>

        <p
          className="mt-14 text-center text-3xl font-bold text-[#6d28d9] rotate-1 sm:text-4xl"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Shipping practical systems, one commit at a time...
        </p>
      </div>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09061a]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key="project-modal-card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[2rem] border border-purple-400/50 bg-gradient-to-br from-[#0e0a24] via-[#1b1240] to-[#09061a] p-7 text-white shadow-[0_30px_90px_rgba(9,6,26,0.65)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/80 transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#22d3ee]">
                {selectedProject.kicker}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-3xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                {selectedProject.description}
              </p>

              <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c4b5fd]">
                  Verified Snapshot
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {selectedProject.metrics}
                </p>
                {selectedProject.leetcodeBar && (
                  <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="bg-emerald-400" style={{ width: `${(11 / 19) * 100}%` }} />
                    <div className="bg-amber-400" style={{ width: `${(7 / 19) * 100}%` }} />
                    <div className="bg-rose-400" style={{ width: `${(1 / 19) * 100}%` }} />
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8b5cf6]/45 bg-[#5b21b6]/35 px-3 py-1 font-mono text-[11px] font-semibold text-[#e9d5ff]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#22d3ee] px-5 py-2.5 text-xs font-bold text-[#09061a] transition-colors hover:bg-white"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Open Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                >
                  View Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
