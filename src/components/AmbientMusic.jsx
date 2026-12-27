import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

// Soft, warm ambient chord progression (Hz): Fmaj7 -> Am7 -> Dm7 -> Cmaj7
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [220.0, 261.63, 329.63, 392.0],
  [146.83, 220.0, 261.63, 329.63],
  [130.81, 196.0, 246.94, 329.63],
];

const TARGET_GAIN = 0.045; // Whisper-soft background level

export default function AmbientMusic() {
  const [pastHero, setPastHero] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userMutedRef = useRef(false);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const chordTimerRef = useRef(null);
  const chordIdxRef = useRef(0);
  const oscsRef = useRef([]);
  const pastHeroRef = useRef(false);

  const stopChordNodes = () => {
    for (const { osc, gain } of oscsRef.current) {
      try {
        gain.gain.cancelScheduledValues(0);
        gain.gain.setTargetAtTime(0.0001, audioCtxRef.current?.currentTime || 0, 0.25);
        osc.stop((audioCtxRef.current?.currentTime || 0) + 1.0);
      } catch {
        // Ignore already-stopped nodes
      }
    }
    oscsRef.current = [];
  };

  const playNextChord = () => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const prev = oscsRef.current;
    oscsRef.current = [];

    // Fade out previous chord smoothly
    for (const { osc, gain } of prev) {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.9);
        osc.stop(now + 3.2);
      } catch {
        // Ignore
      }
    }

    const notes = CHORDS[chordIdxRef.current % CHORDS.length];
    chordIdxRef.current += 1;

    for (let i = 0; i < notes.length; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(notes[i], now);
      osc.detune.setValueAtTime(i % 2 === 0 ? -4 : 4, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.22 / notes.length, now + 1.6);
      gain.gain.setTargetAtTime(0.14 / notes.length, now + 3.8, 1.2);

      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      oscsRef.current.push({ osc, gain });
    }
  };

  const ensureEngine = () => {
    if (audioCtxRef.current) return audioCtxRef.current;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);

    // Connect oscillators through filter by exposing filter node as destination
    audioCtxRef.current = ctx;
    masterGainRef.current = filter;
    masterGainRef.current._outputGain = master;
    return ctx;
  };

  const fadeTo = (level, tc = 0.6) => {
    const ctx = audioCtxRef.current;
    const out = masterGainRef.current?._outputGain;
    if (!ctx || !out) return;
    const now = ctx.currentTime;
    out.gain.cancelScheduledValues(now);
    out.gain.setTargetAtTime(Math.max(0.0001, level), now, tc);
  };

  const startMusic = async () => {
    const ctx = ensureEngine();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    if (ctx.state !== 'running') return;

    if (!chordTimerRef.current) {
      playNextChord();
      chordTimerRef.current = setInterval(playNextChord, 5200);
    }
    fadeTo(TARGET_GAIN, 0.8);
    setPlaying(true);
  };

  const pauseMusic = () => {
    fadeTo(0.0001, 0.45);
    setPlaying(false);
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

  // Unlock AudioContext on first user interaction when scrolled past hero
  useEffect(() => {
    const unlock = () => {
      if (pastHeroRef.current && !userMutedRef.current && !playing) {
        startMusic();
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [playing]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (chordTimerRef.current) clearInterval(chordTimerRef.current);
      stopChordNodes();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleToggle = () => {
    if (playing) {
      userMutedRef.current = true;
      pauseMusic();
    } else {
      userMutedRef.current = false;
      startMusic();
    }
  };

  return (
    <AnimatePresence>
      {pastHero && (
        <motion.button
          key="ambient-music-pill"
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
  );
}
