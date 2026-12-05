"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

const SKIP_KEY = "vistas_acm_intro_seen";

export default function AtmosphericIntro({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const orbitRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLParagraphElement>(null);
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

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        window.sessionStorage.setItem(SKIP_KEY, "1");
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "SecurityError")) {
          throw error;
        }
      }
      completeRef.current();
    };

    finishRef.current = finish;

    try {
      if (window.sessionStorage.getItem(SKIP_KEY)) {
        finish();
        return () => {
          finishRef.current = null;
        };
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "SecurityError")) {
        throw error;
      }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fallbackTimer = window.setTimeout(finish, 600);
    } else if (orbitRef.current && logoRef.current && identityRef.current) {
      timeline = gsap.timeline({ onComplete: finish });
      timeline.fromTo(
        orbitRef.current,
        { autoAlpha: 0, scale: 0.78, rotation: -14 },
        {
          autoAlpha: 1,
          scale: 1,
          rotation: 0,
          duration: 0.9,
          ease: "power3.out",
        },
      );
      timeline.fromTo(
        logoRef.current,
        { autoAlpha: 0, y: 18, scale: 0.88, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.72,
          ease: "power3.out",
        },
        "-=0.45",
      );
      timeline.fromTo(
        identityRef.current,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" },
        "-=0.12",
      );
      timeline.to({}, { duration: 0.3 });
    } else {
      finish();
    }

    return () => {
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      timeline?.kill();
      finishRef.current = null;
    };
  }, []);

  return (
    <motion.div
      id="atmospheric-intro"
      initial={false}
      exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.015 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" }}
      className="intro-screen fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      aria-label="VISTAS ACM Student Chapter introduction"
      role="dialog"
      aria-modal="true"
      onKeyDown={(event) => {
        if (event.key === "Escape") finishRef.current?.();
      }}
    >
      <div className="intro-ambient" aria-hidden="true" />
      <div className="intro-orbit intro-orbit-outer" aria-hidden="true" />
      <div ref={orbitRef} className="intro-orbit intro-orbit-inner" aria-hidden="true" />
      <div className="intro-particles" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div ref={logoRef} className="intro-logo-card">
          <Image
            src="/images/vistas-acm-blue-logo.jpg"
            alt="VISTAS ACM Student Chapter"
            width={500}
            height={500}
            sizes="(min-width: 768px) 224px, (min-width: 640px) 192px, 160px"
            priority
            className="h-auto w-40 mix-blend-screen sm:w-48 md:w-56"
          />
        </div>
        <p
          ref={identityRef}
          className="mt-7 font-mono text-[10px] uppercase tracking-[0.32em] text-[#A7DFFF] sm:text-xs"
        >
          BREAK THE ORDINARY.
        </p>
      </div>

      <button
        type="button"
        autoFocus
        onClick={() => finishRef.current?.()}
        className="absolute bottom-7 right-6 z-20 rounded-full border border-blue-200/20 bg-blue-950/30 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-100/80 transition-colors hover:border-cyan-200/50 hover:text-white sm:bottom-9 sm:right-9"
      >
        Skip intro <span aria-hidden>→</span>
      </button>
    </motion.div>
  );
}
