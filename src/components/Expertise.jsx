import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { expertiseItems } from '../data/portfolio.js';

export default function Expertise() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 70%', 'end 65%'],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#f4f0ff] via-[#f1ebff] to-[#efeaff] bg-grid-80 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d28d9]">
            My Expertise
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#09061a] sm:text-5xl">
            Building Modern Digital Solutions with{' '}
            <span className="italic font-semibold text-[#6d28d9]">
              Code &amp; AI
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Combining full-stack engineering, grounded RAG pipelines, and core computer science to
            ship reliable software.
          </p>
        </motion.div>

        {/* Winding S-curve path connecting 4 pinned cards */}
        <div className="relative mt-20">
          {/* Desktop scroll-revealed S-curve */}
          <svg
            className="pointer-events-none absolute left-1/2 top-4 hidden h-[calc(100%-2rem)] w-full max-w-3xl -translate-x-1/2 md:block"
            viewBox="0 0 600 900"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M300 0 C540 120, 60 280, 300 450 C540 620, 60 760, 300 900"
              stroke="#ddd6fe"
              strokeWidth="4"
              strokeDasharray="10 12"
            />
            <motion.path
              d="M300 0 C540 120, 60 280, 300 450 C540 620, 60 760, 300 900"
              stroke="url(#expertiseGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="expertiseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6d28d9" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 flex flex-col gap-10 md:gap-12">
            {expertiseItems.map((item, idx) => {
              const alignRight = idx % 2 === 1;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: 0.06 }}
                  className={`flex w-full ${
                    alignRight ? 'md:justify-end' : 'md:justify-start'
                  }`}
                >
                  <article
                    className={`group relative w-full max-w-md rounded-[2rem] border border-purple-200/80 bg-white/95 p-7 pt-9 shadow-[0_14px_45px_rgba(76,29,149,0.08)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:border-[#7c3aed] hover:bg-gradient-to-br hover:from-[#ede9fe] hover:to-[#e0e7ff] hover:shadow-[0_22px_55px_rgba(109,40,217,0.2)] ${item.tilt}`}
                  >
                    <div className="pin-hole absolute top-3.5 left-1/2 -translate-x-1/2" aria-hidden="true" />
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#6d28d9]">
                        {item.tag}
                      </span>
                      <span className="font-mono text-2xl font-bold text-slate-200">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#09061a]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full bg-[#f4f3fa] px-3 py-1 font-mono text-[11px] font-semibold text-[#4c1d95] transition-colors group-hover:bg-white/90"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>

        <p
          className="mt-16 text-center text-3xl font-bold text-[#6d28d9] -rotate-1 sm:text-4xl"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Turning ideas into reality!
        </p>
      </div>
    </section>
  );
}
