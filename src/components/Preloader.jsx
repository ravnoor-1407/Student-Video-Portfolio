import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hideTimer = setTimeout(() => setVisible(false), prefersReduced ? 150 : 950);
    const doneTimer = setTimeout(() => onFinish?.(), prefersReduced ? 250 : 1550);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-[#09061a] via-[#3b1578] to-[#6d28d9]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="text-center select-none"
          >
            <p className="font-[var(--font-display)] text-5xl sm:text-7xl font-bold tracking-tight text-white">
              Ravnoor<span className="text-[#22d3ee]">.</span>
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.28em] text-white/75">
              AI &amp; Full-Stack Video Portfolio
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
