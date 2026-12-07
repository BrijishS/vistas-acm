import Link from "next/link";
import { CreativeReveal } from "@/components/ui/Animated";

export default function ActivityReportsPage() {
  return (
    <div className="min-h-screen pb-24 text-[#F8F7FF] sm:pb-32">
      <section className="relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-10 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(240px,0.6fr)] lg:gap-16">
          <CreativeReveal variant="editorial">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.35em] text-[#7DD3FC]">
              VISTAS ACM / Chapter record
            </p>
            <h1 className="mb-6 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
              Work worth
              <span className="block text-[#28B8FF]">documenting.</span>
            </h1>
            <p className="max-w-2xl font-body text-lg leading-relaxed text-[#D5DEEA]">
              A record of chapter activities, published when verified reports
              are available.
            </p>
          </CreativeReveal>
          <CreativeReveal variant="archive" delay={0.08}>
            <div className="border-l border-white/15 py-2 pl-5 sm:pl-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#AEBBCD]">
                Report archive
              </p>
              <p className="mt-3 font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-white">
                00
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#7DD3FC]">
                published reports
              </p>
            </div>
          </CreativeReveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="border-t border-white/[0.12] pt-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            Archive status
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-white">
            No activity reports published.
          </h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-[#D5DEEA]">
            No verified reports are currently available in the chapter archive.
            This page will list them when VISTAS ACM publishes them.
          </p>
          <Link
            href="/legacy"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white"
          >
            View verified milestones <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="border-t border-white/[0.12] pt-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#AEBBCD]">
            Related chapter channels
          </p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/events"
              className="font-heading text-sm text-[#D5DEEA] transition-colors hover:text-white"
            >
              Events ↗
            </Link>
            <Link
              href="/news"
              className="font-heading text-sm text-[#D5DEEA] transition-colors hover:text-white"
            >
              Newsroom ↗
            </Link>
            <Link
              href="/contact"
              className="font-heading text-sm text-[#D5DEEA] transition-colors hover:text-white"
            >
              Contact ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
