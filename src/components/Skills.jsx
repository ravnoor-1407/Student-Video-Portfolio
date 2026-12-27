import React from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="relative bg-gradient-to-b from-[#efeaff] via-[#ebe6ff] to-[#f4f0ff] bg-grid-50 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d28d9]">
            Technical Stack
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#09061a] sm:text-5xl">
            Technologies I Work With
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Practical tools across AI/ML, full-stack web development, problem-solving, and shipping.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group relative overflow-hidden rounded-3xl border border-purple-200/80 bg-white/95 p-7 shadow-[0_10px_32px_rgba(76,29,149,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7c3aed] hover:bg-gradient-to-br hover:from-[#ede9fe] hover:to-[#e0e7ff] hover:shadow-[0_22px_55px_rgba(109,40,217,0.2)]"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-[#8b5cf6]/15 to-[#22d3ee]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#6d28d9]">
                0{idx + 1} · Stack
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#09061a]">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{group.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="cursor-default rounded-full border border-purple-200/70 bg-[#f6f3ff] px-4 py-1.5 text-sm font-semibold text-slate-800 transition-colors group-hover:bg-white/85 hover:!border-[#6d28d9] hover:!bg-[#6d28d9] hover:!text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
