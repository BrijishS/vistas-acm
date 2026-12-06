"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

type MotionProfile = {
  initial: { opacity: number; x?: number; y?: number; scale?: number };
  duration: number;
  ease: typeof motionEase;
};

const pageMotionProfile: MotionProfile = {
  initial: { opacity: 0, y: 16 },
  duration: motionDurations.reveal,
  ease: motionEase,
};

function usePageMotionProfile() {
  return {
    profile: pageMotionProfile,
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
