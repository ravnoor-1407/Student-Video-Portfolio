import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hideTimer = setTimeout(() => setVisible(false), prefersReduced ? 150 : 980);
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#5b21b6] bg-[radial-gradient(circle_at_50%_45%,#7c3aed_0%,#5b21b6_58%,#3b0764_100%)]"
          aria-hidden="true"
        >
          <div className="relative select-none text-center">
            {/* Base translucent layer */}
            <p className="font-display text-6xl font-bold tracking-tight text-[#1e1b4b]/45 sm:text-7xl md:text-8xl">
              Ravnoor<span>.</span>
            </p>

            {/* Bottom-to-top vertical wipe fill layer */}
            <motion.p
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 font-display text-6xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl"
            >
              Ravnoor<span className="text-[#22d3ee]">.</span>
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
