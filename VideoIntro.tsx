'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import styles from './VideoIntro.module.css';

const CinematicLayer = dynamic(() => import('./CinematicLayer'), { ssr: false });

// Icons
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const VolumeOnIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
  </svg>
);

const VolumeOffIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
  </svg>
);

export default function VideoIntro() {
  const fgRef = useRef<HTMLVideoElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLDivElement>(null);
  const lastNameRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const nextSectionRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showSoundHint, setShowSoundHint] = useState(true);

  // GSAP entrance animation
  useEffect(() => {
    let gsap: any;
    const runAnim = async () => {
      const mod = await import('gsap');
      gsap = mod.default || mod.gsap || mod;

      const tl = gsap.timeline({ delay: 0.4 });

      tl.to(taglineRef.current, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      })
        .to(firstNameRef.current, {
          opacity: 1, y: 0, duration: 1.1, ease: 'expo.out',
        }, '-=0.6')
        .to(lastNameRef.current, {
          opacity: 1, y: 0, duration: 1.1, ease: 'expo.out',
        }, '-=0.85')
        .to(dividerRef.current, {
          opacity: 1, duration: 0.8, ease: 'power2.out',
        }, '-=0.5')
        .to(rolesRef.current, {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        }, '-=0.6');
    };

    runAnim();
  }, []);

  // Auto-hide sound hint after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowSoundHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleVideoLoaded = () => setVideoLoaded(true);

  const togglePlay = useCallback(() => {
    const vid = fgRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const vid = fgRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
    if (!vid.muted) setShowSoundHint(false);
  }, []);

  const scrollToNext = () => {
    nextSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        {/* Ambient background blur */}
        <video
          ref={bgRef}
          className={styles.bgVideo}
          src="/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />

        {/* Gradient overlays */}
        <div className={styles.gradientOverlay} />

        {/* Foreground video */}
        <video
          ref={fgRef}
          className={`${styles.fgVideo} ${videoLoaded ? styles.loaded : ''}`}
          src="/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          onCanPlayThrough={handleVideoLoaded}
        />

        {/* Three.js particle layer */}
        <CinematicLayer />

        {/* Content overlay */}
        <div className={styles.content}>
          <div ref={taglineRef} className={styles.tagline}>
            Video Editor &nbsp;·&nbsp; Content Creator &nbsp;·&nbsp; Salem, TN
          </div>

          <div className={styles.nameWrapper}>
            <div ref={firstNameRef} className={styles.firstName}>Mano</div>
            <div ref={lastNameRef} className={styles.lastName}>Rose</div>
          </div>

          <div ref={dividerRef} className={styles.divider} />

          <div ref={rolesRef} className={styles.roles}>
            <div className={styles.roleItem}>
              <span>3+ Years</span> crafting cinematic short-form content
            </div>
            <div className={styles.roleItem}>
              <span>20+</span> brands elevated across Salem &amp; Erode
            </div>
            <div className={styles.roleItem}>
              Founder · <span>Rose Fish Farm</span> — 100% organic growth
            </div>
          </div>
        </div>

        {/* Controls - Mute button only */}
        <div className={styles.controls}>
          <button className={styles.glassBtn} onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
            {isMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
          </button>
        </div>

        {/* Sound hint */}
        <div className={`${styles.soundHint} ${!showSoundHint ? styles.hidden : ''}`}>
          <span className={styles.soundPulse} />
          Tap for sound
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollIndicator} onClick={scrollToNext} role="button" aria-label="Scroll down">
          <span className={styles.scrollLabel}>Scroll</span>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* ── ABOUT SECTION ────────────────────────────────────────── */}
      <section ref={nextSectionRef} className={styles.nextSection} id="about">
        <div className={styles.aboutGrid}>
          <div>
            <div className={styles.aboutLabel}>About</div>
            <h2 className={styles.aboutHeading}>
              Cinematic<br />stories, real<br />results.
            </h2>
            <p className={styles.aboutText}>
              I blend visual storytelling with data-driven content strategy to help brands
              cut through the noise. From scripting to post-production, every frame is
              crafted with intention — warm, immersive, and built to stop the scroll.
              <br /><br />
              Currently pursuing BCA with a focus on computer vision and ML,
              bringing an AI-native workflow to every creative project.
            </p>
          </div>

          <div className={styles.statGrid}>
            <div className={styles.stat}>
              <div className={styles.statNum}>3+</div>
              <div className={styles.statDesc}>Years of experience</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>20+</div>
              <div className={styles.statDesc}>Brand clients served</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>40%</div>
              <div className={styles.statDesc}>Faster turnaround via AI</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>0₹</div>
              <div className={styles.statDesc}>Ad spend — organic only</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
