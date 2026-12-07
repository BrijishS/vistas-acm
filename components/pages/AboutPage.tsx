"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { chapterInfo } from "@/data/chapter";
import { domains } from "@/data/domains";
import { teamDirectoryMembers } from "@/data/team";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

export default function AboutPage() {
  const [activePurpose, setActivePurpose] = useState(0);
  const prefersReducedMotion = useReducedMotion() === true;
  const purposeStatements = [
    {
      label: "Our Mission",
      heading: "Make learning active.",
      text: chapterInfo.mission,
    },
    {
      label: "Our Vision",
      heading: "Make ideas matter.",
      text: chapterInfo.vision,
    },
  ];

  return (
    <div className="bg-[#080B12] text-[#F8F7FF] min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp>
            <p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-6">VISTAS ACM / About</p>
          </FadeUp>
          <CreativeReveal variant="editorial" delay={0.04}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Curiosity<br /><span className="gradient-neon">makes.</span>
            </h1>
          </CreativeReveal>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#D5DEEA] max-w-2xl leading-relaxed">
              A student community where computing is explored through shared learning, ambitious ideas, and hands-on making.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#101B2B] border-y border-[rgba(200,197,213,0.06)] py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-3 gap-6">
          {[
            { value: teamDirectoryMembers.length.toString(), label: "Team Members" },
            { value: domains.length.toString(), label: "Computing Domains" },
            { value: chapterInfo.charterDate, label: "Chartered" },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-display font-black text-[clamp(1.25rem,5vw,3rem)] gradient-neon">{s.value}</p>
                <p className="font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mt-2">{s.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Learn / Make */}
      <section className="py-24 bg-[#080B12]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <FadeUp>
                <h2 className="font-display font-black text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-white mb-6">
                  Learn it.<br /><span className="gradient-neon">Make it real.</span>
                </h2>
              </FadeUp>
              <FadeUp delay={0.1}>
                <p className="font-body text-[#D5DEEA] text-lg leading-relaxed mb-8">
                  VISTAS ACM is a place to connect with people who enjoy asking questions and building useful things. We make room for learning at every level and for ideas to grow through collaboration.
                </p>
              </FadeUp>
              <div className="flex flex-col gap-4">
                {[
                  { n: "01", title: "Explore", desc: "Discover a new topic, ask a better question, and learn alongside your peers." },
                  { n: "02", title: "Make", desc: "Turn a thought into a prototype, a project, or a shared experience." },
                  { n: "03", title: "Share", desc: "Exchange what you know and make the community stronger for the next person." },
                ].map((item, i) => (
                    <CreativeReveal key={item.n} variant={i === 1 ? "image" : "panel"} delay={0.06 * i}>
                      <motion.div
                        whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                        transition={{ duration: motionDurations.fast, ease: motionEase }}
                        className="glass-card rounded-xl p-5 flex gap-4"
                      >
                      <span className="font-mono text-[#147DCC] font-bold text-sm">{item.n}</span>
                      <div>
                        <h3 className="font-heading font-semibold text-white mb-1">{item.title}</h3>
                        <p className="font-body text-sm text-[#D5DEEA] leading-relaxed">{item.desc}</p>
                      </div>
                      </motion.div>
                    </CreativeReveal>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
                <CreativeReveal variant="archive">
                  <div
                    role="group"
                    aria-label="Chapter purpose"
                    className="mb-3 flex gap-2"
                  >
                    {purposeStatements.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        aria-pressed={activePurpose === index}
                        onClick={() => setActivePurpose(index)}
                        className={`min-h-11 rounded-lg border px-4 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
                          activePurpose === index
                            ? "border-[#147DCC]/60 bg-[#147DCC]/10 text-[#7DD3FC]"
                            : "border-white/10 text-[#D5DEEA] hover:border-[#28B8FF]/40"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activePurpose}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : motionDurations.tab,
                        ease: motionEase,
                      }}
                      className="glass-card rounded-2xl p-7"
                    >
                      <span className="font-mono text-[9px] text-[#147DCC] uppercase tracking-widest block mb-3">
                        0{activePurpose + 1} / {purposeStatements[activePurpose].label}
                      </span>
                      <h3 className="font-heading font-semibold text-white text-xl mb-3">
                        {purposeStatements[activePurpose].heading}
                      </h3>
                      <p className="font-body text-[#D5DEEA] text-sm leading-relaxed">
                        {purposeStatements[activePurpose].text}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </CreativeReveal>

              <div className="grid grid-cols-2 gap-3">
                {chapterInfo.pillars.map((p, i) => (
                  <FadeUp key={p.title} delay={0.2 + i * 0.08}>
                    <div className="glass-card rounded-xl p-5">
                      <h4 className="font-heading font-semibold text-white mb-1">{p.title}</h4>
                      <p className="font-body text-[10px] text-[#D5DEEA] leading-relaxed">{p.description}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we move forward */}
      <section className="py-24 bg-[#101B2B]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-16">
            <p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-4">How We Move Forward</p>
            <h2 className="font-display font-black text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-white">
              Ideas into <span className="gradient-neon">impact.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {chapterInfo.principles.map((p, i) => (
              <FadeUp key={p.step} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 relative overflow-hidden group h-full">
                  <span className="absolute top-4 right-4 font-mono text-5xl text-white/[0.03] font-black">{p.step}</span>
                  <div className="mb-4">
                    <span className="font-mono text-[9px] text-[#147DCC] uppercase tracking-widest">{p.step} / {p.title}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-white text-lg mb-3">{p.subtitle}</h3>
                  <p className="font-body text-sm text-[#D5DEEA] leading-relaxed">{p.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#080B12] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <FadeUp>
            <h2 className="font-display font-black text-4xl text-white mb-6">
              A community built around <span className="gradient-neon">curiosity.</span>
            </h2>
            <p className="font-body text-[#D5DEEA] mb-8 leading-relaxed">Not just learning technology. Building with it.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/#membership" className="px-6 py-3 rounded-xl bg-[#147DCC] hover:bg-[#28B8FF] text-[#080B12] font-heading font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,125,204,0.4)]">
                Join the chapter ↗
              </Link>
              <Link href="/team" className="px-6 py-3 rounded-xl border border-[rgba(20,125,204,0.3)] text-[#F8F7FF] font-heading font-semibold text-sm hover:border-[#147DCC] transition-all duration-300">
                Meet the team →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
