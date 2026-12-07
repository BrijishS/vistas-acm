"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, useScroll } from "framer-motion";
import { milestones } from "@/data/milestones";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

function MilestoneIndicator({ isExpanded }: { isExpanded: boolean }) {
  const markerRef = useRef<HTMLSpanElement>(null);
  const hasReached = useInView(markerRef, { once: true, amount: 0.75 });
  const prefersReducedMotion = useReducedMotion() === true;
  const highlighted = isExpanded || hasReached;

  return (
    <motion.span
      ref={markerRef}
      aria-hidden="true"
      initial={false}
      animate={{
        scale: highlighted ? 1 : 0.82,
        borderColor: highlighted ? "#7DD3FC" : "rgba(40,184,255,0.55)",
        backgroundColor: highlighted ? "#147DCC" : "#080B12",
      }}
      transition={{
        duration: prefersReducedMotion ? 0 : motionDurations.tab,
        ease: motionEase,
      }}
      className="absolute left-0 top-5 flex h-[15px] w-[15px] items-center justify-center rounded-full border"
    >
      <span className="h-1 w-1 rounded-full bg-[#D5F3FF]" />
    </motion.span>
  );
}

export default function LegacyPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(
    null,
  );
  const prefersReducedMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 40%"],
  });

  return (
    <main className="min-h-screen bg-[#080B12] px-5 pb-24 pt-36 text-[#F8F7FF] sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-5xl">
        <header className="mb-14 max-w-3xl sm:mb-20">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : motionDurations.reveal,
              ease: motionEase,
            }}
            className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#7DD3FC]"
          >
            VISTAS ACM / Chapter history
          </motion.p>
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : motionDurations.page,
              delay: prefersReducedMotion ? 0 : 0.04,
              ease: motionEase,
            }}
            className="font-display text-[clamp(2.6rem,8vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.06em]"
          >
            A legacy in
            <span className="block text-[#28B8FF]">the making.</span>
          </motion.h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-[#D5DEEA] sm:text-lg">
            Explore the chapter&apos;s verified milestones. Select a moment to
            read its recorded details.
          </p>
        </header>

        <section aria-label="Verified chapter milestones">
          <div className="mb-8 flex items-center justify-between border-b border-white/[0.09] pb-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#AEBBCD]">
              Chapter timeline
            </h2>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7DD3FC]">
              {String(milestones.length).padStart(2, "0")} milestones
            </span>
          </div>

          <div ref={timelineRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-[7px] top-5 w-px bg-[#147DCC]/20"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
              className="absolute bottom-5 left-[7px] top-5 w-px origin-top bg-gradient-to-b from-[#7DD3FC] via-[#28B8FF] to-[#147DCC] shadow-[0_0_10px_rgba(40,184,255,0.3)]"
            />

            <ol className="relative space-y-4">
              {milestones.map((milestone, index) => {
                const isExpanded = expandedMilestone === index;
                const detailsId = `legacy-milestone-${index}-details`;

                return (
                  <motion.li
                    key={`${milestone.year}-${milestone.title}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 10 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: prefersReducedMotion
                        ? 0
                        : motionDurations.reveal,
                      delay: prefersReducedMotion ? 0 : index * 0.06,
                      ease: motionEase,
                    }}
                    className="relative pl-8 sm:pl-10"
                  >
                    <MilestoneIndicator isExpanded={isExpanded} />

                    <div className="rounded-2xl border border-white/[0.09] bg-white/[0.02] transition-colors hover:border-[#147DCC]/40">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        onClick={() =>
                          setExpandedMilestone(isExpanded ? null : index)
                        }
                        className="w-full rounded-2xl px-5 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:px-7 sm:py-6"
                      >
                        <span className="flex items-center justify-between gap-4">
                          <time className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                            {milestone.year}
                          </time>
                          <span
                            aria-hidden="true"
                            className="font-mono text-base text-[#28B8FF]"
                          >
                            {milestone.icon ?? "◇"}
                          </span>
                        </span>
                        <span className="mt-3 flex items-center justify-between gap-4">
                          <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
                            {milestone.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`font-mono text-sm text-[#7DD3FC] transition-transform ${
                              isExpanded ? "rotate-45" : ""
                            }`}
                          >
                            +
                          </span>
                        </span>
                      </button>

                      <motion.div
                        id={detailsId}
                        aria-hidden={!isExpanded}
                        initial={false}
                        animate={
                          isExpanded
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion
                            ? 0
                            : motionDurations.reveal,
                          ease: motionEase,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/[0.08] px-5 py-5 font-body text-sm leading-relaxed text-[#D5DEEA] sm:px-7">
                          {milestone.description}
                        </p>
                      </motion.div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </section>

        <nav
          aria-label="Continue exploring VISTAS ACM"
          className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.09] pt-7"
        >
          <Link
            href="/projects"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
          >
            Continue to Project Lab <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/team"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5DEEA] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
          >
            Back to the team
          </Link>
        </nav>
      </div>
    </main>
  );
}
