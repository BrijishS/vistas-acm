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
  const heroLogoY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 30]);
  const heroLogoScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 0.94]);

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col justify-start overflow-hidden bg-[#080B12]">
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-24 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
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
              className="flex items-center gap-3 mb-7"
            >
              <div className="w-7 h-px bg-[#28B8FF]" />
              <span className="font-mono text-[8px] text-[#A7DFFF] uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.38em]">
                VISTAS ACM · STUDENT CHAPTER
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
              className="font-display font-black text-[clamp(2.5rem,8vw,3.8rem)] lg:text-[clamp(3rem,6.8vw,6.5rem)] leading-[0.9] tracking-[-0.06em] text-white mb-7"
            >
              BREAK
              <br />
              THE <span className="gradient-neon">ORDINARY.</span>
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
              className="font-body text-base sm:text-lg text-[#D8D2DF] leading-relaxed max-w-xl mb-9"
            >
              A student-led computing community where curiosity becomes collaboration
              and ideas move into practice.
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#28B8FF] hover:bg-[#7DD3FC] text-[#07111F] font-heading font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_24px_rgba(40,184,255,0.24)] hover:-translate-y-0.5"
              >
                Explore the chapter <span aria-hidden>↗</span>
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[rgba(200,197,213,0.2)] text-[#F8F7FF] font-heading font-semibold text-sm hover:border-[#28B8FF] hover:bg-[rgba(40,184,255,0.05)] transition-all duration-300"
              >
                Discover Events <span className="text-[#28B8FF]" aria-hidden>→</span>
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
              className="mt-12 pt-6 grid grid-cols-3 gap-5 max-w-lg"
            >
              {[
                { value: teamDirectoryMembers.length.toString().padStart(2, "0"), label: "Team members" },
                { value: domains.length.toString().padStart(2, "0"), label: "Tech domains" },
                { value: chapterInfo.charterDate, label: "Chartered" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-[clamp(1rem,4vw,1.875rem)] text-[#F8F7FF]">{stat.value}</p>
                  <p className="font-mono text-[9px] sm:text-[10px] text-[#B7C7DA] uppercase tracking-[0.12em] mt-1">{stat.label}</p>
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
            className="relative hidden lg:flex"
            style={{ y: heroLogoY, scale: heroLogoScale }}
          >
            <div className="relative flex min-h-[280px] w-full items-center justify-center lg:min-h-[340px]">
              <div
                className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#147DCC]/[0.07] blur-[64px]"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col items-center text-center">
                <Image
                  src="/images/vistas-acm-blue-logo-transparent.png"
                  alt="VISTAS ACM Student Chapter official logo"
                  width={442}
                  height={374}
                  sizes="(min-width: 1280px) 192px, 176px"
                  priority
                  className="h-auto w-44 object-contain xl:w-48"
                />
                <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.32em] text-[#A7DFFF]">
                  Ideas into impact
                </p>
              </div>
            </div>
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
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] text-[#AEBBCD] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(40,184,255,0.5)] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
