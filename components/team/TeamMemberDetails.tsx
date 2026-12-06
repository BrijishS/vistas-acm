"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { TeamMember } from "@/data/team";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

function getEntranceProps(
  prefersReducedMotion: boolean,
  scrollReveal: boolean,
  delay: number,
) {
  const transition = {
    duration: prefersReducedMotion ? 0 : motionDurations.reveal,
    delay: prefersReducedMotion ? 0 : delay,
    ease: motionEase,
  };
  const initial = prefersReducedMotion ? false : { opacity: 0, y: 12 };

  if (scrollReveal) {
    return {
      initial,
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.25 },
      transition,
    };
  }

  return {
    initial,
    animate: { opacity: 1, y: 0 },
    transition,
  };
}

function SocialLinks({ member }: { member: TeamMember }) {
  const links = [
    { label: "LinkedIn", href: member.linkedin },
    { label: "GitHub", href: member.github },
    { label: "Instagram", href: member.instagram },
    {
      label: "Email",
      href: member.email?.trim()
        ? `mailto:${member.email.trim()}`
        : undefined,
    },
  ].filter(
    (link): link is { label: string; href: string } =>
      Boolean(link.href?.trim()),
  );

  if (links.length === 0) return null;

  return (
    <nav
      aria-label={`${member.name} links`}
      className="flex flex-wrap gap-x-5 gap-y-3"
    >
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D5DEEA] transition-all duration-200 hover:-translate-y-0.5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
        >
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}

export default function TeamMemberDetails({
  member,
  headingLevel = 2,
  scrollReveal = false,
  showFullProfileLink = false,
  showMemberHeader = true,
}: {
  member: TeamMember;
  headingLevel?: 1 | 2;
  scrollReveal?: boolean;
  showFullProfileLink?: boolean;
  showMemberHeader?: boolean;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const hasAchievements = Boolean(member.achievements?.trim());
  const hasProfessionalLinks = [
    member.linkedin,
    member.github,
    member.instagram,
    member.email,
  ].some((href) => Boolean(href?.trim()));
  const headingClassName =
    "font-display text-xl font-semibold tracking-[0.08em] text-[#F8F7FF] sm:text-2xl";

  return (
    <div className="mx-auto w-full max-w-4xl px-5 sm:px-10">
      {showMemberHeader && (
        <motion.header
          {...getEntranceProps(prefersReducedMotion, scrollReveal, 0)}
          className="border-b border-white/[0.09] py-8 sm:py-10"
        >
          <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            {member.category ?? member.department}
          </p>
          <Heading
            className={`break-words font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#F8F7FF] sm:text-4xl lg:text-5xl ${headingLevel === 1 ? "" : "text-3xl sm:text-4xl"}`}
          >
            {member.name}
          </Heading>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#28B8FF] sm:text-xs">
            {member.role}
          </p>
        </motion.header>
      )}

      {member.bio?.trim() && (
        <motion.section
          aria-labelledby={`team-member-${member.id}-about`}
          {...getEntranceProps(prefersReducedMotion, scrollReveal, 0.06)}
          className="py-9 sm:py-11"
        >
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            01 / ABOUT
          </p>
          <h2
            id={`team-member-${member.id}-about`}
            className={headingClassName}
          >
            ABOUT
          </h2>
          <p className="mt-5 whitespace-pre-line font-body text-[15px] leading-[1.85] text-[#D5DEEA] sm:text-base">
            {member.bio}
          </p>
          <div aria-hidden="true" className="mt-8 h-px bg-white/[0.09]" />
        </motion.section>
      )}

      {member.responsibilities?.trim() && (
        <motion.section
          aria-labelledby={`team-member-${member.id}-responsibilities`}
          {...getEntranceProps(prefersReducedMotion, scrollReveal, 0.12)}
          className="py-9 sm:py-11"
        >
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            02 / LEADERSHIP
          </p>
          <h2
            id={`team-member-${member.id}-responsibilities`}
            className={headingClassName}
          >
            RESPONSIBILITIES
          </h2>
          <p className="mt-5 whitespace-pre-line border-l-2 border-[#147DCC]/65 pl-5 font-body text-[15px] leading-[1.85] text-[#D5DEEA]/90 sm:text-base">
            {member.responsibilities}
          </p>
          <div aria-hidden="true" className="mt-8 h-px bg-white/[0.09]" />
        </motion.section>
      )}

      {hasAchievements && (
        <motion.section
          aria-labelledby={`team-member-${member.id}-achievements`}
          {...getEntranceProps(prefersReducedMotion, scrollReveal, 0.18)}
          className="py-9 sm:py-11"
        >
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            03 / HIGHLIGHTS
          </p>
          <h2
            id={`team-member-${member.id}-achievements`}
            className={headingClassName}
          >
            ACHIEVEMENTS
          </h2>
          <p className="mt-5 whitespace-pre-line font-body text-[15px] leading-[1.85] text-[#D5DEEA] sm:text-base">
            {member.achievements}
          </p>
          <div aria-hidden="true" className="mt-8 h-px bg-white/[0.09]" />
        </motion.section>
      )}

      {hasProfessionalLinks && (
        <motion.section
          aria-labelledby={`team-member-${member.id}-links`}
          {...getEntranceProps(
            prefersReducedMotion,
            scrollReveal,
            hasAchievements ? 0.24 : 0.18,
          )}
          className="py-9 sm:py-11"
        >
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            04 / CONNECT
          </p>
          <h2
            id={`team-member-${member.id}-links`}
            className={headingClassName}
          >
            PROFESSIONAL LINKS
          </h2>
          <div className="mt-5">
            <SocialLinks member={member} />
          </div>
        </motion.section>
      )}

      {showFullProfileLink && (
        <div className="pb-9 sm:pb-11">
          <Link
            href={`/team/${member.id}`}
            aria-label={`Open full profile for ${member.name}`}
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 px-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D5DEEA] transition-colors hover:border-[#28B8FF]/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
          >
            Open full profile <span aria-hidden="true" className="text-[#28B8FF]">↗</span>
          </Link>
        </div>
      )}
    </div>
  );
}
