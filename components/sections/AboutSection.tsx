"use client";

import Link from "next/link";
import { chapterInfo } from "@/data/chapter";
import { domains } from "@/data/domains";
import { teamMembers } from "@/data/team";
import { FadeUp } from "@/components/ui/Animated";

export default function AboutSection() {
  return (
    <section id="about" className="liquid-light py-28 sm:py-36 bg-[#0B0815] relative overflow-hidden">
      <div className="absolute inset-0 ambient-bg opacity-50 pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em]">01 / About</span>
          <div className="flex-1 h-px bg-[rgba(155,92,255,0.15)]" />
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-8">
                Learn it.<br />
                <span className="gradient-neon">Make it real.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="font-body text-[#C5BFD0] text-lg leading-relaxed mb-10">
                VISTAS ACM is a place to connect with people who enjoy asking
                questions and building useful things. We make room for learning
                at every level and for ideas to grow through collaboration.
              </p>
            </FadeUp>

            <div className="flex flex-col gap-4">
              {[
                { n: "01", label: "Our Mission", text: chapterInfo.mission },
                { n: "02", label: "Our Vision", text: chapterInfo.vision },
              ].map((item, i) => (
                <FadeUp key={item.n} delay={0.3 + i * 0.1}>
                  <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-[9px] text-[#9B5CFF] uppercase tracking-widest">{item.n}</span>
                      <span className="font-heading text-xs text-[#A69AB5] uppercase tracking-widest">{item.label}</span>
                    </div>
                    <p className="font-body text-[#C5BFD0] text-sm leading-relaxed">{item.text}</p>
                  </div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.5}>
              <div className="mt-8">
                <Link href="/about" className="inline-flex items-center gap-2 font-mono text-xs text-[#9B5CFF] hover:text-white transition-colors link-underline uppercase tracking-widest">
                  Read our story ↗
                </Link>
              </div>
            </FadeUp>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {chapterInfo.pillars.map((pillar, i) => (
              <FadeUp key={pillar.title} delay={i * 0.1}>
                <div className="glass-card rounded-xl p-6 aspect-square flex flex-col justify-between group cursor-default">
                  <div className="w-8 h-8 rounded-lg border border-[rgba(155,92,255,0.2)] flex items-center justify-center group-hover:border-[#9B5CFF] transition-colors duration-300">
                    <span className="font-mono text-[10px] text-[#9B5CFF]">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-xl text-white mb-1">{pillar.title}</h3>
                    <p className="font-body text-xs text-[#A69AB5] leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <FadeUp delay={0.3}>
          <div className="mt-20 grid grid-cols-3 gap-4 max-w-sm">
            {[
              { value: teamMembers.length.toString(), label: "Team Members" },
              { value: domains.length.toString(), label: "Domains" },
              { value: "∞", label: "Ideas" },
            ].map((s) => (
              <div key={s.label} className="text-center p-4 glass-card rounded-xl">
                <p className="font-display font-black text-3xl gradient-neon">{s.value}</p>
                <p className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
