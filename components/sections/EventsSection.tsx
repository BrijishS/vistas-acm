"use client";

import Link from "next/link";
import Image from "next/image";
import { events as fallbackEvents } from "@/data/events";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { usePublicContent } from "@/components/hooks/usePublicContent";
import { mapPublicEvent } from "@/lib/public-content";

export default function EventsSection() {
  const { records: events } = usePublicContent(
    "events",
    fallbackEvents,
    mapPublicEvent,
  );
  const featured = events.slice(0, 3);

  return (
    <section id="events" className="py-28 sm:py-36 bg-[#101B2B] relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em]">03 / Events</span>
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              Moments that<br /><span className="gradient-neon">move us.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/events" className="inline-flex items-center gap-2 font-mono text-xs text-[#147DCC] hover:text-white transition-colors link-underline uppercase tracking-widest">
                All events ↗
              </Link>
              <Link href="/courses" className="inline-flex items-center gap-2 font-mono text-xs text-[#147DCC] hover:text-white transition-colors link-underline uppercase tracking-widest">
                Courses / workshops →
              </Link>
            </div>
          </FadeUp>
        </div>

        {featured.length === 0 ? (
          <FadeUp delay={0.1}>
            <div className="glass-card rounded-3xl overflow-hidden grid md:grid-cols-[0.7fr_1.3fr] min-h-[260px]">
              <div className="relative min-h-[200px] overflow-hidden border-b md:border-b-0 md:border-r border-[rgba(200,197,213,0.1)] bg-[#13243A]">
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                  <span className="font-display text-6xl text-[#7DD3FC]/80">◎</span>
                </div>
                <span className="absolute bottom-5 left-6 font-mono text-[9px] uppercase tracking-[0.2em] text-[#B7C7DA]">Events / Archive</span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.2em] mb-3">Program updates</p>
                <h3 className="font-display font-semibold text-2xl text-white mb-3">The next chapter starts here.</h3>
                <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                  There are no published events to display yet. Confirmed chapter events will appear here when they are added.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-1.5 mt-5 font-mono text-[10px] text-[#7DD3FC] hover:text-white transition-colors uppercase tracking-widest">
                  Get involved ↗
                </Link>
              </div>
            </div>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((event, i) => (
              <CreativeReveal key={event.id} variant="image" delay={Math.min(i * 0.06, 0.12)}>
                <article className="glass-card rounded-2xl overflow-hidden group h-full transition-transform duration-300 hover:-translate-y-1">
                  {event.poster && (
                    <div className="aspect-video bg-[#13243A] relative overflow-hidden">
                      <Image
                        src={event.poster}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded ${event.type === "upcoming" ? "text-[#147DCC] bg-[rgba(20,125,204,0.1)]" : "text-[#AEBBCD] bg-[rgba(200,197,213,0.05)]"}`}>
                        {event.type === "upcoming" ? "Upcoming" : "Past"}
                      </span>
                      <span className="font-mono text-[9px] text-[#AEBBCD]">{event.date}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-lg mb-2">{event.title}</h3>
                    <p className="font-body text-[#D5DEEA] text-sm leading-relaxed line-clamp-3">{event.description}</p>
                    {event.registrationLink && event.type === "upcoming" && (
                      <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 font-mono text-xs text-[#147DCC] hover:text-white transition-colors uppercase tracking-widest">
                        Register ↗
                      </a>
                    )}
                  </div>
                </article>
              </CreativeReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
