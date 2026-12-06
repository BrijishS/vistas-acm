"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import AtmosphericIntro, {
  INTRO_SEEN_SESSION_KEY,
} from "@/components/intro/AtmosphericIntro";

const IntroCompleteContext = createContext(true);

function getLocalIntroAsset(
  value: string | undefined,
  directory: "/videos/" | "/images/",
  extensions: readonly string[],
) {
  const assetPath = value?.trim();
  if (!assetPath) return undefined;

  const hasAllowedExtension = extensions.some((extension) =>
    assetPath.toLowerCase().endsWith(extension),
  );
  if (
    !assetPath.startsWith(directory) ||
    assetPath.includes("..") ||
    assetPath.includes("\\") ||
    assetPath.includes("?") ||
    assetPath.includes("#") ||
    !hasAllowedExtension
  ) {
    console.error(
      `Invalid local VISTAS intro asset path. Expected a ${extensions.join(" or ")} file under ${directory}`,
    );
    return undefined;
  }

  return assetPath;
}

const campusVideoSrc = getLocalIntroAsset(
  process.env.NEXT_PUBLIC_VISTAS_PALLAVARAM_INTRO_VIDEO,
  "/videos/",
  [".mp4", ".webm"],
);
const campusPosterSrc = getLocalIntroAsset(
  process.env.NEXT_PUBLIC_VISTAS_PALLAVARAM_INTRO_POSTER,
  "/images/",
  [".jpg", ".jpeg", ".png", ".webp"],
);
const hasCampusIntroMedia = Boolean(campusVideoSrc && campusPosterSrc);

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
        {showIntro && (
          <AtmosphericIntro
            onComplete={completeIntro}
            campusVideoSrc={hasCampusIntroMedia ? campusVideoSrc : undefined}
            campusPosterSrc={hasCampusIntroMedia ? campusPosterSrc : undefined}
          />
        )}
      </AnimatePresence>
    </IntroCompleteContext.Provider>
  );
}
