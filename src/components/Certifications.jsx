import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { certifications, profile } from '../data/portfolio.js';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & IBM' },
  { id: 'internship', label: 'Internships & CDP' },
  { id: 'coding', label: 'Coding & Labs' },
  { id: 'hackathon', label: 'Hackathon' },
];

const matchesFilter = (cert, filterId) => {
  if (filterId === 'all') return true;
  const cat = cert.category.toUpperCase();
  if (filterId === 'ai') return /\b(IBM|AI|GEN AI|AGENTIC AI|DATA SCIENCE)\b/.test(cat);
  if (filterId === 'internship') return /\b(INTERNSHIP|TRAINING|CDP)\b/.test(cat);
  if (filterId === 'coding') return /\b(C\+\+|PYTHON|CODING)\b/.test(cat) || cat.includes('C++');
  if (filterId === 'hackathon') return /\bHACKATHON\b/.test(cat);
  return true;
};

function CertCard({ cert, cardKey, isFlipped, onToggle }) {
  return (
    <div
      className="cert-card-wrap perspective-1000 w-[270px] shrink-0 sm:w-[290px]"
      onClick={() => onToggle(isFlipped ? null : cardKey)}
    >
      <div
        className={`cert-card-inner preserve-3d relative h-[290px] w-full cursor-pointer transition-transform duration-700 ${
          isFlipped ? 'is-flipped' : ''
        }`}
      >
        {/* Front face */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[1.8rem] border border-purple-300/75 bg-white/95 p-6 pt-9 shadow-[0_14px_38px_rgba(76,29,149,0.14)]">
          <div className="pin-hole absolute top-3.5 left-1/2 -translate-x-1/2" aria-hidden="true" />
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d28d9]">
                {cert.category}
              </span>
              <span className="font-mono text-lg font-bold text-slate-300">
                {cert.id}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#09061a]">
              {cert.title}
            </h3>
          </div>
          <div className="rounded-2xl bg-[#f4f3fa] px-4 py-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              Issued System Node
            </p>
            <p className="mt-1 text-xs font-bold text-[#09061a]">{cert.issuer}</p>
            <p className="mt-0.5 font-mono text-[10px] text-[#6d28d9]">{cert.date}</p>
          </div>
        </div>

        {/* Back face (3D Flip) */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[1.8rem] border border-[#8b5cf6]/50 bg-gradient-to-br from-[#09061a] via-[#130c2e] to-[#09061a] p-6 text-white shadow-[0_20px_50px_rgba(109,40,217,0.3)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#22d3ee]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secured Node
            </span>
            <span className="font-mono text-[10px] text-white/50">
              SYS #{cert.id}
            </span>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#c4b5fd]">
              Verification Object
            </p>
            <h4 className="mt-2 text-base font-extrabold leading-snug text-white">
              {cert.title}
            </h4>
            <p className="mt-1.5 text-xs text-white/65">
              {cert.issuer} · {cert.date}
            </p>
          </div>

          <div>
            <a
              href={cert.pdfUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#7c3aed] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#22d3ee] hover:text-[#09061a]"
            >
              View PDF Certificate
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#22d3ee]">
              ● Verified Proof
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const scrollerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [flippedKey, setFlippedKey] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCerts = useMemo(
    () => certifications.filter((c) => matchesFilter(c, activeFilter)),
    [activeFilter]
  );

  // Build seamless loop track with consistent speed across every filter
  const { trackItems, durationSec, isSingle } = useMemo(() => {
    if (filteredCerts.length <= 1) {
      return { trackItems: filteredCerts, durationSec: 14, isSingle: true };
    }
    const repeatHalf = Math.max(1, Math.ceil(6 / filteredCerts.length));
    const half = Array.from({ length: repeatHalf }, () => filteredCerts).flat();
    return {
      trackItems: [...half, ...half],
      durationSec: Math.max(20, Math.round(half.length * 3.4)),
      isSingle: false,
    };
  }, [filteredCerts]);

  // Reset horizontal scroll position and resume slider whenever filter changes
  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = 0;
    }
    setPaused(false);
    setFlippedKey(null);
  }, [activeFilter]);

  const nudgeScroll = (dir) => {
    setPaused(true);
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="certifications"
      className="surface-lavender-c relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d28d9]">
              System Badges · {certifications.length} PDF Proofs
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#09061a] sm:text-5xl">
              Professional Credentials
            </h2>
            <p className="mt-2 text-sm text-slate-700 sm:text-base">
              Hover (or tap) any card to flip and open the verified Google Drive PDF certificate.
            </p>
          </motion.div>

          <div className="flex items-center gap-2.5">
            {!isSingle && (
              <button
                type="button"
                onClick={() => nudgeScroll(-1)}
                aria-label="Scroll Left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-300 bg-white/90 text-[#09061a] shadow-sm transition-colors hover:border-[#6d28d9] hover:bg-[#6d28d9] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume marquee' : 'Pause marquee'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-300 bg-white/90 text-[#09061a] shadow-sm transition-colors hover:border-[#6d28d9] hover:bg-[#6d28d9] hover:text-white"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            {!isSingle && (
              <button
                type="button"
                onClick={() => nudgeScroll(1)}
                aria-label="Scroll Right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-300 bg-white/90 text-[#09061a] shadow-sm transition-colors hover:border-[#6d28d9] hover:bg-[#6d28d9] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter certifications by category"
        >
          {FILTERS.map((f) => {
            const count = certifications.filter((c) => matchesFilter(c, f.id)).length;
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
                  isActive
                    ? 'border-[#5b21b6] bg-[#5b21b6] text-white shadow-[0_8px_22px_rgba(91,33,182,0.3)]'
                    : 'border-purple-300/80 bg-white/85 text-[#4c1d95] hover:border-[#6d28d9] hover:bg-white'
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-purple-100 text-[#6d28d9]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Consistent animated curved-string slider for EVERY filter */}
      <div className="relative mt-10">
        <svg
          className="pointer-events-none absolute top-5 left-0 w-full h-12 text-purple-300"
          viewBox="0 0 1440 48"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 12 Q360 44 720 14 T1440 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
        </svg>

        <div
          ref={scrollerRef}
          className={`marquee-viewport overflow-x-auto pb-8 pt-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            paused ? 'is-paused' : ''
          }`}
        >
          <div
            key={activeFilter}
            className={`${isSingle ? 'marquee-track-single' : 'marquee-track'} gap-6 px-6`}
            style={{ animationDuration: `${durationSec}s` }}
          >
            {trackItems.map((cert, index) => {
              const cardKey = `${activeFilter}-${cert.id}-${index}`;
              return (
                <CertCard
                  key={cardKey}
                  cert={cert}
                  cardKey={cardKey}
                  isFlipped={flippedKey === cardKey}
                  onToggle={setFlippedKey}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <a
          href={profile.links.driveFolder}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#6d28d9] hover:text-[#09061a] transition-colors"
        >
          Open Full Certificates Folder on Google Drive
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
