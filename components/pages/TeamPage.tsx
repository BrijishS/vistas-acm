"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import CinematicRolePortrait from "@/components/team/CinematicRolePortrait";
import TeamMemberDetails from "@/components/team/TeamMemberDetails";
import {
  orderedTeamMembers,
  teamCategories,
} from "@/components/team/orderedTeamMembers";

const ALL_MEMBERS = "All Members";

export default function TeamPage() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_MEMBERS);
  const prefersReducedMotion = useReducedMotion();
  const visibleMembers = useMemo(
    () =>
      orderedTeamMembers.filter((member) => {
        const category = member.category ?? member.department;
        return selectedCategory === ALL_MEMBERS || category === selectedCategory;
      }),
    [selectedCategory],
  );

  return (
    <main className="min-h-screen pb-24 pt-32 text-[#F8F7FF] sm:pt-40">
      <section className="relative isolate overflow-hidden pb-9 sm:pb-12">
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
            className="mb-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7DD3FC] sm:mb-6 sm:text-xs sm:tracking-[0.3em]"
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
            className="font-display text-[clamp(2.5rem,8vw,6.75rem)] font-semibold leading-[0.94] tracking-[-0.06em]"
          >
            MEET THE <span className="text-[#28B8FF]">TEAM</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.12,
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
              Choose another category to explore the team.
            </p>
          </div>
        )}
      </section>

    </main>
  );
}
