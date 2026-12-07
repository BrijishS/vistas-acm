"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { domains } from "@/data/domains";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

export default function DomainsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const prefersReducedMotion = useReducedMotion() === true;
  const active = domains[activeTab];

  return (
    <div className="bg-[#080B12] text-[#F8F7FF] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Domains</p></FadeUp>
          <CreativeReveal variant="editorial" delay={0.04}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Explore<br /><span className="gradient-neon">what&apos;s next.</span>
            </h1>
          </CreativeReveal>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#D5DEEA] max-w-2xl leading-relaxed">
              From intelligent systems to digital experiences, explore the fields that make computing an endless space to learn and build.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 sm:py-24 bg-[#101B2B] border-y border-[rgba(200,197,213,0.06)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-14">
            <p className="font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-2">Explore computing</p>
            <h2 className="font-heading font-semibold text-3xl text-white">Find your curiosity.</h2>
            <p className="font-body text-[#D5DEEA] mt-3 max-w-xl mx-auto">
              Domains are starting points, not silos. Collaborate and combine skills to make something meaningful.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {domains.map((d, i) => (
              <CreativeReveal key={d.id} variant={i % 2 === 0 ? "panel" : "image"} delay={Math.min(i * 0.035, 0.14)}>
                <motion.button
                  type="button"
                  onClick={() => setActiveTab(i)}
                  aria-pressed={activeTab === i}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  className={`glass-card rounded-2xl p-6 sm:p-7 w-full min-h-[220px] text-left cursor-pointer transition-colors duration-300 ${activeTab === i ? "border-[rgba(20,125,204,0.5)] bg-[#1A1230]" : ""}`}
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(20,125,204,0.25)] bg-[rgba(20,125,204,0.1)] font-mono text-lg text-[#7DD3FC]">{d.icon}</span>
                    <span className="font-mono text-[9px] text-[#7d93ad] tracking-widest">{String(d.id).padStart(2, "0")} / {String(domains.length).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-white mb-2 leading-snug">{d.name}</h3>
                  <p className="font-mono text-[9px] text-[#9eb0c7] leading-relaxed tracking-[0.12em] mb-4">{d.tagline}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {d.actions.map((a) => (
                      <span key={a} className="font-mono text-[9px] text-[#7DD3FC] bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.15)] px-2.5 py-1 rounded-md uppercase tracking-wider">{a}</span>
                    ))}
                  </div>
                </motion.button>
              </CreativeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep dive */}
      <section className="py-20 sm:py-28 bg-[#080B12]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <p className="font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-2">GO DEEPER / EXPLORE THE FIELD</p>
            <h2 className="font-heading font-semibold text-3xl text-white">One curiosity. Many directions.</h2>
            <p className="font-body text-[#D5DEEA] mt-3">
              Choose an area to explore what you can learn, experiment with, and build at VISTAS ACM.
            </p>
          </FadeUp>

          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {domains.map((d, i) => (
              <button
                key={d.id}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border font-mono text-[10px] uppercase tracking-widest transition-all duration-200 ${
                  activeTab === i
                    ? "border-[#147DCC] text-[#147DCC] bg-[rgba(20,125,204,0.08)]"
                    : "border-[rgba(200,197,213,0.12)] text-[#D5DEEA] hover:border-[rgba(20,125,204,0.3)]"
                }`}
              >
                <span>{d.icon}</span>{d.shortName}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, clipPath: "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12, clipPath: "inset(0 0 0 100%)" }}
              transition={{
                duration: prefersReducedMotion ? 0 : motionDurations.page,
                ease: motionEase,
              }}
              className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div>
                  <p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-widest mb-4">{active.tagline}</p>
                  <h2 className="font-display font-black text-5xl text-white leading-[0.95] tracking-tight mb-6">{active.name}.</h2>
                  <p className="font-body text-[#D5DEEA] leading-relaxed text-lg mb-8">{active.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((t) => (
                      <span key={t} className="px-4 py-2 rounded-xl border border-[rgba(20,125,204,0.2)] bg-[rgba(20,125,204,0.05)] font-mono text-[10px] text-[#D5DEEA] uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="glass-card rounded-2xl p-6">
                    <p className="font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-3">What you can do</p>
                    <div className="flex flex-wrap gap-2">
                      {active.actions.map((a) => (
                        <span key={a} className="px-3 py-1.5 rounded-lg bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.2)] font-heading font-medium text-sm text-[#147DCC]">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#147DCC] animate-pulse" />
                      <p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-widest">Active at VISTAS ACM</p>
                    </div>
                    <p className="font-body text-xs text-[#AEBBCD]">
                      This domain is active within the chapter. Connect with like-minded members through our community.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
