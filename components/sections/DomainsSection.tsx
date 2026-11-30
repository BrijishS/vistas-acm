"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { domains } from "@/data/domains";
import { FadeUp } from "@/components/ui/Animated";

export default function DomainsSection() {
  const [active, setActive] = useState(0);
  const activeDomain = domains[active];

  return (
    <section id="domains" className="py-28 sm:py-36 bg-[#020817] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em]">02 / Domains</span>
          <div className="flex-1 h-px bg-[rgba(25,168,255,0.15)]" />
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6">
                Find your<br /><span className="gradient-blue">curiosity.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="font-body text-[#9aacc4] text-lg leading-relaxed mb-10">
                Computing is a wide world. Explore the areas that spark questions
                and invite experimentation. Domains are starting points, not silos.
              </p>
            </FadeUp>

            <ul className="flex flex-col gap-1">
              {domains.map((d, i) => (
                <FadeUp key={d.id} delay={0.1 + i * 0.08}>
                  <button
                    onClick={() => setActive(i)}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-300 group border ${
                      active === i
                        ? "border-[rgba(25,168,255,0.4)] bg-[rgba(25,168,255,0.06)]"
                        : "border-transparent hover:border-[rgba(25,168,255,0.15)] hover:bg-[rgba(25,168,255,0.03)]"
                    }`}
                  >
                    <span className={`font-mono text-lg transition-colors ${active === i ? "text-[#19a8ff]" : "text-[#6b8aaa]"}`}>
                      {d.icon}
                    </span>
                    <div className="flex-1">
                      <span className={`font-heading font-medium text-sm transition-colors ${active === i ? "text-white" : "text-[#9aacc4]"}`}>
                        {d.name}
                      </span>
                      <div className={`font-mono text-[9px] uppercase tracking-widest mt-0.5 transition-colors ${active === i ? "text-[#19a8ff]" : "text-[#6b8aaa]"}`}>
                        {d.actions.join(" / ")}
                      </div>
                    </div>
                    {active === i && <span className="text-[#19a8ff] text-xs">→</span>}
                  </button>
                </FadeUp>
              ))}
            </ul>

            <FadeUp delay={0.6}>
              <div className="mt-8">
                <Link href="/domains" className="inline-flex items-center gap-2 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors link-underline uppercase tracking-widest">
                  All domains ↗
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* Domain detail panel */}
          <div className="lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="glass-card rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{activeDomain.icon}</span>
                  <div>
                    <p className="font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest">{activeDomain.tagline}</p>
                    <h3 className="font-heading font-semibold text-white text-lg">{activeDomain.name}</h3>
                  </div>
                </div>
                <p className="font-body text-[#9aacc4] text-sm leading-relaxed mb-8">{activeDomain.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeDomain.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-[rgba(25,168,255,0.08)] border border-[rgba(25,168,255,0.15)] font-mono text-[10px] text-[#9aacc4] uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="h-px w-full bg-gradient-to-r from-[rgba(25,168,255,0.4)] via-[rgba(8,123,255,0.2)] to-transparent" />
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#19a8ff] animate-pulse" />
                  <span className="font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest">Active at VISTAS ACM</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
