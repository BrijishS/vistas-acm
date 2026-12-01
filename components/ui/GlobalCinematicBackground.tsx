"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const videoPath = "/videos/hero-ambient-loop.mp4";
const posterPath = "/videos/hero-poster.svg";

export default function GlobalCinematicBackground() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);
  const firstPathSegment = pathname?.split("/")[1] || "home";
  const page =
    firstPathSegment === "crew"
      ? "team"
      : firstPathSegment.startsWith("join") || firstPathSegment === "membership"
        ? "join"
        : firstPathSegment;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopViewport = window.matchMedia("(min-width: 900px)");

    const updatePlayback = () => {
      if (motionPreference.matches || !desktopViewport.matches) {
        video.pause();
        video.removeAttribute("src");
        video.load();
        setIsReady(false);
        return;
      }

      if (video.getAttribute("src") !== videoPath) {
        video.src = videoPath;
        video.load();
      }

      void video.play().catch(() => setIsReady(false));
    };

    updatePlayback();
    motionPreference.addEventListener("change", updatePlayback);
    desktopViewport.addEventListener("change", updatePlayback);

    return () => {
      motionPreference.removeEventListener("change", updatePlayback);
      desktopViewport.removeEventListener("change", updatePlayback);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  return (
    <div className="global-cinematic-bg" data-page={page} aria-hidden="true">
      <video
        ref={videoRef}
        className={`global-cinematic-video${isReady ? " is-ready" : ""}`}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster={posterPath}
        tabIndex={-1}
        onCanPlay={() => setIsReady(true)}
        onError={() => setIsReady(false)}
      />
      <div className="global-cinematic-aurora" />
      <div className="global-cinematic-overlay" />
      <div className="global-cinematic-particles" />
    </div>
  );
}
