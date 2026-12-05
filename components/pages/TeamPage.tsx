"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import {
  teamDirectoryMembers as teamMembers,
  type TeamMember,
} from "@/data/team";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function ScrollReveal({
  children,
  className = "",
  delay = 0,
  effect = "rise",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: "rise" | "clip";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    const revealElement = effect === "clip" ? clipRef.current : element;
    if (!element || !revealElement || prefersReducedMotion) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    revealElement.style.setProperty("--team-reveal-delay", `${delay}s`);
    revealElement.classList.add("team-scroll-reveal--pending");

    let frame: number | undefined;
    const reveal = () => {
      frame = window.requestAnimationFrame(() => {
        revealElement.classList.add("team-scroll-reveal--visible");
      });
    };

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight * 0.9 && bounds.bottom > 0) {
      reveal();
      return () => {
        if (frame !== undefined) window.cancelAnimationFrame(frame);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [delay, effect, prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className={`${effect === "rise" ? "team-scroll-reveal" : ""} ${className}`}
    >
      {effect === "clip" ? (
        <div
          ref={clipRef}
          className="team-scroll-reveal team-scroll-reveal--clip h-full w-full"
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}

const ALL_MEMBERS = "All Members";
const leadershipMembers = teamMembers.filter(
  (member) =>
    member.category === "Executive Council" ||
    member.category === "Faculty Advisory",
);
const leadershipMemberIds = new Set(leadershipMembers.map((member) => member.id));
const categories = Array.from(
  new Set(
    teamMembers
      .map((member) => member.category?.trim())
      .filter((category): category is string => Boolean(category)),
  ),
);

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter((part) => !/^(mr|ms|mrs|dr)\.?$/i.test(part))
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function ProfilePortrait({
  member,
  className,
}: {
  member: TeamMember;
  className: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSource = member.image && !imageFailed ? member.image : null;

  return (
    <div
      className={`group/portrait relative overflow-hidden bg-[#0B0815] ${className}`}
    >
      {imageSource ? (
        <Image
          src={imageSource}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/portrait:scale-[1.03]"
        />
      ) : (
        <div
          role="img"
          aria-label={`Portrait not provided for ${member.name}`}
          className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_26%,rgba(139,53,255,0.22),transparent_60%)]"
        >
          <span className="font-display text-5xl font-semibold tracking-tight text-[#F8F7FF] sm:text-6xl">
            {getInitials(member.name)}
          </span>
          <span className="absolute bottom-3 px-2 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-[#C8C5D5]/60">
            Portrait not provided
          </span>
        </div>
      )}
    </div>
  );
}

function SocialLinks({
  member,
  className = "",
}: {
  member: TeamMember;
  className?: string;
}) {
  const links = [
    { label: "LinkedIn", href: member.linkedin },
    { label: "GitHub", href: member.github },
    { label: "Instagram", href: member.instagram },
    { label: "Email", href: member.email ? `mailto:${member.email}` : undefined },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  if (links.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on ${link.label}`}
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8C5D5] transition-colors hover:text-[#F8F7FF]"
        >
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function MemberCard({
  member,
  onOpen,
  delay = 0,
}: {
  member: TeamMember;
  onOpen: () => void;
  delay?: number;
}) {
  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
      {member.showPortrait !== false && (
        <ScrollReveal
          effect="clip"
          delay={delay}
          className="aspect-[4/5] overflow-hidden"
        >
          <ProfilePortrait member={member} className="h-full w-full" />
        </ScrollReveal>
      )}
      <ScrollReveal
        delay={delay + 0.06}
        className={`flex flex-1 flex-col p-5 sm:p-6 ${member.showPortrait === false ? "justify-center" : ""}`}
      >
        <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#C8C5D5]/70">
          {member.department}
        </p>
        <h3 className="font-heading text-lg font-semibold leading-snug text-[#F8F7FF]">
          {member.name}
        </h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B35FF]">
          {member.role}
        </p>
        {member.bio && (
          <button
            type="button"
            onClick={onOpen}
            className="mt-5 self-start font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8C5D5] transition-colors hover:text-[#F8F7FF]"
          >
            Read profile <span aria-hidden="true">→</span>
          </button>
        )}
        <SocialLinks member={member} className="mt-5" />
      </ScrollReveal>
    </article>
  );
}

export default function TeamPage() {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const [directoryQuery, setDirectoryQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_MEMBERS);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallax = useTransform(heroProgress, [0, 1], [0, 34]);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const normalizedQuery = directoryQuery.trim().toLowerCase();
  const visibleMembers = teamMembers.filter((member) => {
    const matchesCategory =
      selectedCategory === ALL_MEMBERS || member.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      [member.name, member.role, member.category ?? "", member.department].some(
        (value) => value.toLowerCase().includes(normalizedQuery),
      );

    return matchesCategory && matchesQuery;
  });
  const visibleLeadershipMembers = visibleMembers.filter((member) =>
    leadershipMemberIds.has(member.id),
  );
  const visibleDirectoryMembers = visibleMembers.filter(
    (member) => !leadershipMemberIds.has(member.id),
  );
  const featuredLeader =
    visibleLeadershipMembers.find(
      (member) => member.role === "Student Chairperson",
    ) ?? visibleLeadershipMembers[0];
  const supportingLeaders = visibleLeadershipMembers.filter(
    (member) => member.id !== featuredLeader?.id,
  );
  const visibleCategories = categories.filter((category) =>
    visibleDirectoryMembers.some((member) => member.category === category),
  );
  const hasActiveFilters =
    normalizedQuery.length > 0 || selectedCategory !== ALL_MEMBERS;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-[#8B35FF] via-[#E600FF] to-[#8B35FF]"
        style={{ scaleX: scrollYProgress }}
      />
      <div className="min-h-screen text-[#F8F7FF]">
        <section
          ref={heroRef}
          className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40 lg:pt-44"
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 -top-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(139,53,255,0.12),transparent_68%)]"
            style={prefersReducedMotion ? undefined : { y: heroParallax }}
          />
          <div className="relative z-10 mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <p className="mb-7 font-mono text-[10px] uppercase tracking-[0.34em] text-[#8B35FF] sm:text-xs">
                VISTAS ACM / OUR TEAM
              </p>
            </ScrollReveal>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)] lg:items-end">
              <div>
                <h1
                  aria-label="THE PEOPLE BEHIND THE VISION."
                  className="font-display text-[clamp(3.2rem,8vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-[#F8F7FF]"
                >
                  <span aria-hidden="true" className="block">
                    {["THE", "PEOPLE", "BEHIND"].map((word, index) => (
                      <span
                        key={word}
                        className="team-hero-word"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {word}
                      </span>
                    ))}
                  </span>
                  <span aria-hidden="true" className="block">
                    {["THE", "VISION."].map((word, index) => (
                      <span
                        key={word}
                        className="team-hero-word gradient-neon"
                        style={{ animationDelay: `${300 + index * 100}ms` }}
                      >
                        {word}
                      </span>
                    ))}
                  </span>
                </h1>
              </div>

              <ScrollReveal delay={0.16}>
                <div className="max-w-lg lg:pb-2">
                  <p className="font-body text-base leading-relaxed text-[#C8C5D5] sm:text-lg">
                    One team, one vision. Meet the people bringing ideas,
                    technology and innovation to life at VISTAS ACM.
                  </p>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8C5D5]/70">
                    {String(teamMembers.length).padStart(2, "0")} people
                    <span className="mx-3 text-[#8B35FF]">/</span>
                    One chapter
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.24}>
              <a
                href="#team-directory"
                className="team-scroll-link mt-14 inline-flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.25em] text-[#C8C5D5]/75 transition-colors hover:text-[#F8F7FF] sm:mt-16"
              >
                <span className="team-scroll-indicator flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(200,197,213,0.22)] text-[#8B35FF]">
                  ↓
                </span>
                Scroll to meet the team
              </a>
            </ScrollReveal>
          </div>
        </section>

      <section
        id="team-directory"
        className="scroll-mt-24 pb-8 pt-10 sm:pb-10 sm:pt-14"
        aria-label="Search and filter the team directory"
      >
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-6 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.24em] text-[#28B8FF]">
                  Chapter / People
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8F7FF] sm:text-4xl">
                  Team directory.
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8C5D5]/70"
                >
                  {String(visibleMembers.length).padStart(2, "0")} /{" "}
                  {String(teamMembers.length).padStart(2, "0")} members
                </p>
                {(directoryQuery.length > 0 ||
                  selectedCategory !== ALL_MEMBERS) && (
                  <button
                    type="button"
                    onClick={() => {
                      setDirectoryQuery("");
                      setSelectedCategory(ALL_MEMBERS);
                    }}
                    className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="rounded-2xl border border-[rgba(200,197,213,0.1)] bg-[rgba(17,13,32,0.46)] p-3 sm:p-4">
              <label className="relative block min-w-0">
                <span className="sr-only">
                  Search members by name, designation, or team category
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7DD3FC]"
                >
                  <circle
                    cx="8.75"
                    cy="8.75"
                    r="5.75"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m13 13 4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="search"
                  value={directoryQuery}
                  onChange={(event) => setDirectoryQuery(event.target.value)}
                  placeholder="Search name, designation, or category"
                  className="h-11 w-full rounded-xl border border-[rgba(200,197,213,0.12)] bg-[#070610]/70 pl-11 pr-4 font-body text-sm text-[#F8F7FF] placeholder:text-[#81758F] focus:border-[#147DCC] focus:outline-none"
                />
              </label>
              <div
                role="group"
                aria-label="Filter members by team category"
                className="mt-3 flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-1"
              >
                {[ALL_MEMBERS, ...categories].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`shrink-0 whitespace-nowrap rounded-lg border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                      selectedCategory === category
                        ? "border-[#147DCC] bg-[rgba(20,125,204,0.12)] text-[#28B8FF]"
                        : "border-[rgba(200,197,213,0.12)] text-[#C8C5D5] hover:border-[rgba(40,184,255,0.35)] hover:text-[#7DD3FC]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {featuredLeader && (
        <section
          id="team-leadership"
          className="scroll-mt-24 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
                <div>
                  <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.24em] text-[#8B35FF]">
                    01 / Leadership
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8F7FF] sm:text-4xl">
                    The people who lead.
                  </h2>
                </div>
                <span className="hidden pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8C5D5]/65 sm:block">
                  {String(visibleLeadershipMembers.length).padStart(2, "0")}{" "}
                  {visibleLeadershipMembers.length === 1 ? "member" : "members"}
                </span>
              </div>
            </ScrollReveal>

            <div
              className={`grid gap-5 ${
                supportingLeaders.length > 0
                  ? "lg:grid-cols-[minmax(0,1.25fr)_minmax(17rem,0.75fr)]"
                  : "max-w-3xl"
              }`}
            >
              <article className="glass-card grid h-full overflow-hidden rounded-2xl md:grid-cols-[0.8fr_1.2fr]">
                <ScrollReveal
                  effect="clip"
                  className="aspect-[4/3] min-h-64 md:aspect-auto md:min-h-[27rem]"
                >
                  <ProfilePortrait
                    member={featuredLeader}
                    className="h-full min-h-64 w-full md:min-h-[27rem]"
                  />
                </ScrollReveal>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <ScrollReveal delay={0.12}>
                    <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F8F7FF] sm:text-4xl">
                      {featuredLeader.name}
                    </h3>
                  </ScrollReveal>
                  <ScrollReveal delay={0.2}>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8C5D5]">
                      {featuredLeader.role}
                    </p>
                  </ScrollReveal>
                  <ScrollReveal delay={0.26}>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#C8C5D5]/70">
                      {featuredLeader.department}
                    </p>
                  </ScrollReveal>
                  {featuredLeader.bio && (
                    <ScrollReveal delay={0.32}>
                      <p className="mt-6 max-w-xl font-body text-sm leading-relaxed text-[#C8C5D5]">
                        {featuredLeader.bio}
                      </p>
                    </ScrollReveal>
                  )}
                  <ScrollReveal delay={0.38}>
                    <button
                      type="button"
                      onClick={() => setSelected(featuredLeader)}
                      className="mt-5 self-start font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8C5D5] transition-colors hover:text-[#F8F7FF]"
                    >
                      Read full profile <span aria-hidden="true">→</span>
                    </button>
                  </ScrollReveal>
                  <ScrollReveal delay={0.42}>
                    <SocialLinks member={featuredLeader} className="mt-6" />
                  </ScrollReveal>
                </div>
              </article>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {supportingLeaders.map((member, index) => (
                  <article
                    key={member.id}
                    className="glass-card grid h-full grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-2xl p-3 sm:grid-cols-1 sm:items-start sm:p-4 lg:grid-cols-[5.5rem_minmax(0,1fr)] lg:items-center"
                  >
                    <ScrollReveal
                      effect="clip"
                      delay={0.08 + index * 0.05}
                      className="aspect-[4/5] w-20 overflow-hidden rounded-xl sm:w-full lg:w-[5.5rem]"
                    >
                      <ProfilePortrait member={member} className="h-full w-full" />
                    </ScrollReveal>
                    <div className="min-w-0 py-2 sm:pt-1 lg:py-0">
                      <ScrollReveal delay={0.14 + index * 0.05}>
                        <h3 className="font-heading text-sm font-semibold leading-snug text-[#F8F7FF]">
                          {member.name}
                        </h3>
                      </ScrollReveal>
                      <ScrollReveal delay={0.2 + index * 0.05}>
                        <p className="mt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-[#8B35FF]">
                          {member.role}
                        </p>
                      </ScrollReveal>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#C8C5D5]/65">
                        {member.department}
                      </p>
                      <ScrollReveal delay={0.26 + index * 0.05}>
                        <button
                          type="button"
                          onClick={() => setSelected(member)}
                          className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[#C8C5D5] transition-colors hover:text-[#F8F7FF]"
                        >
                          Read profile <span aria-hidden="true">→</span>
                        </button>
                      </ScrollReveal>
                      <SocialLinks member={member} className="mt-3" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {visibleMembers.length === 0 && (
        <section
          className="mx-auto max-w-6xl px-6 pb-24 pt-4 sm:pb-32"
          role="status"
        >
          <div className="rounded-2xl border border-[rgba(200,197,213,0.1)] px-6 py-12 text-center">
            <p className="font-heading text-lg font-semibold text-[#F8F7FF]">
              No matching team members
            </p>
            <p className="mt-2 font-body text-sm text-[#C8C5D5]">
              Try another name, designation, or category.
            </p>
          </div>
        </section>
      )}

      {visibleDirectoryMembers.length > 0 && (
        <section
          id="team-directory-results"
          className="scroll-mt-24 pb-24 pt-4 sm:pb-32 sm:pt-8"
        >
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#28B8FF]">
                  02 / Chapter teams
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8C5D5]/70">
                  {String(visibleDirectoryMembers.length).padStart(2, "0")}{" "}
                  {hasActiveFilters ? "matching" : "additional"} members
                </p>
              </div>
            </ScrollReveal>

            <div className="space-y-12">
              {visibleCategories.map((category) => {
                const members = visibleDirectoryMembers.filter(
                  (member) => member.category === category,
                );

                return (
                  <section key={category} aria-label={`${category} team`}>
                    <ScrollReveal>
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <h3 className="font-heading text-sm font-medium text-[#C8C5D5] sm:text-base">
                          {category}
                        </h3>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C8C5D5]/60">
                          {String(members.length).padStart(2, "0")}
                        </span>
                      </div>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((member, index) => (
                        <MemberCard
                          key={member.id}
                          member={member}
                          onOpen={() => setSelected(member)}
                          delay={(index % 3) * 0.06}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#070610]/85 p-5 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.97, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: "easeOut",
              }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="team-profile-title"
              className="glass max-h-[calc(100vh-2.5rem)] w-full max-w-lg overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8B35FF]">
                    {selected.department}
                  </p>
                  <h2
                    id="team-profile-title"
                    className="font-display text-2xl font-semibold text-[#F8F7FF]"
                  >
                    {selected.name}
                  </h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8C5D5]">
                    {selected.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close profile"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(200,197,213,0.18)] text-xl text-[#C8C5D5] transition-colors hover:text-[#F8F7FF]"
                >
                  ×
                </button>
              </div>
              {selected.bio && (
                <p className="font-body text-sm leading-relaxed text-[#C8C5D5]">
                  {selected.bio}
                </p>
              )}
              {selected.responsibilities && (
                <div className="mt-6">
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8B35FF]">
                    Official responsibilities
                  </p>
                  <p className="font-body text-sm leading-relaxed text-[#C8C5D5]">
                    {selected.responsibilities}
                  </p>
                </div>
              )}
              <SocialLinks member={selected} className="mt-6" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </>
  );
}
