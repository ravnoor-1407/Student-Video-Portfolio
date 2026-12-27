import React from 'react';
import { motion } from 'framer-motion';
import { useLiveProfile } from '../context/LiveProfileContext.jsx';

const badges = ['React', 'Python', 'FastAPI', 'C++'];

export default function About() {
  const { profile } = useLiveProfile();
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#5b21b6] via-[#6d28d9] to-[#3b1578] pt-24 pb-32 text-white"
    >
      {/* Decorative pulsing 4-point star SVGs */}
      <svg
        className="pointer-events-none absolute top-14 right-10 h-14 w-14 text-[#22d3ee]/45 animate-pulse"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-28 left-8 h-10 w-10 text-[#c4b5fd]/35 animate-pulse"
        style={{ animationDelay: '0.8s' }}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 md:grid-cols-12">
        {/* Left: Hanging Lanyard ID Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: -6 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex flex-col items-center"
        >
          {/* Lanyard strap & metal clip */}
          <div className="h-14 w-8 rounded-b-sm bg-[#09061a]/90 shadow-md" aria-hidden="true" />
          <div className="-mt-1 h-4 w-12 rounded-md bg-gradient-to-b from-slate-200 to-slate-500 shadow" aria-hidden="true" />

          {/* Tilted black-framed ID badge */}
          <div className="w-full max-w-[300px] rounded-[1.85rem] border-[6px] border-[#09061a] bg-[#0f0a24] p-4 shadow-[0_30px_70px_rgba(9,6,26,0.55)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1">
            <div className="mx-auto mb-3 h-2 w-12 rounded-full bg-[#2a2445]" aria-hidden="true" />
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1338]">
              <img
                src="/assets/ravnoor-kaur.jpeg"
                alt="Ravnoor Kaur ID badge photo"
                className="aspect-[4/4.3] w-full object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">{profile.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#22d3ee]">
                  {profile.degree} · {profile.universityShort}
                </p>
              </div>
              <span className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                8.44
              </span>
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
              {profile.period} · {profile.location}
            </p>
          </div>
        </motion.div>

        {/* Right: Greeting, Bio, Core Tech Pills & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="md:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#22d3ee]">
            01 · About Me
          </p>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
            Hello<span className="text-[#22d3ee]">!</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">
            Hi, I’m <span className="font-extrabold text-white">{profile.name}</span>, an aspiring
            software developer and B.Tech CSE (AI &amp; ML) student at{' '}
            <span className="font-semibold text-white">{profile.university}</span> in{' '}
            <span className="font-semibold text-[#c4b5fd]">{profile.location}</span>. I love
            turning practical ideas into grounded AI assistants and clean, fast full-stack web
            applications.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Previously interned with <strong className="text-white">Times of India</strong> (Times
            Foundation, Jun 2025 – Jul 2026) leading community initiatives across 2 government schools
            &amp; 250+ students, and <strong className="text-white">Uplyx Solutions</strong> (June
            2026) building applied ML pipelines.
          </p>

          {/* Interactive tech pills matching reference's logo row */}
          <div className="mt-7 flex flex-wrap gap-3">
            {badges.map((item) => (
              <span
                key={item}
                className="cursor-default rounded-full border border-white/25 bg-white/10 px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#22d3ee] hover:bg-[#22d3ee] hover:text-[#09061a]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Real verified metrics strip */}
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-[#09061a]/30 px-4 py-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22d3ee]/70 hover:bg-[#4c1d95]/55"
              >
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Curved white bottom wave divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 90" fill="none" className="block h-14 w-full sm:h-20" preserveAspectRatio="none">
          <path
            d="M0,45 C320,98 1120,-10 1440,52 L1440,90 L0,90 Z"
            fill="#c4b5fd"
          />
        </svg>
      </div>
    </section>
  );
}
