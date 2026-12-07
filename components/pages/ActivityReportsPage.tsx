import Link from "next/link";
import { CreativeReveal } from "@/components/ui/Animated";

export default function ActivityReportsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-40">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <CreativeReveal variant="editorial">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.5em] text-[#147DCC]">
              VISTAS ACM / Chapter record
            </p>
            <h1 className="mb-6 font-display text-[clamp(2.8rem,9vw,6.5rem)] font-black leading-[0.92] tracking-tight text-[#F8F7FF]">
              Work worth<br />
              <span className="gradient-neon">documenting.</span>
            </h1>
            <p className="max-w-2xl font-body text-lg leading-relaxed text-[#D5DEEA]">
              A record of chapter activities, published when verified reports
              are available.
            </p>
          </CreativeReveal>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <CreativeReveal variant="archive" delay={0.08}>
            <div className="glass-card rounded-3xl p-7 sm:p-10 lg:p-12">
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.22em] text-[#147DCC]">
                Activity reports
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F8F7FF] sm:text-3xl">
                No reports published yet.
              </h2>
              <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-[#D5DEEA]">
                No verified activity reports are currently available in the
                chapter archive. This page will list reports when they are
                published by VISTAS ACM.
              </p>
              <div className="mt-8 flex flex-wrap gap-5">
                <Link
                  href="/events"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#147DCC] transition-colors hover:text-[#F8F7FF]"
                >
                  View events →
                </Link>
                <Link
                  href="/contact"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#147DCC] transition-colors hover:text-[#F8F7FF]"
                >
                  Contact the chapter ↗
                </Link>
              </div>
            </div>
          </CreativeReveal>
        </div>
      </section>
    </div>
  );
}
