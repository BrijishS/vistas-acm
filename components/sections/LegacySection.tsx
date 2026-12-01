"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { milestones } from "@/data/milestones";
import { FadeUp } from "@/components/ui/Animated";

export default function LegacySection() {
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-advance milestone highlight
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % milestones.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="legacy" className="py-28 sm:py-36 bg-[#070610] relative overflow-hidden">
      <div className="absolute inset-0 ambient-bg opacity-25 pointer-events-none" aria-hidden />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at left, rgba(155,92,255,0.06) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em]">06 / Legacy</span>
          <div className="flex-1 h-px bg-[rgba(155,92,255,0.15)]" />
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: headline */}
          <div>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6">
                ACM<br /><span className="gradient-neon">Legacy.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-body text-[#C5BFD0] text-lg leading-relaxed mb-10">
                A journey of innovation. Tracing the milestones that define our chapter from its founding to today.
              </p>
            </FadeUp>

            {/* Active milestone detail */}
            <FadeUp delay={0.3}>
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl p-7"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(155,92,255,0.1)] border border-[rgba(155,92,255,0.3)] flex items-center justify-center">
                    <span className="text-[#9B5CFF] text-sm">{milestones[activeIdx].icon}</span>
                  </div>
                  <span className="font-mono text-xs text-[#9B5CFF] uppercase tracking-widest">
                    {milestones[activeIdx].year}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-white text-xl mb-3">
                  {milestones[activeIdx].title}
                </h3>
                <p className="font-body text-[#C5BFD0] text-sm leading-relaxed">
                  {milestones[activeIdx].description}
                </p>
              </motion.div>
            </FadeUp>
          </div>

          {/* Right: milestone selector */}
          <div>
            <FadeUp delay={0.2}>
              <div className="flex flex-col gap-7">
                {milestones.map((m, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    className="group flex items-start gap-5 text-left"
                  >
                    <span className={`min-w-20 pt-1 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                      activeIdx === i ? "text-[#9B5CFF]" : "text-[#A69AB5] group-hover:text-[#C5BFD0]"
                    }`}>
                      {m.year}
                    </span>
                    <span className={`font-heading text-sm font-medium leading-relaxed transition-colors ${
                      activeIdx === i ? "text-white" : "text-[#C5BFD0] group-hover:text-white"
                    }`}>
                      {m.title}
                    </span>
                  </button>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
