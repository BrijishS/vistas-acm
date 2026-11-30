"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { milestones } from "@/data/milestones";
import { FadeUp } from "@/components/ui/Animated";

export default function LegacySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-advance milestone highlight
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % milestones.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="legacy" className="py-28 sm:py-36 bg-[#020817] relative overflow-hidden">
      {/* Horizontal grid lines */}
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" aria-hidden />
      {/* Radial glow left */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at left, rgba(25,168,255,0.06) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em]">06 / Legacy</span>
          <div className="flex-1 h-px bg-[rgba(25,168,255,0.15)]" />
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: headline */}
          <div>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6">
                ACM<br /><span className="gradient-blue">Legacy.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-body text-[#9aacc4] text-lg leading-relaxed mb-10">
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
                  <div className="w-10 h-10 rounded-xl bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.3)] flex items-center justify-center">
                    <span className="text-[#19a8ff] text-sm">{milestones[activeIdx].icon}</span>
                  </div>
                  <span className="font-mono text-xs text-[#19a8ff] uppercase tracking-widest">
                    {milestones[activeIdx].year}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-white text-xl mb-3">
                  {milestones[activeIdx].title}
                </h3>
                <p className="font-body text-[#9aacc4] text-sm leading-relaxed">
                  {milestones[activeIdx].description}
                </p>
              </motion.div>
            </FadeUp>
          </div>

          {/* Right: horizontal timeline */}
          <div>
            <FadeUp delay={0.2}>
              <div ref={trackRef} className="relative">
                {/* Horizontal line */}
                <div className="absolute top-6 left-0 right-0 h-px bg-[rgba(25,168,255,0.15)]" />
                {/* Animated progress line */}
                <motion.div
                  className="absolute top-6 left-0 h-px bg-gradient-to-r from-[#19a8ff] to-[#087bff]"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                />

                {/* Milestone nodes */}
                <div className="flex justify-between relative">
                  {milestones.map((m, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      className="flex flex-col items-center gap-4 group"
                    >
                      {/* Node dot */}
                      <motion.div
                        animate={{
                          scale: activeIdx === i ? 1.4 : 1,
                          boxShadow: activeIdx === i
                            ? "0 0 16px rgba(25,168,255,0.6)"
                            : "0 0 0px transparent",
                        }}
                        transition={{ duration: 0.3 }}
                        className={`w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
                          activeIdx === i
                            ? "bg-[#19a8ff] border-[#19a8ff]"
                            : "bg-[#020817] border-[rgba(25,168,255,0.4)] group-hover:border-[#19a8ff]"
                        }`}
                      />
                      {/* Year label */}
                      <span className={`font-mono text-[9px] uppercase tracking-widest whitespace-nowrap transition-colors ${
                        activeIdx === i ? "text-[#19a8ff]" : "text-[#6b8aaa] group-hover:text-[#9aacc4]"
                      }`}>
                        {m.year}
                      </span>
                      {/* Title */}
                      <div className={`glass-card rounded-xl p-3 max-w-[120px] text-center transition-all duration-300 ${
                        activeIdx === i ? "border-[rgba(25,168,255,0.4)]" : ""
                      }`}>
                        <p className="font-heading text-[10px] font-semibold text-white leading-tight">{m.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dot indicators */}
              <div className="flex justify-center gap-2 mt-10">
                {milestones.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    className={`rounded-full transition-all duration-300 ${
                      activeIdx === i
                        ? "w-6 h-1.5 bg-[#19a8ff]"
                        : "w-1.5 h-1.5 bg-[rgba(25,168,255,0.3)] hover:bg-[rgba(25,168,255,0.5)]"
                    }`}
                  />
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
