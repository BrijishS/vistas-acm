"use client";

import { useSyncExternalStore } from "react";
import AnnouncementFeed from "@/components/news/AnnouncementFeed";
import { CreativeReveal } from "@/components/ui/Animated";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function isAtPageTop() {
  return window.scrollY <= 0;
}

function getServerScrollPosition() {
  return true;
}

export default function NewsroomPage() {
  const isAtTop = useSyncExternalStore(
    subscribeToScroll,
    isAtPageTop,
    getServerScrollPosition,
  );

  return (
    <main className="min-h-screen bg-[#080B12] pb-24 pt-36 text-[#F8F7FF] sm:pt-40">
      <div className="mx-auto max-w-6xl px-6">
        <CreativeReveal variant="editorial">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.4em] text-[#78C8FF]">
            VISTAS ACM / Newsroom
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.95] tracking-tight">
            <span
              aria-hidden="true"
              className={`newsroom-decorative-heading ${
                isAtTop ? "" : "newsroom-decorative-heading--hidden"
              }`}
            >
              Chapter <span className="text-[#78C8FF]">updates.</span>
            </span>
            <span className="sr-only">Chapter updates.</span>
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-[#D5DEEA] sm:text-lg">
            Verified announcements, technical writing, event reports and
            community achievements from VISTAS ACM.
          </p>
        </CreativeReveal>
        <CreativeReveal variant="archive" delay={0.08} className="mt-12">
          <AnnouncementFeed />
        </CreativeReveal>
      </div>
    </main>
  );
}
