"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { domains } from "@/data/domains";
import NeuralBg from "@/components/ui/NeuralBg";
import { FadeUp } from "@/components/ui/Animated";

export default function DomainsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const active = domains[activeTab];

  return (
    <div className="bg-[#020817] text-[#f2f7ff] min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <NeuralBg opacity={0.3} />
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Domains</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Explore<br /><span className="gradient-blue">what&apos;s next.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#9aacc4] max-w-2xl leading-relaxed">
              From intelligent systems to digital experiences, explore the fields that make computing an endless space to learn and build.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-[#040d1e]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mb-2">Explore computing</p>
            <h2 className="font-heading font-semibold text-3xl text-white">Find your curiosity.</h2>
            <p className="font-body text-[#9aacc4] mt-3 max-w-xl mx-auto">
              Domains are starting points, not silos. Collaborate and combine skills to make something meaningful.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {domains.map((d, i) => (
              <FadeUp key={d.id} delay={i * 0.08}>
                <div
                  onClick={() => setActiveTab(i)}
                  className={`glass-card rounded-2xl p-7 cursor-pointer hover:-translate-y-1 transition-all duration-300 ${activeTab === i ? "border-[rgba(25,168,255,0.4)]" : ""}`}
                >
                  <span className="text-2xl block mb-4">{d.icon}</span>
                  <h3 className="font-heading font-semibold text-white mb-2">{d.name}</h3>
                  <p className="font-body text-sm text-[#9aacc4] leading-relaxed mb-4">{d.tagline}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {d.actions.map((a) => (
                      <span key={a} className="font-mono text-[9px] text-[#19a8ff] bg-[rgba(25,168,255,0.08)] px-2 py-0.5 rounded uppercase tracking-wider">{a}</span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Deep dive */}
      <section className="py-24 bg-[#020817]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mb-2">GO DEEPER / EXPLORE THE FIELD</p>
            <h2 className="font-heading font-semibold text-3xl text-white">One curiosity. Many directions.</h2>
            <p className="font-body text-[#9aacc4] mt-3">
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
                    ? "border-[#19a8ff] text-[#19a8ff] bg-[rgba(25,168,255,0.08)]"
                    : "border-[rgba(150,200,255,0.12)] text-[#9aacc4] hover:border-[rgba(25,168,255,0.3)]"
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
              className="glass-card rounded-3xl p-10 md:p-14"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div>
                  <p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-widest mb-4">{active.tagline}</p>
                  <h2 className="font-display font-black text-5xl text-white leading-[0.95] tracking-tight mb-6">{active.name}.</h2>
                  <p className="font-body text-[#9aacc4] leading-relaxed text-lg mb-8">{active.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((t) => (
                      <span key={t} className="px-4 py-2 rounded-xl border border-[rgba(25,168,255,0.2)] bg-[rgba(25,168,255,0.05)] font-mono text-[10px] text-[#9aacc4] uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="glass-card rounded-2xl p-6">
                    <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mb-3">What you can do</p>
                    <div className="flex flex-wrap gap-2">
                      {active.actions.map((a) => (
                        <span key={a} className="px-3 py-1.5 rounded-lg bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.2)] font-heading font-medium text-sm text-[#19a8ff]">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#19a8ff] animate-pulse" />
                      <p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-widest">Active at VISTAS ACM</p>
                    </div>
                    <p className="font-body text-xs text-[#6b8aaa]">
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
