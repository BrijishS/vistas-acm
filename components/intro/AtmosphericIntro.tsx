"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

const SKIP_KEY = "vistas_acm_intro_seen";

export default function AtmosphericIntro({ onComplete }: { onComplete: () => void }) {
  const revealRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef(onComplete);
  const finishRef = useRef<(() => void) | null>(null);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let finished = false;
    let skipTimer: number | undefined;
    let timeline: gsap.core.Timeline | undefined;

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        window.sessionStorage.setItem(SKIP_KEY, "1");
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "SecurityError")) throw error;
      }
      completeRef.current();
    };

    finishRef.current = finish;

    try {
      if (window.sessionStorage.getItem(SKIP_KEY)) {
        finish();
        return;
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "SecurityError")) throw error;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    skipTimer = window.setTimeout(() => setShowSkip(true), 900);
    if (revealRef.current) {
      timeline = gsap.timeline({ onComplete: finish });
      timeline.fromTo(
        revealRef.current,
        { opacity: 0, y: 18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out" },
      );
      timeline.to({}, { duration: 3.2 });
    } else {
      finish();
    }

    return () => {
      if (skipTimer !== undefined) window.clearTimeout(skipTimer);
      timeline?.kill();
      finishRef.current = null;
    };
  }, []);

  return (
    <motion.div
      id="atmospheric-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#070610]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 18% 22%, rgba(139,53,255,0.3), transparent 58%), radial-gradient(ellipse at 82% 72%, rgba(230,0,255,0.16), transparent 62%)",
        }}
        aria-hidden="true"
      />

      <div
        ref={revealRef}
        className="relative z-10 flex flex-col items-center px-6 text-center opacity-0"
      >
        <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(155,92,255,0.5)] font-mono text-[11px] font-medium tracking-tight text-[#C4A3FF] shadow-[0_0_18px_rgba(155,92,255,0.18)]">
          ACM
        </div>
        <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.42em] text-[#C5BFD0]">
          STUDENT CHAPTER
        </p>
        <h1 className="font-display text-[clamp(2rem,7vw,4.5rem)] font-black leading-[0.96] tracking-[-0.06em] text-white">
          VISTAS
          <span className="gradient-neon block">ACM</span>
        </h1>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.32em] text-[#C4A3FF]">
          Break the ordinary.
        </p>
      </div>

      {showSkip && (
        <button
          type="button"
          onClick={() => finishRef.current?.()}
          className="absolute bottom-7 right-6 z-20 rounded-full border border-[rgba(198,190,211,0.16)] px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#C5BFD0] transition-colors hover:border-[rgba(155,92,255,0.55)] hover:text-white sm:bottom-9 sm:right-9"
        >
          Skip intro <span aria-hidden>→</span>
        </button>
      )}
    </motion.div>
  );
}
