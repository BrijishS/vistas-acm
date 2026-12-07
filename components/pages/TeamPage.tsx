"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CinematicRolePortrait from "@/components/team/CinematicRolePortrait";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";
import { sortTeamMembers } from "@/components/team/orderedTeamMembers";
import { teamDirectoryMembers } from "@/data/team";
import { usePublicContent } from "@/components/hooks/usePublicContent";
import { mapPublicTeamMember } from "@/lib/public-content";

const ALL_MEMBERS = "All Members";

export default function TeamPage() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_MEMBERS);
  const [selectedMemberId, setSelectedMemberId] = useState<string | number | null>(null);
  const [query, setQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const directoryRef = useRef<HTMLOListElement>(null);
  const { records: teamMembers, loading, error } = usePublicContent(
    "team_members",
    teamDirectoryMembers,
    mapPublicTeamMember,
  );
  const orderedTeamMembers = useMemo(
    () => sortTeamMembers(teamMembers),
    [teamMembers],
  );
  const teamCategories = useMemo(
    () =>
      Array.from(
        new Set(
          orderedTeamMembers.map(
            (member) => member.category ?? member.department,
          ),
        ),
      ),
    [orderedTeamMembers],
  );
  const visibleMembers = useMemo(
    () =>
      orderedTeamMembers.filter((member) => {
        const category = member.category ?? member.department;
        return selectedCategory === ALL_MEMBERS || category === selectedCategory;
      }),
    [orderedTeamMembers, selectedCategory],
  );
  const filteredMembers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return visibleMembers.filter((member) =>
      [member.name, member.role, member.department]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query, visibleMembers]);
  const defaultMember =
    filteredMembers.find((member) =>
      member.role.toLowerCase().includes("chairperson"),
    ) ??
    filteredMembers[0] ??
    null;
  const selectedMember =
    filteredMembers.find((member) => member.id === selectedMemberId) ??
    defaultMember;

  useEffect(() => {
    const directory = directoryRef.current;
    if (!directory || !window.matchMedia("(min-width: 1024px)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const centeredEntries = entries.filter((entry) => entry.isIntersecting);
        if (centeredEntries.length === 0) return;
        const centerY = window.innerHeight / 2;
        const centeredMember = centeredEntries.reduce((nearest, entry) => {
          const entryCenter = entry.boundingClientRect.top + entry.boundingClientRect.height / 2;
          const nearestCenter = nearest.boundingClientRect.top + nearest.boundingClientRect.height / 2;
          return Math.abs(entryCenter - centerY) < Math.abs(nearestCenter - centerY)
            ? entry
            : nearest;
        });
        const memberId = centeredMember.target.getAttribute("data-team-member-id");
        const member = filteredMembers.find((item) => String(item.id) === memberId);
        if (member) setSelectedMemberId(member.id);
      },
      { rootMargin: "-46% 0px -46% 0px", threshold: 0 },
    );

    directory
      .querySelectorAll<HTMLButtonElement>("[data-team-member-id]")
      .forEach((button) => observer.observe(button));

    return () => observer.disconnect();
  }, [filteredMembers]);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip pb-24 text-[#F8F7FF]">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-36 -z-10 h-[34rem] w-[34rem] bg-[radial-gradient(ellipse_at_center,rgba(20,125,204,0.15),transparent_68%)]"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: motionEase }}
      />
      <section className="relative pb-9 pt-14 sm:pb-12 sm:pt-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : motionDurations.reveal,
              ease: motionEase,
            }}
            className="mb-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7DD3FC] sm:mb-6 sm:text-xs sm:tracking-[0.3em]"
          >
            VISTAS ACM / STUDENT CHAPTER
          </motion.p>
          <motion.h1
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }
            }
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
            transition={{
              duration: prefersReducedMotion ? 0 : motionDurations.heading,
              ease: motionEase,
            }}
            className="font-display text-[clamp(2.5rem,8vw,6.75rem)] font-semibold leading-[0.94] tracking-[-0.06em]"
          >
            MEET THE <span className="text-[#28B8FF]">TEAM</span>
          </motion.h1>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : motionDurations.reveal,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: motionEase,
            }}
            className="mt-5 sm:mt-6"
          >
            <p className="max-w-2xl font-body text-base leading-relaxed text-[#D5DEEA] sm:text-lg lg:text-xl">
              The people driving technology, innovation and community at VISTAS
              ACM.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        id="team-leadership"
        aria-label="VISTAS ACM team directory"
        className="mx-auto max-w-6xl scroll-mt-24 px-6"
      >
        {error && (
          <p role="alert" className="mb-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.04] px-4 py-3 text-sm text-amber-100">
            Published team records could not be refreshed. Showing the available local roster.
          </p>
        )}
        {loading && teamMembers.length === 0 ? (
          <p role="status" className="py-12 text-center font-body text-sm text-[#B7C7DA]">
            Checking the published team directory…
          </p>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] lg:gap-12">
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              {selectedMember ? (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={selectedMember.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionDurations.tab,
                      ease: motionEase,
                    }}
                    className="min-w-0"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-white/[0.1] bg-[#070B12] sm:aspect-[16/10]">
                      <CinematicRolePortrait
                        member={selectedMember}
                        priority
                        compact
                        className="h-full w-full"
                      />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-2/5 bg-gradient-to-t from-[#070B12]/90 via-[#070B12]/25 to-transparent" />
                      <p className="absolute bottom-4 left-5 z-40 font-mono text-[9px] uppercase tracking-[0.18em] text-[#D5DEEA] sm:bottom-6 sm:left-7">
                        {selectedMember.category ?? selectedMember.department}
                      </p>
                    </div>
                    <div className="border-b border-white/[0.1] py-6 sm:py-8">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="min-w-0">
                          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                            Selected member
                          </p>
                          <h2 className="mt-2 break-words font-display text-3xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-4xl">
                            {selectedMember.name}
                          </h2>
                          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#28B8FF] sm:text-xs">
                            {selectedMember.role}
                          </p>
                        </div>
                        <Link
                          href={`/team/${selectedMember.id}`}
                          className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-[#28B8FF]/50 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D5DEEA] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                        >
                          Full profile <span aria-hidden="true" className="text-[#28B8FF]">↗</span>
                        </Link>
                      </div>
                      {selectedMember.bio && (
                        <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-[#D5DEEA]">
                          {selectedMember.bio}
                        </p>
                      )}
                      {selectedMember.responsibilities && (
                        <div className="mt-5 border-l border-[#28B8FF]/50 pl-4">
                          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7DD3FC]">Role / responsibilities</p>
                          <p className="mt-2 max-w-2xl font-body text-xs leading-relaxed text-[#B7C7DA]">
                            {selectedMember.responsibilities}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.article>
                </AnimatePresence>
              ) : (
                <div role="status" className="border-y border-white/[0.1] py-10">
                  <p className="font-display text-2xl font-semibold text-white">No matching team members.</p>
                  <p className="mt-2 font-body text-sm text-[#D5DEEA]">Try a different name or category.</p>
                </div>
              )}
            </div>

            <aside className="min-w-0 border-t border-white/[0.1] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">People / directory</p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-white">
                    {String(filteredMembers.length).padStart(2, "0")} profiles
                  </h2>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#AEBBCD]">
                  {selectedCategory === ALL_MEMBERS ? "All roles" : selectedCategory}
                </span>
              </div>
              <label className="mt-5 block">
                <span className="sr-only">Search team members</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search name or role"
                  className="h-11 w-full rounded-lg border border-white/[0.12] bg-white/[0.025] px-3 font-body text-sm text-white placeholder:text-[#8998AA] focus:border-[#28B8FF]/60 focus:outline-none"
                />
              </label>
              <div
                role="group"
                aria-label="Filter members by category"
                className="team-category-filters mt-4 flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-2"
              >
                {[ALL_MEMBERS, ...teamCategories].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`min-h-9 shrink-0 whitespace-nowrap border-b px-2 font-mono text-[8px] uppercase tracking-[0.1em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
                      selectedCategory === category
                        ? "border-[#28B8FF] text-[#7DD3FC]"
                        : "border-transparent text-[#AEBBCD] hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <ol ref={directoryRef} className="mt-2 divide-y divide-white/[0.08] border-y border-white/[0.1]">
                {filteredMembers.map((member, index) => {
                  const isSelected = selectedMember?.id === member.id;
                  return (
                    <li key={member.id}>
                      <button
                        type="button"
                        data-team-member-id={member.id}
                        onClick={() => setSelectedMemberId(member.id)}
                        aria-pressed={isSelected}
                        className={`group flex min-h-[4.25rem] w-full items-center gap-3 px-2 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7DD3FC] ${
                          isSelected ? "bg-[#28B8FF]/[0.07]" : "hover:bg-white/[0.035]"
                        }`}
                      >
                        <span className={`w-7 shrink-0 font-mono text-[9px] ${isSelected ? "text-[#7DD3FC]" : "text-[#6F7F92]"}`}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate font-heading text-sm font-medium ${isSelected ? "text-white" : "text-[#D5DEEA]"}`}>
                            {member.name}
                          </span>
                          <span className="mt-1 block truncate font-mono text-[8px] uppercase tracking-[0.1em] text-[#AEBBCD]">
                            {member.role}
                          </span>
                        </span>
                        <span aria-hidden="true" className={`shrink-0 text-sm transition-transform ${isSelected ? "translate-x-0 text-[#28B8FF]" : "-translate-x-1 text-[#7E8DA0] group-hover:translate-x-0 group-hover:text-[#28B8FF]"}`}>→</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </aside>
          </div>
        )}
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-6">
        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0.9, y: 10 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: prefersReducedMotion ? 0 : motionDurations.reveal,
            ease: motionEase,
          }}
          className="flex flex-col gap-5 border-t border-white/[0.09] py-8 sm:flex-row sm:items-end sm:justify-between sm:py-10"
        >
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
              Continue exploring
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
              The chapter&apos;s story continues.
            </h2>
          </div>
          <Link
            href="/legacy"
            className="inline-flex min-h-11 w-fit items-center gap-3 rounded-full border border-white/15 px-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D5DEEA] transition-colors hover:border-[#28B8FF]/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
          >
            Explore ACM legacy
            <span aria-hidden="true" className="text-[#28B8FF]">
              →
            </span>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
