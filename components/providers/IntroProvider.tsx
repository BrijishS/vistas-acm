"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import AtmosphericIntro from "@/components/intro/AtmosphericIntro";

const SKIP_KEY = "vistas_acm_intro_seen";

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SKIP_KEY)) return;
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "SecurityError")) {
        throw error;
      }
    }

    const frame = window.requestAnimationFrame(() => setShowIntro(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!showIntro) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  return (
    <>
      <div aria-hidden={showIntro} inert={showIntro}>
        {children}
      </div>
      <AnimatePresence>
        {showIntro && (
          <AtmosphericIntro onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
