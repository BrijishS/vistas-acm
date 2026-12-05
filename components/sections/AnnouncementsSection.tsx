import Link from "next/link";
import { FadeUp } from "@/components/ui/Animated";

export default function AnnouncementsSection() {
  return (
    <section id="announcements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp>
          <div className="flex flex-col gap-6 rounded-2xl border border-[rgba(200,197,213,0.12)] bg-white/[0.02] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#8B35FF]">
                Chapter updates
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F8F7FF] sm:text-3xl">
                Announcements
              </h2>
              <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-[#C8C5D5]">
                There are no chapter announcements published at this time. Confirmed
                program updates will be shared through the events listing.
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B35FF] transition-colors hover:text-[#F8F7FF]"
            >
              View events <span aria-hidden>↗</span>
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
