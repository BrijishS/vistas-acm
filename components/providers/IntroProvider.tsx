"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import AtmosphericIntro from "@/components/intro/AtmosphericIntro";

const IntroCompleteContext = createContext(true);
const IntroReplayContext = createContext<(() => void) | null>(null);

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
const introVideoSrc = hasCampusIntroMedia ? campusVideoSrc : undefined;

if (campusVideoSrc && !campusPosterSrc) {
  console.error(
    "The VISTAS campus intro video requires a matching local poster image; video playback is disabled.",
  );
}

export function useIntroComplete() {
  return useContext(IntroCompleteContext);
}

export function useReplayIntro() {
  const replayIntro = useContext(IntroReplayContext);
  if (!replayIntro) {
    throw new Error("useReplayIntro must be used within IntroProvider.");
  }
  return replayIntro;
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [showIntro, setShowIntro] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const navigateHomeAfterIntro = useRef(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setShowIntro(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const completeIntro = useCallback(() => {
    setShowIntro(false);
    setIntroComplete(true);
    if (navigateHomeAfterIntro.current) {
      navigateHomeAfterIntro.current = false;
      router.push("/");
    }
  }, [router]);

  const replayIntro = useCallback(() => {
    navigateHomeAfterIntro.current =
      pathname !== "/" ||
      window.location.search.length > 0 ||
      window.location.hash.length > 0;
    setIntroComplete(false);
    setShowIntro(true);
  }, [pathname]);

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
      <IntroReplayContext.Provider value={replayIntro}>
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
              campusVideoSrc={introVideoSrc}
              campusPosterSrc={campusPosterSrc}
            />
          )}
        </AnimatePresence>
      </IntroReplayContext.Provider>
    </IntroCompleteContext.Provider>
  );
}
