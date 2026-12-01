"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { domains } from "@/data/domains";
import AtmosphericBg from "@/components/ui/AtmosphericBg";
import { FadeUp } from "@/components/ui/Animated";

export default function DomainsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const active = domains[activeTab];

  return (
    <div className="bg-[#070610] text-[#F6F3FA] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <AtmosphericBg opacity={0.45} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Domains</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Explore<br /><span className="gradient-neon">what&apos;s next.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#C5BFD0] max-w-2xl leading-relaxed">
              From intelligent systems to digital experiences, explore the fields that make computing an endless space to learn and build.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 sm:py-24 bg-[#0B0815] border-y border-[rgba(198,190,211,0.06)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-14">
            <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest mb-2">Explore computing</p>
            <h2 className="font-heading font-semibold text-3xl text-white">Find your curiosity.</h2>
            <p className="font-body text-[#C5BFD0] mt-3 max-w-xl mx-auto">
              Domains are starting points, not silos. Collaborate and combine skills to make something meaningful.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {domains.map((d, i) => (
              <FadeUp key={d.id} delay={i * 0.08}>
                <button
                  type="button"
                  onClick={() => setActiveTab(i)}
                  aria-pressed={activeTab === i}
                  className={`glass-card rounded-2xl p-6 sm:p-7 w-full min-h-[220px] text-left cursor-pointer hover:-translate-y-1 transition-all duration-300 ${activeTab === i ? "border-[rgba(155,92,255,0.5)] bg-[#1A1230]" : ""}`}
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(155,92,255,0.25)] bg-[rgba(155,92,255,0.1)] font-mono text-lg text-[#C4A3FF]">{d.icon}</span>
                    <span className="font-mono text-[9px] text-[#7d93ad] tracking-widest">{String(d.id).padStart(2, "0")} / {String(domains.length).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-white mb-2 leading-snug">{d.name}</h3>
                  <p className="font-mono text-[9px] text-[#9eb0c7] leading-relaxed tracking-[0.12em] mb-4">{d.tagline}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {d.actions.map((a) => (
                      <span key={a} className="font-mono text-[9px] text-[#C4A3FF] bg-[rgba(155,92,255,0.1)] border border-[rgba(155,92,255,0.15)] px-2.5 py-1 rounded-md uppercase tracking-wider">{a}</span>
                    ))}
                  </div>
                </button>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Deep dive */}
      <section className="py-20 sm:py-28 bg-[#070610]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest mb-2">GO DEEPER / EXPLORE THE FIELD</p>
            <h2 className="font-heading font-semibold text-3xl text-white">One curiosity. Many directions.</h2>
            <p className="font-body text-[#C5BFD0] mt-3">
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
                    ? "border-[#9B5CFF] text-[#9B5CFF] bg-[rgba(155,92,255,0.08)]"
                    : "border-[rgba(198,190,211,0.12)] text-[#C5BFD0] hover:border-[rgba(155,92,255,0.3)]"
                }`}
              >
                <span>{d.icon}</span>{d.shortName}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div>
                  <p className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-widest mb-4">{active.tagline}</p>
                  <h2 className="font-display font-black text-5xl text-white leading-[0.95] tracking-tight mb-6">{active.name}.</h2>
                  <p className="font-body text-[#C5BFD0] leading-relaxed text-lg mb-8">{active.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((t) => (
                      <span key={t} className="px-4 py-2 rounded-xl border border-[rgba(155,92,255,0.2)] bg-[rgba(155,92,255,0.05)] font-mono text-[10px] text-[#C5BFD0] uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="glass-card rounded-2xl p-6">
                    <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest mb-3">What you can do</p>
                    <div className="flex flex-wrap gap-2">
                      {active.actions.map((a) => (
                        <span key={a} className="px-3 py-1.5 rounded-lg bg-[rgba(155,92,255,0.1)] border border-[rgba(155,92,255,0.2)] font-heading font-medium text-sm text-[#9B5CFF]">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#9B5CFF] animate-pulse" />
                      <p className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-widest">Active at VISTAS ACM</p>
                    </div>
                    <p className="font-body text-xs text-[#A69AB5]">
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
