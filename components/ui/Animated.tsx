"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  motionDurations,
  motionEase,
  motionStagger,
} from "@/components/ui/motionTokens";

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

export function StaggerGroup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-48px 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: prefersReducedMotion ? 0 : motionStagger.delay,
            staggerChildren: prefersReducedMotion ? 0 : motionStagger.children,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 8 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0 : motionDurations.reveal,
            ease: motionEase,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CreativeReveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const prefersReducedMotion = useReducedMotion() === true;
  const offset =
    direction === "left"
      ? { x: -18, y: 0 }
      : direction === "right"
        ? { x: 18, y: 0 }
        : { x: 0, y: 14 };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-72px 0px" }}
      transition={getTransition(
        motionDurations.reveal,
        delay,
        prefersReducedMotion,
        motionEase,
      )}
      className={className}
    >
      {children}
    </motion.div>
  );
}
