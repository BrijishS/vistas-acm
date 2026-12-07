"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { chapterInfo } from "@/data/chapter";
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
      <section className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.85fr)] lg:gap-16">
          <div>
            <FadeUp>
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-[#7DD3FC]">VISTAS ACM / About</p>
            </FadeUp>
            <CreativeReveal variant="editorial" delay={0.04}>
              <h1 className="mb-6 font-display text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-[0.87] tracking-[-0.07em] text-white">
                Curious
                <span className="block text-[#28B8FF]">by design.</span>
              </h1>
            </CreativeReveal>
            <FadeUp delay={0.2}>
              <p className="max-w-xl font-body text-lg leading-relaxed text-[#D5DEEA] sm:text-xl">
                VISTAS ACM brings students together to explore computing, build practical skills, and share what they learn.
              </p>
            </FadeUp>
            <FadeUp delay={0.28}>
              <div className="mt-9 grid max-w-xl grid-cols-[1fr_auto] items-end gap-4 border-t border-white/[0.12] pt-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#AEBBCD]">A student chapter at</p>
                  <p className="mt-2 max-w-sm font-heading text-sm font-semibold leading-relaxed text-white sm:text-base">
                    {chapterInfo.institution}
                  </p>
                  <p className="mt-1 font-body text-sm text-[#B7C7DA]">{chapterInfo.location}</p>
                </div>
                <p className="pb-1 text-right font-mono text-[9px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                  Chartered<br />{chapterInfo.charterDate}
                </p>
              </div>
            </FadeUp>
          </div>
          <FadeUp delay={0.16}>
            <figure className="relative isolate overflow-hidden bg-[#101B2B]">
              <div className="relative aspect-[1.16] sm:aspect-[1.45] lg:aspect-[0.94]">
                <Image
                  src="/images/vistas-campus-intro-poster.jpg"
                  alt="VISTAS campus in Pallavaram, Chennai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/10 to-transparent" />
                <div aria-hidden="true" className="absolute inset-x-5 top-5 h-px bg-white/40 sm:inset-x-7 sm:top-7" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 sm:p-7">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">Our home / Chennai</p>
                    <p className="mt-2 font-display text-xl font-semibold tracking-[-0.035em] text-white sm:text-2xl">VISTAS · Pallavaram</p>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.15em] text-white/75">VISTAS ACM</span>
                </figcaption>
              </div>
            </figure>
          </FadeUp>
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
                        className="flex items-start gap-4 border-l border-white/10 py-2 pl-4 transition-colors hover:border-[#7DD3FC]/50"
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

              <div className="grid grid-cols-2 gap-x-6 gap-y-8">
                {chapterInfo.pillars.map((p, i) => (
                  <FadeUp key={p.title} delay={0.2 + i * 0.08}>
                    <div className="min-w-0">
                      <h4 className="font-heading font-semibold text-white mb-1">{p.title}</h4>
                      <p className="font-body text-xs text-[#D5DEEA] leading-relaxed">{p.description}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we move forward */}
      <section className="section-deep-blend py-24">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-16">
            <p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-4">How We Move Forward</p>
            <h2 className="font-display font-black text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-white">
              Ideas into <span className="gradient-neon">impact.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {chapterInfo.principles.map((p, i) => (
              <FadeUp key={p.step} delay={i * 0.1}>
                <article className="h-full border-t border-white/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                    {p.step} / {p.title}
                  </p>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-white">{p.subtitle}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-[#D5DEEA]">{p.description}</p>
                </article>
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
