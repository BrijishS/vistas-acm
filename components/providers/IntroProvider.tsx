"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import AtmosphericIntro, {
  INTRO_SEEN_SESSION_KEY,
} from "@/components/intro/AtmosphericIntro";

const IntroCompleteContext = createContext(true);

export function useIntroComplete() {
  return useContext(IntroCompleteContext);
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = Boolean(
        window.sessionStorage.getItem(INTRO_SEEN_SESSION_KEY),
      );
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "SecurityError")) {
        throw error;
      }
    }

    const frame = window.requestAnimationFrame(() => {
      if (alreadySeen) {
        setIntroComplete(true);
      } else {
        setShowIntro(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const completeIntro = useCallback(() => {
    setShowIntro(false);
    setIntroComplete(true);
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
    <IntroCompleteContext.Provider value={introComplete}>
      <div
        className={introComplete ? "" : "site-content--intro-pending"}
        aria-hidden={!introComplete}
        inert={!introComplete}
      >
        {children}
      </div>
      <AnimatePresence>
        {showIntro && <AtmosphericIntro onComplete={completeIntro} />}
      </AnimatePresence>
    </IntroCompleteContext.Provider>
  );
}
