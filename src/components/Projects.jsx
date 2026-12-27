import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe } from 'lucide-react';
import { experienceHighlights, featuredProjects, systemLogs } from '../data/portfolio.js';

export default function Projects() {
  return (
    <section id="projects" className="relative bg-gradient-to-b from-[#f4f0ff] via-[#f1ebff] to-[#efeaff] bg-grid-80 py-24 sm:py-32">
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
            <span className="relative inline-block italic font-semibold text-[#6d28d9]">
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
          <p className="mt-5 text-base text-slate-600 sm:text-lg">
            Every public repository on GitHub in priority order — grounded AI, DSA mastery,
            full-stack logs, and Python tooling.
          </p>
        </motion.div>

        {/* Pinned Featured Project Grid (2x2 on desktop for balanced 4 real repos) */}
        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative rounded-[2rem] border border-purple-200/80 bg-white/95 p-3.5 pt-8 shadow-[0_12px_36px_rgba(76,29,149,0.08)] transition-all duration-300 hover:scale-[1.015] hover:rotate-[0.6deg] hover:border-[#7c3aed] hover:bg-[#ede9fe] hover:shadow-[0_24px_60px_rgba(109,40,217,0.22)]"
            >
              <div className="pin-hole absolute top-3 left-1/2 -translate-x-1/2" aria-hidden="true" />
              <div className="flex h-full flex-col rounded-[1.5rem] bg-[#f5f2fc] p-6 transition-colors duration-300 group-hover:bg-[#e8e1ff]/90 sm:p-7">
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

                <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200/80">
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
              className="rounded-2xl border border-purple-200/80 bg-white/95 p-5 shadow-[0_8px_28px_rgba(76,29,149,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7c3aed] hover:bg-gradient-to-br hover:from-[#ede9fe] hover:to-[#e0e7ff] hover:shadow-[0_16px_38px_rgba(109,40,217,0.18)]"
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
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-slate-500 whitespace-nowrap">
              System Logs &amp; Portfolio Links
            </h3>
            <div className="h-px w-full bg-slate-200" />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {systemLogs.map((log) => (
              <a
                key={log.title}
                href={log.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/80 bg-white/95 p-5 shadow-[0_8px_24px_rgba(76,29,149,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7c3aed] hover:bg-gradient-to-br hover:from-[#ede9fe] hover:to-[#e0e7ff] hover:shadow-[0_16px_36px_rgba(109,40,217,0.18)]"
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
    </section>
  );
}
