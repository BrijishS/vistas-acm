"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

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
  const completeRef = useRef(onComplete);
  const finishRef = useRef<(() => void) | null>(null);
  const [campusVideoReady, setCampusVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let finished = false;
    const campusVideo = campusVideoRef.current;
    const reducedMotion =
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canPlayCampusVideo =
      Boolean(campusVideoSrc && campusVideo) &&
      !reducedMotion &&
      window.matchMedia("(min-width: 768px)").matches;
    const duration = reducedMotion
      ? 520
      : canPlayCampusVideo
        ? 3000
        : campusPosterSrc || campusVideoSrc
          ? 1600
          : 1200;

    const finish = () => {
      if (finished) return;
      finished = true;
      campusVideo?.pause();
      window.clearTimeout(finishTimer);
      completeRef.current();
    };

    finishRef.current = finish;

    if (campusVideo && campusVideoSrc) {
      campusVideo.src = campusVideoSrc;
      campusVideo.load();
    }

    const handlePlayFailure = (error: unknown) => {
      if (
        error instanceof DOMException &&
        (error.name === "NotAllowedError" || error.name === "AbortError")
      ) {
        return;
      }
      console.error("Campus video playback failed.", error);
    };

    if (canPlayCampusVideo && campusVideo) {
      void campusVideo.play().catch(handlePlayFailure);
    }

    const finishTimer = window.setTimeout(finish, duration);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        campusVideo?.pause();
        return;
      }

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
      window.clearTimeout(finishTimer);
      campusVideo?.pause();
      campusVideo?.removeAttribute("src");
      campusVideo?.load();
      finishRef.current = null;
    };
  }, [campusPosterSrc, campusVideoSrc, prefersReducedMotion]);

  return (
    <div
      id="atmospheric-intro"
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
        ) : !campusVideoSrc ? (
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
        ) : null}
      </div>
      {campusVideoSrc && (
        <video
          ref={campusVideoRef}
          className={`intro-campus-video${campusVideoReady ? " intro-campus-video--ready" : ""}`}
          poster={campusPosterSrc}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setCampusVideoReady(true)}
          onError={(event) => {
            setCampusVideoReady(false);
            console.error(
              "Campus video failed to load; the available fallback remains visible.",
              event.currentTarget.error,
            );
          }}
        />
      )}
      <div className="intro-campus-overlay" aria-hidden="true" />
      <div className="intro-campus-caption" aria-hidden="true">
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

      <div className="intro-brand-lockup" aria-hidden="true">
        <div className="intro-logo-wrap">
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
          <h1 className="intro-title">
            VISTAS <span>ACM</span>
          </h1>
          <p className="intro-subtitle">STUDENT CHAPTER</p>
          <p className="intro-tagline">IDEAS INTO IMPACT</p>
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
    </div>
  );
}
