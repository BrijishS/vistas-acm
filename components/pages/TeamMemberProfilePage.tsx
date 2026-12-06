"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { TeamMember } from "@/data/team";
import CinematicRolePortrait from "@/components/team/CinematicRolePortrait";
import TeamMemberDetails from "@/components/team/TeamMemberDetails";

export default function TeamMemberProfilePage({
  member,
}: {
  member: TeamMember;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="relative isolate min-h-screen overflow-hidden pb-20 pt-28 text-[#F8F7FF] sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_18%_36%,rgba(20,125,204,0.13),transparent_38%),linear-gradient(180deg,rgba(7,12,20,0.12),rgba(4,8,14,0.5))]"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={member.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#090F18]/80 shadow-[0_35px_100px_rgba(0,0,0,0.32)]"
          >
            <section aria-label="Cinematic portrait">
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0 0 0)" }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[4/5] overflow-hidden bg-[#070B12] sm:aspect-[4/3] lg:aspect-video"
              >
                <CinematicRolePortrait
                  member={member}
                  priority
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-1/4 bg-gradient-to-t from-[#070B12]/65 to-transparent"
                />
              </motion.div>
            </section>

            <TeamMemberDetails member={member} headingLevel={1} />

            <footer className="border-t border-white/[0.09] bg-[#070B12]/70 px-6 py-6 sm:px-10">
              <nav
                aria-label="Member profile navigation"
                className="flex"
              >
                <Link
                  href="/team"
                  className="group inline-flex min-h-11 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#D5DEEA]/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                >
                  <span aria-hidden="true" className="text-[#28B8FF] transition-transform group-hover:-translate-x-1">
                    ←
                  </span>
                  Back to team
                </Link>
              </nav>
            </footer>
          </motion.article>
        </AnimatePresence>
      </div>
    </main>
  );
}
