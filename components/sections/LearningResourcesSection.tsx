import Link from "next/link";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";

export default function LearningResourcesSection() {
  return (
    <section id="learning-resources" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.35em] text-[#147DCC]">
            Learn / Explore / Share
          </p>
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[0.98] tracking-tight text-[#F8F7FF]">
              Keep learning<br />
              <span className="gradient-neon">beyond the classroom.</span>
            </h2>
            <p className="max-w-md font-body text-sm leading-relaxed text-[#D5DEEA]">
              Start with trusted ACM research, then find chapter learning
              opportunities as they are confirmed and published.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-4 md:grid-cols-2">
          <CreativeReveal variant="panel" delay={0.04}>
            <a
              href="https://dl.acm.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-48 flex-col justify-between rounded-2xl border border-[rgba(200,197,213,0.12)] bg-white/[0.02] p-7 transition-colors hover:border-[rgba(20,125,204,0.4)] hover:bg-white/[0.035] sm:p-8"
            >
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D5DEEA]">
                  ACM resource
                </p>
                <h3 className="mt-4 font-heading text-xl font-semibold text-[#F8F7FF]">
                  ACM Digital Library
                </h3>
                <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-[#D5DEEA]">
                  Explore computing research, conference proceedings, and ACM
                  publications. Availability may vary by publication.
                </p>
              </div>
              <span className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-[#147DCC] transition-colors group-hover:text-[#28B8FF]">
                Visit the library ↗
              </span>
            </a>
          </CreativeReveal>

          <CreativeReveal variant="image" delay={0.08}>
            <Link
              href="/courses"
              className="group flex h-full min-h-48 flex-col justify-between rounded-2xl border border-[rgba(200,197,213,0.12)] bg-white/[0.02] p-7 transition-colors hover:border-[rgba(20,125,204,0.4)] hover:bg-white/[0.035] sm:p-8"
            >
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D5DEEA]">
                  VISTAS ACM
                </p>
                <h3 className="mt-4 font-heading text-xl font-semibold text-[#F8F7FF]">
                  Courses &amp; workshops
                </h3>
                <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-[#D5DEEA]">
                  Find chapter learning sessions here when their details are
                  confirmed and published.
                </p>
              </div>
              <span className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-[#147DCC] transition-colors group-hover:text-[#28B8FF]">
                Explore learning sessions →
              </span>
            </Link>
          </CreativeReveal>
        </div>
      </div>
    </section>
  );
}
