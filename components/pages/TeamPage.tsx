"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { TeamMember } from "@/data/team";
import CinematicRolePortrait from "@/components/team/CinematicRolePortrait";
import TeamMemberDetails from "@/components/team/TeamMemberDetails";
import {
  orderedTeamMembers,
  teamCategories,
} from "@/components/team/orderedTeamMembers";

const ALL_MEMBERS = "All Members";

function TeamScrollProgress({
  member,
  index,
  total,
}: {
  member: TeamMember;
  index: number;
  total: number;
}) {
  if (total === 0) return null;

  const current = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");
  const progress = (index + 1) / total;
  const progressBarProps = {
    role: "progressbar",
    "aria-label": "Team member scroll progress",
    "aria-valuemin": 1,
    "aria-valuemax": total,
    "aria-valuenow": index + 1,
    "aria-valuetext": `Member ${index + 1} of ${total}: ${member.name}`,
  } as const;

  return (
    <>
      <aside className="pointer-events-none absolute right-0 top-[calc(50svh-7rem)] hidden -translate-y-1/2 xl:block">
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080D15]/90 px-4 py-4 shadow-[0_12px_42px_rgba(0,0,0,0.35)] backdrop-blur-md"
        >
          <div
            {...progressBarProps}
            className="relative h-24 w-px overflow-hidden bg-white/15"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 origin-top bg-gradient-to-b from-[#28B8FF] to-[#147DCC] transition-transform duration-500 motion-reduce:transition-none"
              style={{ height: "100%", transform: `scaleY(${progress})` }}
            />
          </div>
          <div className="min-w-0 max-w-32">
            <p className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#7DD3FC]">
              Leadership
            </p>
            <p className="mt-1 font-mono text-sm tracking-[0.1em] text-white">
              {current} <span className="text-white/40">/ {count}</span>
            </p>
            <p className="mt-2 line-clamp-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-[#D5DEEA]/70">
              {member.role}
            </p>
          </div>
        </div>
      </aside>

      <aside className="pointer-events-none absolute inset-x-0 top-[calc(100svh-8rem)] px-3 xl:hidden">
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="mx-auto flex max-w-sm items-center gap-3 rounded-xl border border-white/10 bg-[#080D15]/95 px-3 py-2 shadow-[0_12px_42px_rgba(0,0,0,0.4)] backdrop-blur-md"
        >
          <p className="shrink-0 font-mono text-[10px] tracking-[0.08em] text-white">
            {current} <span className="text-white/40">/ {count}</span>
          </p>
          <div
            {...progressBarProps}
            className="relative h-px min-w-8 flex-1 overflow-hidden bg-white/15"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-[#147DCC] to-[#28B8FF] transition-transform duration-500 motion-reduce:transition-none"
              style={{ width: "100%", transform: `scaleX(${progress})` }}
            />
          </div>
          <p className="min-w-0 truncate font-mono text-[8px] uppercase tracking-[0.1em] text-[#7DD3FC]">
            {member.role}
          </p>
        </div>
      </aside>
    </>
  );
}

export default function TeamPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_MEMBERS);
  const [activeMemberId, setActiveMemberId] = useState(
    orderedTeamMembers[0]?.id ?? 0,
  );
  const prefersReducedMotion = useReducedMotion();
  const normalizedQuery = query.trim().toLowerCase();
  const visibleMembers = useMemo(
    () =>
      orderedTeamMembers.filter((member) => {
        const category = member.category ?? member.department;
        const matchesCategory =
          selectedCategory === ALL_MEMBERS || category === selectedCategory;
        const matchesQuery =
          !normalizedQuery ||
          [member.name, member.role, category, member.department].some((value) =>
            value.toLowerCase().includes(normalizedQuery),
          );
        return matchesCategory && matchesQuery;
      }),
    [normalizedQuery, selectedCategory],
  );
  const storyKey = visibleMembers.map((member) => member.id).join(",");
  const activeMemberIndex = Math.max(
    0,
    visibleMembers.findIndex((member) => member.id === activeMemberId),
  );
  const activeMember = visibleMembers[activeMemberIndex];
  const hasActiveFilters =
    query.trim().length > 0 || selectedCategory !== ALL_MEMBERS;

  useEffect(() => {
    if (!storyKey) return;

    const portraits = Array.from(
      document.querySelectorAll<HTMLElement>("[data-team-story-id]"),
    );
    const observePortraits = () => {
      const bottomInset = Math.round(window.innerHeight * 0.18);
      const observer = new IntersectionObserver(
        (entries) => {
          const activeEntry = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (first, second) =>
                second.intersectionRatio - first.intersectionRatio,
            )[0];
          const memberId = activeEntry?.target.getAttribute(
            "data-team-story-id",
          );
          if (memberId) setActiveMemberId(Number(memberId));
        },
        {
          rootMargin: `0px 0px -${bottomInset}px 0px`,
          threshold: [0.2, 0.35, 0.5],
        },
      );

      portraits.forEach((portrait) => observer.observe(portrait));
      return observer;
    };
    let observer = observePortraits();
    const handleResize = () => {
      observer.disconnect();
      observer = observePortraits();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [storyKey]);

  return (
    <main className="min-h-screen pb-24 pt-32 text-[#F8F7FF] sm:pt-40">
      <section className="relative isolate overflow-hidden pb-12 sm:pb-16">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-20 -z-10 h-[34rem] w-[34rem] bg-[radial-gradient(ellipse_at_center,rgba(20,125,204,0.15),transparent_68%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}
        />
        <div className="mx-auto max-w-6xl px-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
            className="mb-7 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7DD3FC] sm:text-xs sm:tracking-[0.3em]"
          >
            VISTAS ACM / STUDENT CHAPTER
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.68,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-4xl font-display text-[clamp(2.35rem,7vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.06em]"
          >
            THE PEOPLE
            <br />
            <span className="text-[#28B8FF]">WHO LEAD</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.16,
            }}
            className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <p className="max-w-xl font-body text-base leading-relaxed text-[#D5DEEA] sm:text-lg">
              Meet the people bringing ideas, technology and innovation to life
              at VISTAS ACM. Scroll to explore the chapter, one leader at a time.
            </p>
            <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D5DEEA]/70">
              {String(orderedTeamMembers.length).padStart(2, "0")} members
              <span className="mx-3 text-[#28B8FF]">/</span>
              One chapter
            </p>
          </motion.div>
        </div>
      </section>

      <section
        id="team-leadership"
        aria-label="Cinematic team leadership stories"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6"
      >
        <div className="mb-12 rounded-2xl border border-white/[0.09] bg-[#0A111B]/75 p-3 sm:mb-16 sm:p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">
                Search members by name, designation, or category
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
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, designation, or category"
                className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#080B12]/70 pl-11 pr-4 font-body text-sm text-[#F8F7FF] placeholder:text-[#8897AA] focus:border-[#147DCC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]/40"
              />
            </label>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p
                aria-live="polite"
                aria-atomic="true"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D5DEEA]/70"
              >
                {String(visibleMembers.length).padStart(2, "0")} /{" "}
                {String(orderedTeamMembers.length).padStart(2, "0")} members
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory(ALL_MEMBERS);
                  }}
                  className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
          <div
            role="group"
            aria-label="Filter members by category"
            className="mt-3 flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-1"
          >
            {[ALL_MEMBERS, ...teamCategories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`shrink-0 whitespace-nowrap rounded-lg border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
                  selectedCategory === category
                    ? "border-[#147DCC] bg-[rgba(20,125,204,0.12)] text-[#28B8FF]"
                    : "border-white/[0.1] text-[#D5DEEA] hover:border-[#28B8FF]/35 hover:text-[#7DD3FC]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {activeMember && (
          <div className="pointer-events-none sticky top-28 z-40 h-0">
            <TeamScrollProgress
              member={activeMember}
              index={activeMemberIndex}
              total={visibleMembers.length}
            />
          </div>
        )}

        {visibleMembers.length > 0 ? (
          <div className="space-y-16 sm:space-y-24">
            {visibleMembers.map((member, index) => (
              <motion.article
                key={member.id}
                id={`team-member-${member.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="scroll-mt-28"
              >
                <div className="relative xl:h-[120svh]">
                  <div
                    data-team-story-id={member.id}
                    className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#070B12] shadow-[0_35px_100px_rgba(0,0,0,0.32)] sm:aspect-[4/3] sm:rounded-[1.75rem] lg:aspect-video xl:sticky xl:top-28"
                  >
                    <CinematicRolePortrait
                      member={member}
                      priority={index === 0}
                      scrollReveal
                      className="h-full w-full"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-1/5 bg-gradient-to-t from-[#070B12]/55 to-transparent"
                    />
                    <p className="absolute bottom-5 left-5 z-40 font-mono text-[9px] uppercase tracking-[0.2em] text-white/75 sm:bottom-7 sm:left-7">
                      {member.category ?? member.department}
                    </p>
                  </div>
                </div>

                <TeamMemberDetails
                  member={member}
                  scrollReveal
                  showFullProfileLink
                />

                {index < visibleMembers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-8 h-px max-w-4xl bg-gradient-to-r from-transparent via-[#147DCC]/50 to-transparent"
                  />
                )}
              </motion.article>
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="rounded-2xl border border-white/10 px-6 py-12 text-center"
          >
            <p className="font-heading text-lg font-semibold text-[#F8F7FF]">
              No matching team members
            </p>
            <p className="mt-2 font-body text-sm text-[#D5DEEA]">
              Try another name, designation, or category.
            </p>
          </div>
        )}
      </section>

    </main>
  );
}
