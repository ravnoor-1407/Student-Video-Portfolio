import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Volume2, VolumeX, Video, X } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const userMutedRef = useRef(false);
  const heroInViewRef = useRef(true);
  const needsGestureRef = useRef(false);
  const [hasVideo, setHasVideo] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showReelNote, setShowReelNote] = useState(false);

  const attemptUnmutedPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.volume = 1;
    vid.muted = false;
    const promise = vid.play();
    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          needsGestureRef.current = false;
          setMuted(false);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay before interaction — play muted cleanly & unmute on first interaction
          needsGestureRef.current = true;
          vid.muted = true;
          setMuted(true);
          vid.play().catch(() => {});
        });
    } else {
      setMuted(false);
    }
  };

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const activate = () => {
      if (vid.videoWidth > 0) {
        setHasVideo(true);
        if (heroInViewRef.current && !userMutedRef.current) {
          attemptUnmutedPlay();
        } else {
          vid.muted = true;
          setMuted(true);
          vid.play().catch(() => {});
        }
      }
    };
    const handleError = () => setHasVideo(false);

    if (vid.readyState >= 2) {
      activate();
    }

    vid.addEventListener('loadeddata', activate);
    vid.addEventListener('canplay', activate);
    vid.addEventListener('error', handleError);
    return () => {
      vid.removeEventListener('loadeddata', activate);
      vid.removeEventListener('canplay', activate);
      vid.removeEventListener('error', handleError);
    };
  }, []);

  // Auto-mute when scrolling past the hero, and restore audio when returning (unless manually muted)
  useEffect(() => {
    const section = sectionRef.current;
    const vid = videoRef.current;
    if (!section || !vid || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        heroInViewRef.current = visible;
        if (!visible) {
          vid.muted = true;
          setMuted(true);
        } else if (!userMutedRef.current && vid.videoWidth > 0) {
          attemptUnmutedPlay();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // If browser blocked unmuted autoplay on initial load, unmute seamlessly on the first interaction anywhere
  useEffect(() => {
    const handleFirstGesture = (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-audio-toggle]')) return;
      if (needsGestureRef.current && heroInViewRef.current && !userMutedRef.current) {
        attemptUnmutedPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchend', handleFirstGesture, { passive: true });
    window.addEventListener('click', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchend', handleFirstGesture);
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const handleAudioToggle = () => {
    if (!hasVideo) {
      setShowReelNote((prev) => !prev);
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    userMutedRef.current = nextMuted;
    needsGestureRef.current = false;
    vid.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      vid.volume = 1;
      vid.play().catch(() => {});
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#09061a] text-white"
    >
      {/* Seamless midnight-indigo base matching video edges when contained on desktop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(14,116,144,0.32),rgba(76,29,149,0.22)_38%,#06061a_76%)]"
        aria-hidden="true"
      />

      {/* Full-bleed closer-zoomed hero video with gentle, natural brightness lift */}
      <video
        ref={videoRef}
        src="/assets/hero-video.mp4"
        poster="/assets/ravnoor-portrait-editorial.jpg"
        autoPlay
        loop
        muted={muted}
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full object-cover object-[79%_top] md:object-[72%_20%] md:scale-[1.26] md:origin-[82%_40%] brightness-[1.08] contrast-[1.02] saturate-[1.02] transition-opacity duration-700 ${
          hasVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Cinematic purple/blue studio backdrop shown automatically when no MP4 is dropped in yet */}
      {!hasVideo && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(124,58,237,0.55),rgba(30,27,75,0.85)_42%,#09061a_78%)]" />
          <div className="animate-float-orb absolute -top-24 right-[10%] h-[460px] w-[460px] rounded-full bg-[#7c3aed]/35 blur-[110px]" />
          <div
            className="animate-float-orb absolute bottom-0 right-[26%] h-[360px] w-[360px] rounded-full bg-[#22d3ee]/20 blur-[100px]"
            style={{ animationDelay: '-4s' }}
          />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #c4b5fd 1px, transparent 1px), linear-gradient(to bottom, #c4b5fd 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          {/* Framed editorial studio portrait with subtle Ken Burns ambient motion */}
          <div className="pointer-events-none absolute right-[10%] bottom-0 top-[10%] hidden w-[40%] items-end justify-center lg:flex">
            <div className="relative h-[84%] w-full max-w-[460px] overflow-hidden rounded-t-[2.75rem] border border-white/15 bg-gradient-to-b from-[#4c1d95]/40 to-[#09061a] shadow-[0_25px_100px_rgba(124,58,237,0.45)]">
              <img
                src="/assets/ravnoor-kaur.jpeg"
                alt="Ravnoor Kaur portrait"
                className="animate-ken-burns h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09061a] via-[#09061a]/15 to-[#4c1d95]/20" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/15 rounded-t-[2.75rem]" />
              <div className="absolute bottom-6 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-[#09061a]/85 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#67e8f9]">
                    Intro Reel Slot Ready
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Ravnoor Kaur · B.Tech CSE (AI &amp; ML)
                  </p>
                </div>
                <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#22d3ee] shadow-[0_0_12px_#22d3ee]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Light readability scrim so video stays bright, vivid, and full-bleed */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09061a]/72 via-[#09061a]/22 to-transparent md:bg-gradient-to-r md:from-[#09061a]/42 md:via-[#09061a]/12 md:to-transparent"
        aria-hidden="true"
      />

      {/* Hero foreground copy */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-20 sm:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/90">
              Open to Internships · {profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-5xl font-bold leading-[1.06] tracking-tight drop-shadow-[0_4px_18px_rgba(9,6,26,0.45)] sm:text-6xl lg:text-7xl"
          >
            <span className="block text-white">{profile.headlineLine1}</span>
            <span className="mt-1 block italic font-semibold text-[#e9d5ff]">
              {profile.headlineLine2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(9,6,26,0.5)] sm:text-lg"
          >
            {profile.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#09061a] shadow-[0_12px_35px_rgba(139,92,246,0.35)] transition-transform hover:-translate-y-0.5 hover:bg-[#22d3ee]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/35 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Right floating translucent glass audio toggle matching reference site */}
      <div className="absolute right-4 top-[42%] z-20 flex -translate-y-1/2 flex-col items-end sm:right-6 md:top-[38%]">
        <button
          type="button"
          data-audio-toggle
          onClick={handleAudioToggle}
          className="group flex flex-col items-center gap-2 focus:outline-none"
          aria-label={hasVideo ? (muted ? 'Unmute hero video' : 'Mute hero video') : 'Hero video setup instructions'}
        >
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105 md:h-16 md:w-16 ${
              hasVideo && !muted
                ? 'border-white bg-white text-[#4c1d95] shadow-[0_12px_30px_rgba(124,58,237,0.45)]'
                : 'border-white/30 bg-black/25 text-white backdrop-blur-md hover:bg-white/20'
            }`}
          >
            {hasVideo ? (
              muted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )
            ) : (
              <Video className="h-5 w-5" />
            )}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 drop-shadow-[0_2px_8px_rgba(9,6,26,0.65)]">
            {hasVideo ? (muted ? 'Unmute Reel' : 'Mute Sound') : 'Add Video Reel'}
          </span>
        </button>

        <AnimatePresence>
          {showReelNote && !hasVideo && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              className="mt-3 w-72 rounded-2xl border border-white/15 bg-[#120d2a]/95 p-4 text-left text-xs text-white/85 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#22d3ee]">
                  Drop-In Video Slot
                </p>
                <button
                  type="button"
                  onClick={() => setShowReelNote(false)}
                  aria-label="Close reel info"
                  className="text-white/60 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 leading-relaxed">
                Place your recorded or AI-generated intro video at{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#c4b5fd]">
                  public/assets/hero-video.mp4
                </code>
                . It will automatically autoplay, loop, and enable the audio toggle.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom scroll arrow */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 inline-flex flex-col items-center text-white/70 hover:text-[#22d3ee] transition-colors"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
