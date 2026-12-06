"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { TeamMember } from "@/data/team";
import TeamMemberPortrait from "@/components/team/TeamMemberPortrait";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

function getRoleFontSize(role: string, compact: boolean) {
  if (compact) {
    if (role.length > 24) return "clamp(0.9rem, 3.2vw, 1.65rem)";
    if (role.length > 16) return "clamp(1rem, 4vw, 2rem)";
    return "clamp(1.25rem, 4.8vw, 2.4rem)";
  }

  if (role.length > 24) return "clamp(2rem, 8vw, 8rem)";
  if (role.length > 16) return "clamp(2.5rem, 10vw, 10rem)";
  return "clamp(3rem, 12vw, 10rem)";
}

function getRoleLines(role: string) {
  const words = role.trim().toUpperCase().split(/\s+/);
  if (words.length < 2) return words;

  let splitIndex = 1;
  let smallestDifference = Number.POSITIVE_INFINITY;
  for (let index = 1; index < words.length; index += 1) {
    const firstLineLength = words.slice(0, index).join(" ").length;
    const secondLineLength = words.slice(index).join(" ").length;
    const difference = Math.abs(firstLineLength - secondLineLength);
    if (difference < smallestDifference) {
      splitIndex = index;
      smallestDifference = difference;
    }
  }

  return [
    words.slice(0, splitIndex).join(" "),
    words.slice(splitIndex).join(" "),
  ];
}

export default function CinematicRolePortrait({
  member,
  className,
  priority = false,
  compact = false,
  scrollReveal = false,
}: {
  member: TeamMember;
  className: string;
  priority?: boolean;
  compact?: boolean;
  scrollReveal?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const portraitRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(portraitRef, { once: true, amount: 0.3 });
  const revealActive = !scrollReveal || isInView;
  const roleFontSize = getRoleFontSize(member.role, compact);

  return (
    <div
      ref={portraitRef}
      data-cinematic-portrait={member.id}
      className={`team-cinematic-portrait relative isolate overflow-hidden bg-[#070B12] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(20,125,204,0.2),transparent_58%),linear-gradient(145deg,#07111D,#05080E_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      >
        <span className="absolute -left-8 -top-24 h-[145%] w-[2px] rotate-[34deg] bg-gradient-to-b from-transparent via-[#28B8FF]/35 to-transparent shadow-[0_0_16px_rgba(40,184,255,0.3)]" />
        <span className="absolute -right-4 -top-20 h-[145%] w-[2px] rotate-[34deg] bg-gradient-to-b from-transparent via-[#28B8FF]/30 to-transparent shadow-[0_0_16px_rgba(40,184,255,0.25)]" />
      </div>
      <motion.p
        key={member.id}
        aria-hidden="true"
        initial={compact ? false : { opacity: 0, x: -20 }}
        animate={
          revealActive
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: -20 }
        }
        transition={{
          duration: prefersReducedMotion || compact ? 0 : motionDurations.page,
          ease: motionEase,
        }}
        style={{ fontSize: roleFontSize }}
        className="team-role-backdrop team-profile-role-backdrop pointer-events-none absolute inset-x-3 top-[46%] z-10 -translate-y-1/2 select-none break-words text-center font-display font-black leading-[0.85] tracking-[-0.05em] text-[#147DCC]/[0.62] [overflow-wrap:anywhere]"
      >
        {compact
          ? member.role.toUpperCase()
          : getRoleLines(member.role).map((line, index) => (
              <span key={`${member.id}-${index}`} className="block">
                {line}
              </span>
            ))}
      </motion.p>
      {!compact && (
        <motion.div
          aria-hidden="true"
          initial={{ x: "-100%", opacity: 0 }}
          animate={
            prefersReducedMotion || !revealActive
              ? { x: "-100%", opacity: 0 }
              : { x: "350%", opacity: [0, 0.35, 0] }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : motionDurations.activation,
            ease: motionEase,
          }}
          className="pointer-events-none absolute inset-y-0 left-0 z-[6] w-1/4 rotate-[-18deg] bg-gradient-to-r from-transparent via-[#28B8FF]/[0.12] to-transparent blur-xl"
        />
      )}
      <motion.div
        initial={
          scrollReveal
            ? { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }
            : false
        }
        animate={
          revealActive
            ? { opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }
            : { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : motionDurations.page,
          ease: motionEase,
        }}
        className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center"
      >
        <TeamMemberPortrait
          member={member}
          priority={priority}
          transparentBackground
          className={`relative z-20 bg-transparent ${
            compact
              ? "h-full w-full"
              : "h-[92%] w-[72%] max-w-[72%] sm:w-[70%] sm:max-w-[70%] lg:w-[65%] lg:max-w-[65%]"
          }`}
        />
      </motion.div>
    </div>
  );
}
