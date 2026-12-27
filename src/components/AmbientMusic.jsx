import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';

const AMBIENT_SRC = '/assets/ambient-music.mp3';
const DEFAULT_VOLUME = 0.14; // Soft, light background ambience (14%)
const MAX_VOLUME = 0.4; // Keep ambience gentle even when raised
const FADE_IN_MS = 1400;
const FADE_OUT_MS = 650;

export default function AmbientMusic() {
  const [pastHero, setPastHero] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [showSlider, setShowSlider] = useState(false);

  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const pastHeroRef = useRef(false);
  const playingRef = useRef(false);
  const targetVolRef = useRef(DEFAULT_VOLUME);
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
      fadeTo(targetVolRef.current, FADE_IN_MS);
    } catch {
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
          setShowSlider(false);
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
      if (targetVolRef.current <= 0.01) {
        targetVolRef.current = DEFAULT_VOLUME;
        setVolume(DEFAULT_VOLUME);
      }
      startMusic();
    }
  };

  const handleVolumeChange = (e) => {
    const nextVol = parseFloat(e.target.value);
    targetVolRef.current = nextVol;
    setVolume(nextVol);
    cancelFade();

    const audio = audioRef.current;
    if (!audio) return;

    if (nextVol <= 0.001) {
      userMutedRef.current = true;
      audio.volume = 0;
      audio.pause();
      setPlayingState(false);
    } else {
      userMutedRef.current = false;
      audio.volume = nextVol;
      if (audio.paused && pastHeroRef.current) {
        audio.play().then(() => setPlayingState(true)).catch(() => setPlayingState(false));
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AMBIENT_SRC} loop preload="metadata" playsInline />
      <AnimatePresence>
        {pastHero && (
          <motion.div
            key="ambient-music-dock"
            data-ambient-toggle="true"
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.92 }}
            transition={{ duration: 0.28 }}
            onMouseEnter={() => setShowSlider(true)}
            onMouseLeave={() => setShowSlider(false)}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-white/25 bg-[#1e1b4b]/92 p-1.5 text-white shadow-[0_12px_32px_rgba(9,6,26,0.35)] backdrop-blur-md"
          >
            <AnimatePresence initial={false}>
              {showSlider && (
                <motion.div
                  key="ambient-slider"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 overflow-hidden pl-3 pr-1"
                >
                  <input
                    type="range"
                    min="0"
                    max={MAX_VOLUME}
                    step="0.01"
                    value={playing ? volume : 0}
                    onChange={handleVolumeChange}
                    aria-label="Ambient music volume"
                    className="h-1.5 w-20 cursor-pointer appearance-none rounded-full bg-white/25 accent-[#22d3ee]"
                  />
                  <span className="w-8 font-mono text-[10px] font-bold text-[#c4b5fd]">
                    {playing ? Math.round((volume / MAX_VOLUME) * 100) : 0}%
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setShowSlider((prev) => !prev)}
              aria-label="Adjust background music volume"
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-[#22d3ee]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleToggle}
              aria-label={playing ? 'Mute background music' : 'Play soft background music'}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 transition-all hover:bg-white/20"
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
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
