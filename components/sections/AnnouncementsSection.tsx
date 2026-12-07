import Link from "next/link";
import { CreativeReveal } from "@/components/ui/Animated";
import AnnouncementFeed from "@/components/news/AnnouncementFeed";

export default function AnnouncementsSection() {
  return (
    <section id="announcements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <CreativeReveal variant="archive">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#78C8FF]">
                Chapter updates
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F8F7FF] sm:text-3xl">
                From the VISTAS ACM newsroom
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#78C8FF] transition-colors hover:text-[#F8F7FF]"
            >
              All updates <span aria-hidden>↗</span>
            </Link>
          </div>
          <AnnouncementFeed compact />
        </CreativeReveal>
      </div>
    </section>
  );
}
