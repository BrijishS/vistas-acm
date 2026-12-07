"use client";

import { useMemo, useState } from "react";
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
  const prefersReducedMotion = useReducedMotion();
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

  return (
    <main className="min-h-screen pb-24 pt-32 text-[#F8F7FF] sm:pt-40">
      <section className="relative isolate overflow-hidden pb-9 sm:pb-12">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-20 -z-10 h-[34rem] w-[34rem] bg-[radial-gradient(ellipse_at_center,rgba(20,125,204,0.15),transparent_68%)]"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: motionEase }}
        />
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
        aria-label="Cinematic team leadership stories"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6"
      >
        {error && (
          <p role="alert" className="mb-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.04] px-4 py-3 text-sm text-amber-100">
            Published team records could not be refreshed. Showing the available local roster.
          </p>
        )}
        <div className="mb-8 sm:mb-10">
          <div
            role="group"
            aria-label="Filter members by category"
            className="team-category-filters flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-1"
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

        {loading && teamMembers.length === 0 ? (
          <p role="status" className="py-12 text-center font-body text-sm text-[#B7C7DA]">
            Checking the published team directory…
          </p>
        ) : visibleMembers.length > 0 ? (
          <div className="space-y-16 sm:space-y-24">
            <AnimatePresence mode="popLayout" initial={false}>
            {visibleMembers.map((member, index) => (
              <motion.article
                key={member.id}
                id={`team-member-${member.id}`}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: -18, scale: 0.99 }
                }
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : motionDurations.reveal,
                  ease: motionEase,
                }}
                className="scroll-mt-28"
              >
                <div className="relative xl:h-[120svh]">
                  <Link
                    href={`/team/${member.id}`}
                    aria-label={`View ${member.name}'s profile`}
                    className="group/member block rounded-[1.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC] sm:rounded-[1.75rem]"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#070B12] shadow-[0_35px_100px_rgba(0,0,0,0.32)] transition-[border-color,box-shadow] duration-300 group-hover/member:border-[#147DCC]/50 group-hover/member:shadow-[0_35px_100px_rgba(0,0,0,0.42)] sm:aspect-[4/3] sm:rounded-[1.75rem] lg:aspect-video xl:sticky xl:top-28 motion-reduce:transition-none">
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
                  </Link>
                </div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : motionDurations.reveal,
                    ease: motionEase,
                  }}
                  className="mx-auto w-full max-w-4xl px-5 sm:px-10"
                >
                  <div className="flex flex-col gap-5 border-b border-white/[0.09] py-8 sm:flex-row sm:items-end sm:justify-between sm:py-10">
                    <div className="min-w-0">
                      <Link
                        href={`/team/${member.id}`}
                        className="inline-block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                      >
                        <h2 className="break-words font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#F8F7FF] transition-colors hover:text-white sm:text-4xl lg:text-5xl">
                          {member.name}
                        </h2>
                      </Link>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#28B8FF] sm:text-xs">
                        {member.role}
                      </p>
                    </div>
                    <Link
                      href={`/team/${member.id}`}
                      aria-label={`Open full profile for ${member.name}`}
                      className="inline-flex min-h-11 w-fit items-center gap-3 rounded-full border border-white/15 px-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D5DEEA] transition-colors hover:border-[#28B8FF]/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                    >
                      View profile
                      <span aria-hidden="true" className="text-[#28B8FF]">
                        ↗
                      </span>
                    </Link>
                  </div>
                </motion.div>

                {index < visibleMembers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-8 h-px max-w-4xl bg-gradient-to-r from-transparent via-[#147DCC]/50 to-transparent"
                  />
                )}
              </motion.article>
            ))}
            </AnimatePresence>
          </div>
        ) : (
          <div
            role="status"
            className="rounded-2xl border border-white/10 px-6 py-12 text-center"
          >
            <p className="font-heading text-lg font-semibold text-[#F8F7FF]">
              {teamMembers.length === 0
                ? "No team profiles have been published yet."
                : "No matching team members"}
            </p>
            <p className="mt-2 font-body text-sm text-[#D5DEEA]">
              {teamMembers.length === 0
                ? "Published profiles will appear here when available."
                : "Choose another category to explore the team."}
            </p>
          </div>
        )}
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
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
    </main>
  );
}
