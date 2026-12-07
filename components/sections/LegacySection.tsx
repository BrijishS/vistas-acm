import { milestones } from "@/data/milestones";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import Link from "next/link";

export default function LegacySection() {
  return (
    <section id="chapter-journey" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <FadeUp>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.35em] text-[#147DCC]">
            Our chapter / milestones
          </p>
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-[clamp(2.3rem,6vw,4.2rem)] font-bold leading-[0.98] tracking-tight text-[#F8F7FF]">
              A chapter in<br />
              <span className="gradient-neon">the making.</span>
            </h2>
            <p className="max-w-md font-body text-sm leading-relaxed text-[#D5DEEA]">
              A concise record of verified milestones in the VISTAS ACM
              Student Chapter&apos;s journey.
            </p>
          </div>
        </FadeUp>

        <div className="relative grid gap-x-12 md:grid-cols-2">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-gradient-to-r from-[#28B8FF]/60 via-white/10 to-[#28B8FF]/60 md:block" />
          {milestones.map((milestone, index) => (
            <CreativeReveal key={`${milestone.year}-${milestone.title}`} variant="archive" delay={Math.min(index * 0.045, 0.14)}>
              <article className="relative border-t border-white/[0.1] pt-6 md:border-t-0 md:pt-0">
                <div className="relative z-10 mb-6 flex items-center justify-between md:justify-start md:gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC]">{milestone.year}</span>
                  <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full border border-[#28B8FF]/50 bg-[#080B12] font-mono text-sm text-[#7DD3FC]">{milestone.icon}</span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-[#F8F7FF]">{milestone.title}</h3>
                <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-[#D5DEEA]">{milestone.description}</p>
              </article>
            </CreativeReveal>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
            <Link
              href="/legacy"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#147DCC] transition-colors hover:text-[#F8F7FF]"
            >
              Explore the ACM timeline <span aria-hidden>→</span>
            </Link>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5DEEA] transition-colors hover:text-[#F8F7FF]"
            >
              View activity reports <span aria-hidden>→</span>
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
