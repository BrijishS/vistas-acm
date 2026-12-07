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
    <section id="events" className="section-deep-blend relative overflow-hidden py-28 sm:py-36">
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
            <div className="grid gap-8 border-y border-white/[0.1] py-8 sm:py-10 md:grid-cols-[0.45fr_1fr] md:gap-14">
              <div className="flex items-start gap-4">
                <span className="font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-white">00</span>
                <span className="mt-1 h-14 w-px bg-gradient-to-b from-[#28B8FF] to-transparent" aria-hidden="true" />
                <span className="pt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#AEBBCD]">Published events</span>
              </div>
              <div className="max-w-2xl">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">The chapter calendar</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">The next date will be shared here.</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#D5DEEA]">
                  No events have been published yet. Visit the program page for confirmed details or contact the chapter with a question.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                  <Link href="/events" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white">View event calendar ↗</Link>
                  <Link href="/contact" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D5DEEA] transition-colors hover:text-white">Contact the chapter ↗</Link>
                </div>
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
