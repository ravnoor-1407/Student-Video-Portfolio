import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [tone, setTone] = useState('hero'); // 'hero' | 'purple' | 'light' | 'dark'
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateTone = () => {
      const y = window.scrollY + 80;
      const getBounds = (id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return { top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight };
      };

      const hero = getBounds('home');
      const about = getBounds('about');
      const contact = getBounds('contact');

      if (hero && y < hero.bottom - 20) {
        setTone('hero');
      } else if (about && y >= about.top - 20 && y < about.bottom - 40) {
        setTone('purple');
      } else if (contact && y >= contact.top - 20) {
        setTone('dark');
      } else {
        setTone('light');
      }
    };

    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', updateTone);
    return () => {
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', updateTone);
    };
  }, []);

  const navClasses =
    tone === 'hero'
      ? 'bg-transparent text-white border-transparent'
      : tone === 'purple'
        ? 'bg-[#5b21b6]/90 backdrop-blur-xl text-white border-white/15'
        : tone === 'dark'
          ? 'bg-[#09061a]/85 backdrop-blur-xl text-white border-white/10'
          : 'bg-[#c4b5fd]/88 backdrop-blur-xl text-[#0b1020] border-purple-700/25 shadow-[0_4px_30px_rgba(76,29,149,0.12)]';

  const linkClasses =
    tone === 'light'
      ? 'text-[#0b1020]/75 hover:text-[#6d28d9]'
      : 'text-white/85 hover:text-[#22d3ee]';

  const ctaClasses =
    tone === 'hero'
      ? 'border border-white/30 bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#4c1d95]'
      : tone === 'light'
        ? 'bg-[#09061a] text-white hover:bg-[#6d28d9]'
        : 'bg-white text-[#09061a] hover:bg-[#22d3ee]';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${navClasses}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            className="text-lg font-extrabold tracking-tight whitespace-nowrap"
          >
            Ravnoor<span className={tone === 'light' ? 'text-[#6d28d9]' : 'text-[#22d3ee]'}>.</span>
          </a>

          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${linkClasses}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={profile.links.editorialPortfolio}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1 rounded-full border border-current/25 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${linkClasses} hover:border-current/60`}
            >
              Editorial
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#contact"
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${ctaClasses}`}
            >
              Hire Me
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation drawer menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[55] bg-[#09061a]/65 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-0 z-[60] bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#1e1b4b] px-6 pt-5 pb-8 text-white shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between pb-5 border-b border-white/15">
                <span className="text-xl font-extrabold tracking-tight">
                  Ravnoor<span className="text-[#22d3ee]">.</span>
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col divide-y divide-white/15">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-3.5 text-lg font-semibold text-white/95 hover:text-[#22d3ee] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full rounded-full bg-white py-3 text-center text-sm font-bold text-[#4c1d95] hover:bg-[#22d3ee] hover:text-[#09061a] transition-colors"
                >
                  Hire Me
                </a>
                <a
                  href={profile.links.editorialPortfolio}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/30 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/90 hover:border-[#22d3ee] hover:text-[#22d3ee] transition-colors"
                >
                  Editorial Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
