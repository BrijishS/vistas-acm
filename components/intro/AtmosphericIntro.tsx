"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

export default function AtmosphericIntro({
  onComplete,
  campusVideoSrc,
  campusPosterSrc,
}: {
  onComplete: () => void;
  campusVideoSrc?: string;
  campusPosterSrc?: string;
}) {
  const campusVideoRef = useRef<HTMLVideoElement>(null);
  const campusCaptionRef = useRef<HTMLDivElement>(null);
  const mediaOverlayRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const transitionLineRef = useRef<HTMLDivElement>(null);
  const universitySceneRef = useRef<HTMLDivElement>(null);
  const chapterSceneRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const completeRef = useRef(onComplete);
  const finishRef = useRef<(() => void) | null>(null);
  const [campusVideoPlaying, setCampusVideoPlaying] = useState(false);
  const [campusVideoReady, setCampusVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let finished = false;
    let timeline: gsap.core.Timeline | undefined;
    let fallbackTimer: number | undefined;
    const campusVideo = campusVideoRef.current;
    const reducedMotion =
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canPlayCampusVideo =
      Boolean(campusVideoSrc && campusVideo) &&
      !reducedMotion &&
      window.matchMedia("(min-width: 768px)").matches;
    const campusDuration = canPlayCampusVideo
      ? 3
      : campusPosterSrc || campusVideoSrc
        ? 1.6
        : 1.2;
    const universityStart = campusDuration;
    const chapterStart = universityStart + 2;
    const exitStart = chapterStart + 2;

    const finish = () => {
      if (finished) return;
      finished = true;
      timeline?.kill();
      campusVideo?.pause();
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      completeRef.current();
    };

    finishRef.current = finish;

    const campusCaption = campusCaptionRef.current;
    const mediaOverlay = mediaOverlayRef.current;
    const ambient = ambientRef.current;
    const sweep = sweepRef.current;
    const transitionLine = transitionLineRef.current;
    const universityScene = universitySceneRef.current;
    const chapterScene = chapterSceneRef.current;
    const logo = logoRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const tagline = taglineRef.current;

    if (
      !campusCaption ||
      !mediaOverlay ||
      !ambient ||
      !sweep ||
      !transitionLine ||
      !universityScene ||
      !chapterScene ||
      !logo ||
      !title ||
      !subtitle ||
      !tagline
    ) {
      finish();
      return () => {
        finishRef.current = null;
      };
    }

    if (campusVideo && campusVideoSrc) {
      campusVideo.src = campusVideoSrc;
      campusVideo.load();
    }

    const handlePlayFailure = (error: unknown) => {
      setCampusVideoPlaying(false);
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        return;
      }
      console.error(
        "Campus video playback failed; the available fallback remains visible.",
        error,
      );
    };

    if (reducedMotion) {
      gsap.set(
        [campusCaption, universityScene, sweep, transitionLine],
        { autoAlpha: 0 },
      );
      gsap.set(mediaOverlay, { autoAlpha: 0.48 });
      gsap.set(ambient, { autoAlpha: 0.25, scale: 1 });
      gsap.set(chapterScene, { autoAlpha: 1, y: 0, scale: 1 });
      gsap.set([logo, title, subtitle, tagline], {
        autoAlpha: 1,
        y: 0,
        scale: 1,
      });
      fallbackTimer = window.setTimeout(finish, 520);
    } else {
      timeline = gsap.timeline({ onComplete: finish });
      timeline.fromTo(
        ambient,
        { autoAlpha: 0.16, scale: 0.985 },
        { autoAlpha: 0.8, scale: 1, duration: 0.62, ease: "power3.out" },
        0,
      );
      timeline.fromTo(
        mediaOverlay,
        { autoAlpha: 0.3 },
        { autoAlpha: 0.58, duration: 0.8, ease: "power2.out" },
        0,
      );
      timeline.fromTo(
        campusCaption,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" },
        0.16,
      );
      timeline.to(
        campusCaption,
        { autoAlpha: 0, y: -4, duration: 0.24, ease: "power1.out" },
        Math.max(0.35, campusDuration - 0.24),
      );
      timeline.fromTo(
        sweep,
        { autoAlpha: 0, xPercent: -170 },
        {
          autoAlpha: 0.9,
          xPercent: 420,
          duration: 0.92,
          ease: "power2.inOut",
        },
        Math.max(0.1, universityStart - 0.22),
      );
      timeline.fromTo(
        universityScene,
        { autoAlpha: 0, y: 12, clipPath: "inset(0 0 100% 0)" },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0 0 0 0)",
          duration: 0.58,
          ease: "power3.out",
        },
        universityStart,
      );
      timeline.to(
        universityScene,
        { autoAlpha: 0, y: -6, duration: 0.34, ease: "power2.in" },
        chapterStart - 0.18,
      );
      timeline.fromTo(
        chapterScene,
        { autoAlpha: 0, y: 10, scale: 0.99 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.46,
          ease: "power3.out",
        },
        chapterStart,
      );
      timeline.fromTo(
        logo,
        { autoAlpha: 0, y: 10, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.54,
          ease: "power3.out",
        },
        chapterStart + 0.08,
      );
      timeline.fromTo(
        title,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
        chapterStart + 0.3,
      );
      timeline.fromTo(
        subtitle,
        { autoAlpha: 0, y: 7 },
        { autoAlpha: 1, y: 0, duration: 0.34, ease: "power2.out" },
        chapterStart + 0.5,
      );
      timeline.fromTo(
        tagline,
        { autoAlpha: 0, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
        chapterStart + 0.68,
      );
      timeline.fromTo(
        transitionLine,
        { autoAlpha: 0, scaleX: 0 },
        {
          autoAlpha: 1,
          scaleX: 1,
          duration: 0.46,
          ease: "power2.inOut",
        },
        exitStart,
      );
      timeline.to(
        [chapterScene, ambient, mediaOverlay],
        { autoAlpha: 0, duration: 0.34, ease: "power2.out" },
        exitStart + 0.32,
      );

      if (canPlayCampusVideo && campusVideo && campusVideoSrc) {
        void campusVideo.play().catch(handlePlayFailure);
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        timeline?.pause();
        campusVideo?.pause();
        setCampusVideoPlaying(false);
        return;
      }

      timeline?.resume();
      if (
        canPlayCampusVideo &&
        campusVideo &&
        !campusVideo.ended &&
        !finished
      ) {
        void campusVideo.play().catch(handlePlayFailure);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      timeline?.kill();
      campusVideo?.pause();
      campusVideo?.removeAttribute("src");
      campusVideo?.load();
      finishRef.current = null;
    };
  }, [campusPosterSrc, campusVideoSrc, prefersReducedMotion]);

  return (
    <motion.div
      id="atmospheric-intro"
      initial={false}
      exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.005 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.34,
        ease: "easeOut",
      }}
      className="intro-screen fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      aria-label="VISTAS ACM cinematic introduction"
      role="dialog"
      aria-modal="true"
      onKeyDown={(event) => {
        if (event.key === "Escape") finishRef.current?.();
      }}
    >
      <div className="intro-campus-backdrop" aria-hidden="true">
        {campusPosterSrc ? (
          <Image
            src={campusPosterSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="intro-campus-poster"
          />
        ) : (
          <div className="intro-campus-placeholder">
            <div className="intro-placeholder-frame">
              <svg
                aria-hidden="true"
                viewBox="0 0 48 36"
                fill="none"
                className="h-9 w-12"
              >
                <rect
                  x="1"
                  y="1"
                  width="46"
                  height="34"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="3 3"
                />
                <path
                  d="M17 22.5 22 17l4 4 3-3 5 6.5H14l3-2Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="12" r="2" fill="currentColor" />
              </svg>
            </div>
            <span className="intro-placeholder-title">VISTAS PALLAVARAM</span>
            <span className="intro-placeholder-copy">
              Authentic campus footage placeholder
            </span>
          </div>
        )}
      </div>
      {campusVideoSrc && (
        <video
          ref={campusVideoRef}
          className={`intro-campus-video${campusVideoReady ? " intro-campus-video--ready" : ""}${campusVideoPlaying ? " intro-campus-video--playing" : ""}`}
          poster={campusPosterSrc}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setCampusVideoReady(true)}
          onPlaying={() => setCampusVideoPlaying(true)}
          onPause={() => setCampusVideoPlaying(false)}
          onEnded={() => setCampusVideoPlaying(false)}
          onError={(event) => {
            setCampusVideoPlaying(false);
            setCampusVideoReady(false);
            console.error(
              "Campus video failed to load; the available fallback remains visible.",
              event.currentTarget.error,
            );
          }}
        />
      )}
      <div
        ref={mediaOverlayRef}
        className="intro-campus-overlay"
        aria-hidden="true"
      />
      <div ref={ambientRef} className="intro-ambient" aria-hidden="true" />
      <div ref={sweepRef} className="intro-light-sweep" aria-hidden="true" />
      <div
        ref={transitionLineRef}
        className="intro-transition-line"
        aria-hidden="true"
      />

      <div
        ref={campusCaptionRef}
        className="intro-campus-caption"
        aria-hidden="true"
      >
        {campusPosterSrc || campusVideoSrc ? (
          <>
            <span>VISTAS PALLAVARAM</span>
            <span className="intro-campus-caption-divider" />
            <span>CHENNAI</span>
          </>
        ) : (
          <span>Authentic campus footage awaiting approval</span>
        )}
      </div>

      <div
        ref={universitySceneRef}
        className="intro-identity-scene intro-university-scene"
        aria-hidden="true"
      >
        <p className="intro-institution-name">
          VELS INSTITUTE OF SCIENCE, TECHNOLOGY AND ADVANCED STUDIES
        </p>
        <h1 className="intro-university-title">VISTAS</h1>
        <p className="intro-university-location">PALLAVARAM · CHENNAI</p>
      </div>

      <div
        ref={chapterSceneRef}
        className="intro-brand-lockup intro-chapter-scene"
        aria-hidden="true"
      >
        <div ref={logoRef} className="intro-logo-wrap">
          <Image
            src="/images/vistas-acm-blue-logo-transparent.png"
            alt=""
            width={442}
            height={374}
            sizes="(min-width: 768px) 176px, 136px"
            priority
            className="intro-logo h-auto w-32 object-contain sm:w-36 md:w-44"
          />
        </div>
        <div className="intro-copy">
          <h2 ref={titleRef} className="intro-title">
            VISTAS <span>ACM</span>
          </h2>
          <p ref={subtitleRef} className="intro-subtitle">
            STUDENT CHAPTER
          </p>
          <p ref={taglineRef} className="intro-tagline">
            IDEAS INTO IMPACT
          </p>
        </div>
      </div>

      <button
        type="button"
        autoFocus
        onClick={() => finishRef.current?.()}
        className="intro-skip absolute bottom-6 right-5 z-20 px-2 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-300/80 transition-colors hover:text-white sm:bottom-8 sm:right-8"
      >
        Skip intro <span aria-hidden className="ml-1 text-sky-300">→</span>
      </button>
    </motion.div>
  );
}
