"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

export const INTRO_SEEN_SESSION_KEY = "vistas_acm_intro_seen";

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
  const ambientRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const transitionLineRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const completeRef = useRef(onComplete);
  const finishRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let finished = false;
    let timeline: gsap.core.Timeline | undefined;
    let fallbackTimer: number | undefined;
    const campusVideo = campusVideoRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const finish = () => {
      if (finished) return;
      finished = true;
      campusVideo?.pause();
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      try {
        window.sessionStorage.setItem(INTRO_SEEN_SESSION_KEY, "1");
      } catch (error) {
        if (error instanceof DOMException && error.name === "SecurityError") {
          // The intro still completes when browser storage is restricted.
        } else {
          console.error("Could not save the intro session state.", error);
        }
      }
      completeRef.current();
    };

    finishRef.current = finish;

    const shouldPlayCampusVideo =
      Boolean(campusVideoSrc) &&
      !reducedMotion &&
      window.matchMedia("(min-width: 768px)").matches;

    if (reducedMotion) {
      fallbackTimer = window.setTimeout(finish, 480);
    } else if (
      ambientRef.current &&
      sweepRef.current &&
      transitionLineRef.current &&
      logoRef.current &&
      titleRef.current &&
      subtitleRef.current &&
      taglineRef.current
    ) {
      fallbackTimer = window.setTimeout(
        finish,
        shouldPlayCampusVideo ? 8400 : 3400,
      );
      timeline = gsap.timeline({
        onComplete: shouldPlayCampusVideo ? undefined : finish,
      });
      timeline.fromTo(
        ambientRef.current,
        { autoAlpha: 0.35, scale: 0.97 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
        },
        0,
      );
      timeline.fromTo(
        sweepRef.current,
        { autoAlpha: 0, xPercent: -170 },
        {
          autoAlpha: 0.9,
          xPercent: 420,
          duration: 0.92,
          ease: "power2.inOut",
        },
        0.08,
      );
      timeline.fromTo(
        logoRef.current,
        { autoAlpha: 0, y: 12, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.76,
          ease: "power3.out",
        },
        0.34,
      );
      timeline.fromTo(
        titleRef.current,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.44, ease: "power2.out" },
        0.92,
      );
      timeline.fromTo(
        subtitleRef.current,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.38, ease: "power2.out" },
        1.12,
      );
      timeline.fromTo(
        taglineRef.current,
        { autoAlpha: 0, y: 7 },
        { autoAlpha: 1, y: 0, duration: 0.36, ease: "power2.out" },
        1.34,
      );
      timeline.fromTo(
        transitionLineRef.current,
        { autoAlpha: 0, scaleX: 0 },
        {
          autoAlpha: 1,
          scaleX: 1,
          duration: 0.48,
          ease: "power2.inOut",
        },
        1.86,
      );
      timeline.to(transitionLineRef.current, {
        autoAlpha: 0,
        duration: 0.18,
        ease: "power1.out",
      });
      if (shouldPlayCampusVideo && campusVideoSrc && campusVideo) {
        campusVideo.src = campusVideoSrc;
        campusVideo.load();
        void campusVideo.play().catch(() => finish());
      }
    } else {
      finish();
      return () => {
        finishRef.current = null;
      };
    }

    return () => {
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      timeline?.kill();
      campusVideo?.pause();
      campusVideo?.removeAttribute("src");
      finishRef.current = null;
    };
  }, [campusVideoSrc]);

  return (
    <motion.div
      id="atmospheric-intro"
      initial={false}
      exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.01 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease: "easeOut" }}
      className={`intro-screen fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden${campusVideoSrc ? " intro-screen--campus-video" : ""}`}
      aria-label="VISTAS ACM Student Chapter introduction"
      role="dialog"
      aria-modal="true"
      onKeyDown={(event) => {
        if (event.key === "Escape") finishRef.current?.();
      }}
    >
      {campusVideoSrc && (
        <video
          ref={campusVideoRef}
          className="intro-campus-video"
          poster={campusPosterSrc}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onEnded={() => finishRef.current?.()}
          onError={() => finishRef.current?.()}
        />
      )}
      <div ref={ambientRef} className="intro-ambient" aria-hidden="true" />
      <div ref={sweepRef} className="intro-light-sweep" aria-hidden="true" />
      <div
        ref={transitionLineRef}
        className="intro-transition-line"
        aria-hidden="true"
      />

      <div className="intro-brand-lockup">
        <div ref={logoRef} className="intro-logo-wrap">
          <Image
            src="/images/vistas-acm-blue-logo-transparent.png"
            alt="VISTAS ACM Student Chapter official logo"
            width={442}
            height={374}
            sizes="(min-width: 768px) 220px, (min-width: 640px) 192px, 176px"
            priority
            onError={() => finishRef.current?.()}
            className="intro-logo h-auto w-44 object-contain sm:w-48 md:w-[13.75rem]"
          />
        </div>
        <div className="intro-copy">
          <h1 ref={titleRef} className="intro-title">
            VISTAS <span>ACM</span>
          </h1>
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
