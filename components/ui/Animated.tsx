"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type MotionProfile = {
  initial: { opacity: number; x?: number; y?: number; scale?: number };
  duration: number;
  ease: "easeOut" | "circOut";
};

const pageMotionProfiles: Record<string, MotionProfile> = {
  home: {
    initial: { opacity: 0, y: 16 },
    duration: 0.48,
    ease: "easeOut",
  },
  about: {
    initial: { opacity: 0, y: 26, scale: 0.99 },
    duration: 0.68,
    ease: "easeOut",
  },
  team: {
    initial: { opacity: 0, y: 14 },
    duration: 0.46,
    ease: "easeOut",
  },
  events: {
    initial: { opacity: 0, y: 18, scale: 0.985 },
    duration: 0.5,
    ease: "circOut",
  },
  projects: {
    initial: { opacity: 0, y: 10, scale: 0.97 },
    duration: 0.54,
    ease: "easeOut",
  },
  gallery: {
    initial: { opacity: 0, y: 5, scale: 1.025 },
    duration: 0.48,
    ease: "easeOut",
  },
  contact: {
    initial: { opacity: 0, x: 18 },
    duration: 0.5,
    ease: "easeOut",
  },
  news: {
    initial: { opacity: 0, y: 15 },
    duration: 0.56,
    ease: "easeOut",
  },
  domains: {
    initial: { opacity: 0, x: -14, y: 6 },
    duration: 0.5,
    ease: "easeOut",
  },
  courses: {
    initial: { opacity: 0, y: 24 },
    duration: 0.56,
    ease: "easeOut",
  },
  reports: {
    initial: { opacity: 0, y: 10, scale: 0.99 },
    duration: 0.5,
    ease: "easeOut",
  },
  admin: {
    initial: { opacity: 0, y: 8, scale: 0.992 },
    duration: 0.42,
    ease: "easeOut",
  },
  default: {
    initial: { opacity: 0, y: 20 },
    duration: 0.52,
    ease: "easeOut",
  },
};

function usePageMotionProfile() {
  const pathname = usePathname() ?? "/";
  const page = pathname === "/" ? "home" : pathname.split("/")[1] || "home";
  const profile = pageMotionProfiles[page] ?? pageMotionProfiles.default;

  return {
    profile,
    prefersReducedMotion: useReducedMotion() === true,
  };
}

function getTransition(
  duration: number,
  delay: number,
  prefersReducedMotion: boolean,
  ease: MotionProfile["ease"],
) {
  return {
    duration: prefersReducedMotion ? 0 : duration,
    delay: prefersReducedMotion ? 0 : Math.min(Math.max(delay, 0), 0.28),
    ease,
  };
}

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function FadeUp({
  children,
  delay = 0,
  duration,
  className = "",
}: FadeUpProps) {
  const { profile, prefersReducedMotion } = usePageMotionProfile();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : profile.initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-64px 0px" }}
      transition={getTransition(
        duration ?? profile.duration,
        delay,
        prefersReducedMotion,
        profile.ease,
      )}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { profile, prefersReducedMotion } = usePageMotionProfile();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { ...profile.initial, opacity: 0 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-64px 0px" }}
      transition={getTransition(
        profile.duration,
        delay,
        prefersReducedMotion,
        profile.ease,
      )}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideInLeft({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { profile, prefersReducedMotion } = usePageMotionProfile();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : {
              ...profile.initial,
              opacity: 0,
              x: profile.initial.x ?? -30,
            }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-64px 0px" }}
      transition={getTransition(
        profile.duration,
        delay,
        prefersReducedMotion,
        profile.ease,
      )}
      className={className}
    >
      {children}
    </motion.div>
  );
}
