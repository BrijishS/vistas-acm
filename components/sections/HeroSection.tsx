"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { domains } from "@/data/domains";
import { teamDirectoryMembers } from "@/data/team";
import { chapterInfo } from "@/data/chapter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#070610]">
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="flex items-center gap-3 mb-7"
            >
              <Image
                src="/images/vistas-acm-blue-logo.jpg"
                alt=""
                width={500}
                height={500}
                sizes="40px"
                className="h-10 w-auto mix-blend-screen object-contain lg:hidden"
              />
              <div className="w-7 h-px bg-[#28B8FF]" />
              <span className="font-mono text-[8px] text-[#A7DFFF] uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.38em]">
                VISTAS ACM · STUDENT CHAPTER
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
              className="font-display font-black text-[clamp(2.5rem,8vw,3.8rem)] lg:text-[clamp(3rem,6.8vw,6.5rem)] leading-[0.9] tracking-[-0.06em] text-white mb-7"
            >
              BREAK
              <br />
              THE <span className="gradient-neon">ORDINARY.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
              className="font-body text-base sm:text-lg text-[#D8D2DF] leading-relaxed max-w-xl mb-9"
            >
              A student-led computing community where curiosity becomes collaboration
              and ideas move into practice.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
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
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              className="mt-12 pt-6 grid grid-cols-3 gap-5 max-w-lg"
            >
              {[
                { value: teamDirectoryMembers.length.toString().padStart(2, "0"), label: "Team members" },
                { value: domains.length.toString().padStart(2, "0"), label: "Tech domains" },
                { value: chapterInfo.charterDate, label: "Chartered" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-[clamp(1rem,4vw,1.875rem)] text-[#F8F7FF]">{stat.value}</p>
                  <p className="font-mono text-[9px] sm:text-[10px] text-[#C8C1D2] uppercase tracking-[0.12em] mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
            className="relative hidden lg:flex"
          >
            <div className="relative flex aspect-square max-h-[500px] items-center justify-center overflow-hidden">
              <div className="absolute inset-[12%] rounded-full bg-[#147DCC]/20 blur-[90px]" aria-hidden="true" />
              <div className="absolute inset-[24%] rounded-full bg-[#28B8FF]/15 blur-[75px]" aria-hidden="true" />
              <div className="absolute inset-[34%] rounded-full bg-[#7DD3FC]/10 blur-[45px]" aria-hidden="true" />
              <div className="hero-logo-orbit hero-logo-orbit-outer" aria-hidden="true" />
              <div className="hero-logo-orbit hero-logo-orbit-inner" aria-hidden="true" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <Image
                  src="/images/vistas-acm-blue-logo.jpg"
                  alt="VISTAS ACM Student Chapter official logo"
                  width={500}
                  height={500}
                  sizes="(min-width: 1280px) 224px, 192px"
                  priority
                  className="h-auto w-48 mix-blend-screen object-contain xl:w-56"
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
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(40,184,255,0.5)] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
