import React from 'react';
import { ArrowUpRight, Award, FileText, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const connectLinks = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/ravnoor-1407',
    href: profile.links.github,
    icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: '/in/ravnoor-kaur-rk2007',
    href: profile.links.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Editorial Portfolio',
    value: 'ravnoor-1407.github.io',
    href: profile.links.editorialPortfolio,
    icon: Globe,
    external: true,
  },
  {
    label: 'Resume',
    value: 'View Online',
    href: profile.links.resume,
    icon: FileText,
    external: true,
  },
  {
    label: 'Certificates',
    value: 'Google Drive (17 PDFs)',
    href: profile.links.driveFolder,
    icon: Award,
    external: true,
  },
];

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
            <p className="text-slate-200">
              {profile.degree} · {profile.universityShort}
            </p>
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

        {/* Complete Connect Directory */}
        <div className="border-t border-white/10 pt-8 pb-8">
          <p className="mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#22d3ee] sm:text-center">
            Connect With Me
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {connectLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-[#8b5cf6] hover:bg-[#6d28d9]/20"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#22d3ee] transition-colors group-hover:bg-[#6d28d9] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-semibold tracking-[0.02em] text-slate-100 group-hover:text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-[#22d3ee]" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 font-mono text-[11px] tracking-[0.12em] text-slate-400 sm:flex-row">
          <div>
            <a href="#contact" className="hover:text-[#22d3ee]">
              Contact Form
            </a>
            <span className="mx-2 text-slate-600">|</span>
            <span>© 2026 {profile.name} · Built with React &amp; Vite</span>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="tracking-[0.03em] text-slate-200 hover:text-[#22d3ee] transition-colors"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
