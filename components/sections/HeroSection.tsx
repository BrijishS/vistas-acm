"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AtmosphericBg from "@/components/ui/AtmosphericBg";
import { domains } from "@/data/domains";
import { teamMembers } from "@/data/team";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#070610]">
      <AtmosphericBg opacity={0.5} />
      <div className="hero-volumetric-light" aria-hidden="true" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(139,53,255,0.08) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="flex items-center gap-3 mb-7"
            >
              <div className="w-7 h-px bg-[#9B5CFF]" />
              <span className="font-mono text-[10px] text-[#C4A3FF] uppercase tracking-[0.38em] sm:tracking-[0.5em]">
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#9B5CFF] hover:bg-[#EA2FFF] text-[#070610] font-heading font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_24px_rgba(155,92,255,0.25)] hover:-translate-y-0.5"
              >
                Explore the chapter <span aria-hidden>↗</span>
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[rgba(198,190,211,0.2)] text-[#F6F3FA] font-heading font-semibold text-sm hover:border-[#9B5CFF] hover:bg-[rgba(155,92,255,0.05)] transition-all duration-300"
              >
                Discover Events <span className="text-[#9B5CFF]" aria-hidden>→</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              className="mt-12 pt-6 border-t border-[rgba(198,190,211,0.12)] grid grid-cols-3 gap-5 max-w-lg"
            >
              {[
                { value: teamMembers.length.toString().padStart(2, "0"), label: "Team members" },
                { value: domains.length.toString().padStart(2, "0"), label: "Tech domains" },
                { value: "∞", label: "Ways to contribute" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-2xl sm:text-3xl text-[#F6F3FA]">{stat.value}</p>
                  <p className="font-mono text-[9px] sm:text-[10px] text-[#C8C1D2] uppercase tracking-[0.12em] mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
            className="relative hidden lg:block"
            aria-hidden="true"
          >
            <div className="relative flex aspect-square max-h-[500px] items-center justify-center overflow-hidden">
              <div className="absolute inset-[12%] rounded-full bg-[#8B35FF]/20 blur-[90px]" />
              <div className="absolute inset-[24%] rounded-full bg-[#E600FF]/15 blur-[75px]" />
              <div className="absolute inset-[34%] rounded-full bg-[#C4A3FF]/10 blur-[45px]" />
              <div className="relative max-w-sm px-8 py-12 text-center">
                <p className="font-mono text-[9px] uppercase tracking-[0.32em] text-[#C8C1D2]">Ideas into impact</p>
                <p className="mt-8 font-display text-4xl font-semibold leading-tight text-white">Make it matter.</p>
                <p className="mt-3 font-body text-sm text-[#D8D2DF]">Learn · Explore · Create</p>
                <p className="mt-12 font-mono text-[9px] tracking-[0.28em] text-[#C4A3FF]">NEON / SYNDICATE</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(155,92,255,0.5)] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
