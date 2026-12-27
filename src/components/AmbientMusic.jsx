import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const AMBIENT_SRC = '/assets/ambient-music.mp3';
const TARGET_VOLUME = 0.14; // Soft, light background ambience (14%)
const FADE_IN_MS = 1400;
const FADE_OUT_MS = 650;

export default function AmbientMusic() {
  const [pastHero, setPastHero] = useState(false);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const pastHeroRef = useRef(false);
  const playingRef = useRef(false);
  const rafRef = useRef(null);
  const fadeTokenRef = useRef(0);

  const cancelFade = () => {
    fadeTokenRef.current += 1;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const fadeTo = (target, durationMs, onComplete) => {
    const audio = audioRef.current;
    if (!audio) return;

    cancelFade();
    const token = fadeTokenRef.current;
    const startVol = audio.volume;
    const clampedTarget = Math.max(0, Math.min(1, target));
    const startTime = performance.now();

    const step = (now) => {
      if (token !== fadeTokenRef.current) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-in-out curve for gentle ambient transitions
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      audio.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * eased));

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        if (onComplete) onComplete();
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const setPlayingState = (value) => {
    playingRef.current = value;
    setPlaying(value);
  };

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        audio.volume = 0;
        await audio.play();
      }
      if (!pastHeroRef.current || userMutedRef.current) {
        audio.pause();
        audio.volume = 0;
        setPlayingState(false);
        return;
      }
      setPlayingState(true);
      fadeTo(TARGET_VOLUME, FADE_IN_MS);
    } catch {
      // Browser autoplay policy blocked playback until a user interaction occurs
      setPlayingState(false);
    }
  };

  const pauseMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    setPlayingState(false);
    if (audio.paused) {
      cancelFade();
      audio.volume = 0;
      return;
    }

    fadeTo(0, FADE_OUT_MS, () => {
      if (!playingRef.current) {
        audio.pause();
      }
    });
  };

  // Track when the user scrolls past the Hero section (#home)
  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isPast = !entry.isIntersecting;
        pastHeroRef.current = isPast;
        setPastHero(isPast);

        if (isPast && !userMutedRef.current) {
          startMusic();
        } else {
          pauseMusic();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Unlock playback on first user gesture once scrolled past hero
  useEffect(() => {
    const unlock = (event) => {
      if (event?.target?.closest?.('[data-ambient-toggle]')) return;
      if (pastHeroRef.current && !userMutedRef.current && !playingRef.current) {
        startMusic();
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchend', unlock, { passive: true });
    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchend', unlock);
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Clean up timers and pause audio on unmount
  useEffect(() => {
    return () => {
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleToggle = () => {
    if (playingRef.current) {
      userMutedRef.current = true;
      pauseMusic();
    } else {
      userMutedRef.current = false;
      startMusic();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AMBIENT_SRC} loop preload="metadata" playsInline />
      <AnimatePresence>
        {pastHero && (
          <motion.button
            key="ambient-music-pill"
            data-ambient-toggle="true"
            type="button"
            onClick={handleToggle}
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.92 }}
            transition={{ duration: 0.28 }}
            aria-label={playing ? 'Mute background music' : 'Play soft background music'}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#1e1b4b]/90 px-4 py-2.5 text-white shadow-[0_12px_32px_rgba(9,6,26,0.35)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#22d3ee]"
          >
            {playing ? (
              <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                <span className="w-[2.5px] h-2 bg-[#22d3ee] rounded-full animate-pulse" />
                <span
                  className="w-[2.5px] h-3.5 bg-[#c4b5fd] rounded-full animate-pulse"
                  style={{ animationDelay: '0.18s' }}
                />
                <span
                  className="w-[2.5px] h-2.5 bg-[#22d3ee] rounded-full animate-pulse"
                  style={{ animationDelay: '0.35s' }}
                />
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-slate-300" />
            )}
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
              {playing ? 'Ambient On' : 'Play Music'}
            </span>
            {playing && <Volume2 className="h-3.5 w-3.5 text-[#22d3ee]" />}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
