"use client";

import Link from "next/link";
import { chapterInfo } from "@/data/chapter";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section-deep-blend--bottom relative overflow-hidden pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <FadeUp className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC] sm:text-[10px] sm:tracking-[0.34em]">
            01 / About the chapter
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#AEBBCD] sm:text-[9px] sm:tracking-[0.16em]">
            {chapterInfo.location} · Chartered {chapterInfo.charterDate}
          </span>
        </FadeUp>

        <div className="grid items-end gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <CreativeReveal variant="editorial" delay={0.04}>
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.06em] text-white">
              Curiosity,
              <br />
              <span className="gradient-neon">made practical.</span>
            </h2>
          </CreativeReveal>

          <FadeUp delay={0.16}>
            <div className="max-w-xl lg:pb-1">
              <p className="font-body text-base leading-relaxed text-[#D5DEEA] sm:text-lg">
                VISTAS ACM brings students together to explore computing,
                develop practical skills, and share what they learn.
              </p>
              <Link
                href="/about"
                className="link-underline mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC] transition-colors hover:text-white sm:text-xs"
              >
                Read our story <span aria-hidden>↗</span>
              </Link>
            </div>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-12 border-t border-white/[0.12] pt-8 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
              Our mission / vision
            </p>
            <div className="border-y border-white/[0.12]">
              {[
                { n: "01", label: "Mission", text: chapterInfo.mission },
                { n: "02", label: "Vision", text: chapterInfo.vision },
              ].map((item, index) => (
                <CreativeReveal
                  key={item.n}
                  variant={index === 0 ? "panel" : "archive"}
                  delay={0.04 * index}
                >
                  <div className="grid gap-3 border-b border-white/[0.1] py-5 last:border-b-0 sm:grid-cols-[120px_1fr] sm:gap-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] text-[#7DD3FC]">
                        {item.n}
                      </span>
                      <h3 className="font-heading text-sm font-semibold text-white">
                        {item.label}
                      </h3>
                    </div>
                    <p className="font-body text-sm leading-relaxed text-[#D5DEEA]">
                      {item.text}
                    </p>
                  </div>
                </CreativeReveal>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
              Chapter pillars
            </p>
            <ol className="border-y border-white/[0.12]">
              {chapterInfo.pillars.map((pillar, index) => (
                <CreativeReveal
                  key={pillar.title}
                  variant={index % 2 === 0 ? "image" : "panel"}
                  delay={Math.min(index * 0.04, 0.12)}
                >
                  <li className="grid grid-cols-[36px_1fr] gap-3 border-b border-white/[0.1] py-4 last:border-b-0 sm:grid-cols-[48px_1fr] sm:gap-5">
                    <span className="pt-1 font-mono text-[9px] text-[#7DD3FC]">
                      0{index + 1}
                    </span>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="font-heading text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="max-w-sm font-body text-xs leading-relaxed text-[#AEBBCD]">
                        {pillar.description}
                      </p>
                    </div>
                  </li>
                </CreativeReveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
