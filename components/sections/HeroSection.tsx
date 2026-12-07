"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { domains } from "@/data/domains";
import { teamDirectoryMembers } from "@/data/team";
import { chapterInfo } from "@/data/chapter";
import { useIntroComplete } from "@/components/providers/IntroProvider";

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion() === true;
  const introComplete = useIntroComplete();
  const revealContent = introComplete || prefersReducedMotion;
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -42]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.72], [1, prefersReducedMotion ? 1 : 0.18]);
  const heroMediaY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 30]);
  const heroMediaScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 0.94]);

  return (
    <section ref={heroRef} className="relative isolate flex min-h-[calc(min(100svh,52rem)-7.5rem)] flex-col justify-center overflow-hidden bg-[#080B12]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 hidden h-full w-[55%] bg-[radial-gradient(ellipse_at_72%_38%,rgba(20,125,204,0.12),transparent_68%)] lg:block" />
        <div className="absolute left-6 top-[28%] h-px w-12 bg-[#7DD3FC]/45 lg:left-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36 bg-gradient-to-b from-transparent to-[#101B2B] sm:h-40" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-10 sm:pb-14 sm:pt-12 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <motion.div style={{ y: heroTextY, opacity: heroTextOpacity }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                revealContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.42,
                delay: prefersReducedMotion ? 0 : 0.04,
                ease: "easeOut",
              }}
              className="mb-7 flex items-center gap-3"
            >
              <span className="font-mono text-[9px] text-[#A7DFFF] uppercase tracking-[0.2em] sm:text-[10px] sm:tracking-[0.34em]">
                VISTAS ACM / STUDENT CHAPTER
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={
                revealContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.58,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: "easeOut",
              }}
              className="mb-7 font-display text-[clamp(2rem,8vw,3rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-white lg:text-[clamp(3.2rem,5vw,5rem)]"
            >
              Learn by doing.
              <br />
              <span className="gradient-neon">Build together.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={
                revealContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.24,
                ease: "easeOut",
              }}
              className="mb-9 max-w-xl font-body text-base leading-relaxed text-[#D5DEEA] sm:text-lg"
            >
              Explore computing, develop practical skills, and create through
              shared experiences at VISTAS ACM.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                revealContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.36,
                ease: "easeOut",
              }}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#28B8FF] px-5 py-3 font-heading text-sm font-semibold text-[#07111F] transition-colors duration-200 hover:bg-[#7DD3FC]"
              >
                Explore the chapter <span aria-hidden>↗</span>
              </Link>
              <Link
                href="/domains"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-heading text-sm font-semibold text-[#F8F7FF] transition-colors duration-200 hover:border-[#7DD3FC]/60 hover:bg-white/[0.04]"
              >
                Explore domains <span className="text-[#7DD3FC]" aria-hidden>↗</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={revealContent ? { opacity: 1 } : { opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : 0.52,
                ease: "easeOut",
              }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:mt-12 sm:gap-5 sm:pt-6"
            >
              {[
                { value: teamDirectoryMembers.length.toString().padStart(2, "0"), label: "Team members" },
                { value: domains.length.toString().padStart(2, "0"), label: "Tech domains" },
                { value: chapterInfo.charterDate, label: "Chartered" },
              ].map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <p className="font-display text-[clamp(1rem,4vw,1.75rem)] font-semibold tracking-[-0.04em] text-[#F8F7FF]">{stat.value}</p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B7C7DA] sm:text-[9px] sm:tracking-[0.14em]">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
            animate={
              revealContent
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.98, y: 8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.72,
              delay: prefersReducedMotion ? 0 : 0.35,
              ease: "easeOut",
            }}
            className="relative"
            style={{ y: heroMediaY, scale: heroMediaScale }}
          >
            <figure className="relative aspect-[1.3] w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#101B2B] shadow-[0_30px_90px_rgba(0,0,0,0.28)] sm:aspect-[1.55] lg:aspect-[1.08]">
              <Image
                src="/images/vistas-campus-intro-poster.jpg"
                alt="VISTAS Pallavaram campus in Chennai"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, (min-width: 640px) 82vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#080B12]/95 via-[#080B12]/10 to-[#080B12]/10" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
                <span className="rounded-full border border-white/20 bg-[#080B12]/45 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm sm:text-[9px]">
                  Campus / Chennai
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/80">
                  VISTAS · PALLAVARAM
                </span>
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#7DD3FC]">Ideas into impact</p>
                  <p className="mt-2 font-display text-xl font-semibold tracking-[-0.04em] text-white sm:text-2xl">Rooted here. Building everywhere.</p>
                </div>
                <Image
                  src="/images/vistas-acm-blue-logo-transparent.png"
                  alt="VISTAS ACM Student Chapter official logo"
                  width={110}
                  height={94}
                  sizes="(min-width: 640px) 88px, 68px"
                  className="h-auto w-16 shrink-0 object-contain sm:w-[5.5rem]"
                />
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={revealContent ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          delay: prefersReducedMotion ? 0 : 0.72,
          duration: prefersReducedMotion ? 0 : 0.35,
        }}
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="font-mono text-[9px] text-[#AEBBCD] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(40,184,255,0.5)] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
