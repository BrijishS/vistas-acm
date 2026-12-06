"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { domains } from "@/data/domains";
import { FadeUp } from "@/components/ui/Animated";

const domainMarks: Record<string, string> = {
  "ai-ml": "AI",
  cybersecurity: "SC",
  "web-dev": "WD",
  "data-science": "DS",
  "cloud-computing": "CL",
  "emerging-tech": "ET",
};

export default function DomainsSection() {
  const [active, setActive] = useState(0);
  const activeDomain = domains[active];

  return (
    <section id="domains" className="py-28 sm:py-36 bg-[#080B12] relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em]">02 / Domains</span>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6">
                Find your<br /><span className="gradient-neon">curiosity.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-body text-[#D5DEEA] text-lg leading-relaxed mb-10">
                Computing is a wide world. Explore the areas that spark questions and invite experimentation.
              </p>
            </FadeUp>

            {/* Domain selector grid (3×2) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {domains.map((d, i) => (
                <FadeUp key={d.id} delay={0.1 + i * 0.06}>
                  <button
                    onClick={() => setActive(i)}
                    className={`w-full flex flex-col items-start gap-2 px-4 py-4 rounded-xl text-left transition-all duration-300 border ${
                      active === i
                        ? "border-[rgba(20,125,204,0.5)] bg-[rgba(20,125,204,0.08)]"
                        : "border-transparent hover:border-[rgba(20,125,204,0.2)] hover:bg-[rgba(20,125,204,0.03)]"
                    }`}
                  >
                    <span aria-hidden="true" className="font-mono text-[10px] font-semibold tracking-wider text-[#7DD3FC]">
                      {domainMarks[d.slug] || d.icon}
                    </span>
                    <span className={`font-heading font-medium text-xs leading-tight transition-colors ${active === i ? "text-white" : "text-[#D5DEEA]"}`}>
                      {d.name}
                    </span>
                    {active === i && (
                      <div className="flex flex-wrap gap-1">
                        {d.actions.map((a) => (
                          <span key={a} className="font-mono text-[8px] text-[#147DCC] uppercase tracking-wider">{a}</span>
                        ))}
                      </div>
                    )}
                  </button>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.6}>
              <div className="mt-8">
                <Link href="/domains" className="inline-flex items-center gap-2 font-mono text-xs text-[#147DCC] hover:text-white transition-colors link-underline uppercase tracking-widest">
                  Explore all domains ↗
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* Right: active domain detail */}
          <div className="lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="glass-card rounded-2xl p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.2)] flex items-center justify-center font-mono text-lg font-semibold tracking-wider text-[#7DD3FC]">
                    <span aria-hidden="true">
                      {domainMarks[activeDomain.slug] || activeDomain.icon}
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-[#147DCC] uppercase tracking-widest mb-1">{activeDomain.tagline}</p>
                    <h3 className="font-heading font-semibold text-white text-lg leading-tight">{activeDomain.name}</h3>
                  </div>
                </div>

                <p className="font-body text-[#D5DEEA] text-sm leading-relaxed mb-6">{activeDomain.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {activeDomain.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-[rgba(20,125,204,0.08)] border border-[rgba(20,125,204,0.15)] font-mono text-[10px] text-[#D5DEEA] uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-5 border-t border-[rgba(20,125,204,0.1)]">
                  {activeDomain.actions.map((a) => (
                    <span key={a} className="px-4 py-2 rounded-lg bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.2)] font-heading font-medium text-sm text-[#147DCC]">
                      {a}
                    </span>
                  ))}
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#147DCC] animate-pulse" />
                    <span className="font-mono text-[9px] text-[#147DCC] uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
