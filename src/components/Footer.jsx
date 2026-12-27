import React from 'react';
import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="bg-[#0b0917] px-5 pt-16 pb-10 text-slate-300 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top 3-column monospace metadata bar */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:grid-cols-3">
          <div className="space-y-1">
            <p className="text-slate-200">AI &amp; ML · Full-Stack</p>
            <p>RAG Systems, React, FastAPI</p>
            <p>C++ Data Structures</p>
          </div>
          <div className="space-y-1 sm:text-center">
            <p className="text-slate-200">{profile.degree} · {profile.universityShort}</p>
            <p>
              <a
                href="#projects"
                className="underline decoration-[#8b5cf6] underline-offset-4 hover:text-[#22d3ee]"
              >
                View Work
              </a>
            </p>
          </div>
          <div className="space-y-1 sm:text-right">
            <p className="text-slate-200">{profile.location}</p>
            <p>Open to Internships · 2026</p>
          </div>
        </div>

        {/* Giant lowercase centerpiece wordmark */}
        <div className="py-10 text-center select-none overflow-hidden">
          <p className="text-[19vw] font-black lowercase leading-[0.88] tracking-tighter text-[#f4f3fa] sm:text-[16vw]">
            ravnoor
          </p>
        </div>

        {/* Bottom 3-column bar */}
        <div className="grid grid-cols-1 items-center gap-4 border-t border-white/10 pt-8 font-mono text-[11px] tracking-[0.14em] text-slate-400 sm:grid-cols-3">
          <div>
            <a href="#contact" className="hover:text-[#22d3ee]">
              Contact
            </a>
            <span className="mx-2 text-slate-600">|</span>
            <span>© 2026 {profile.name} · Built with React</span>
          </div>
          <div className="sm:text-center">
            <a
              href={`mailto:${profile.email}`}
              className="tracking-[0.03em] text-slate-200 hover:text-[#22d3ee] transition-colors"
            >
              {profile.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-4 sm:justify-end">
            <a
              href={profile.links.editorialPortfolio}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#22d3ee]"
            >
              Editorial Portfolio ↗
            </a>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#22d3ee]"
            >
              Resume ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
