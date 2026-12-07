import Link from "next/link";
import { domains } from "@/data/domains";
import { CreativeReveal } from "@/components/ui/Animated";

export default function CoursesPage() {
  return (
    <div className="min-h-screen pb-24 text-[#F8F7FF] sm:pb-32">
      <section className="relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-10 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(240px,0.6fr)] lg:gap-16">
          <CreativeReveal variant="editorial">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.35em] text-[#7DD3FC]">
              VISTAS ACM / Learning
            </p>
            <h1 className="mb-6 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
              Learn by
              <span className="block text-[#28B8FF]">doing.</span>
            </h1>
            <p className="max-w-2xl font-body text-lg leading-relaxed text-[#D5DEEA]">
              Chapter courses and workshops are collected here as their details
              are confirmed and published.
            </p>
          </CreativeReveal>
          <CreativeReveal variant="archive" delay={0.08}>
            <div className="border-l border-white/15 py-2 pl-5 sm:pl-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#AEBBCD]">
                Learning calendar
              </p>
              <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-white">
                Awaiting sessions
              </p>
              <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-[#B7C7DA]">
                No chapter workshops are currently published with dates and
                participation details.
              </p>
            </div>
          </CreativeReveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="border-t border-white/[0.12] pt-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            Next steps
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-white">
            Start with a field.
          </h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-[#D5DEEA]">
            Explore the chapter&apos;s listed computing domains while the
            learning calendar is being built.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/domains"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white"
            >
              Explore domains ↗
            </Link>
            <Link
              href="/events"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D5DEEA] transition-colors hover:text-white"
            >
              View events →
            </Link>
          </div>
        </div>
        <ol className="grid gap-x-8 sm:grid-cols-2">
          {domains.map((domain, index) => (
            <li key={domain.id} className="border-t border-white/[0.1] py-4">
              <Link href="/domains" className="group flex items-baseline gap-4">
                <span className="font-mono text-[9px] text-[#7DD3FC]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-heading text-sm text-[#D5DEEA] transition-colors group-hover:text-white">
                  {domain.name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-sm text-[#7DD3FC] transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
