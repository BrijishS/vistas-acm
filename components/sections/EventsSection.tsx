"use client";

import Link from "next/link";
import { events } from "@/data/events";
import { FadeUp } from "@/components/ui/Animated";

export default function EventsSection() {
  const featured = events.slice(0, 3);

  return (
    <section id="events" className="py-28 sm:py-36 bg-[#0B0815] relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#8B35FF] uppercase tracking-[0.5em]">03 / Events</span>
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              Moments that<br /><span className="gradient-neon">move us.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/events" className="inline-flex items-center gap-2 font-mono text-xs text-[#8B35FF] hover:text-white transition-colors link-underline uppercase tracking-widest">
                All events ↗
              </Link>
              <Link href="/courses" className="inline-flex items-center gap-2 font-mono text-xs text-[#8B35FF] hover:text-white transition-colors link-underline uppercase tracking-widest">
                Courses / workshops →
              </Link>
            </div>
          </FadeUp>
        </div>

        {featured.length === 0 ? (
          <FadeUp delay={0.1}>
            <div className="glass-card rounded-3xl overflow-hidden grid md:grid-cols-[0.7fr_1.3fr] min-h-[260px]">
              <div className="relative min-h-[200px] overflow-hidden border-b md:border-b-0 md:border-r border-[rgba(200,197,213,0.1)] bg-[#110D20]">
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                  <span className="font-display text-6xl text-[#C4A3FF]/80">◎</span>
                </div>
                <span className="absolute bottom-5 left-6 font-mono text-[9px] uppercase tracking-[0.2em] text-[#C8C1D2]">Events / Archive</span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.2em] mb-3">Program updates</p>
                <h3 className="font-display font-semibold text-2xl text-white mb-3">The next chapter starts here.</h3>
                <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                  There are no published events to display yet. Confirmed chapter events will appear here when they are added.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-1.5 mt-5 font-mono text-[10px] text-[#C4A3FF] hover:text-white transition-colors uppercase tracking-widest">
                  Get involved ↗
                </Link>
              </div>
            </div>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((event, i) => (
              <FadeUp key={event.id} delay={i * 0.1}>
                <article className="glass-card rounded-2xl overflow-hidden group h-full">
                  {event.poster && (
                    <div className="aspect-video bg-[#110D20] relative overflow-hidden">
                      <img src={event.poster} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded ${event.type === "upcoming" ? "text-[#8B35FF] bg-[rgba(139,53,255,0.1)]" : "text-[#A69AB5] bg-[rgba(200,197,213,0.05)]"}`}>
                        {event.type === "upcoming" ? "Upcoming" : "Past"}
                      </span>
                      <span className="font-mono text-[9px] text-[#A69AB5]">{event.date}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-lg mb-2">{event.title}</h3>
                    <p className="font-body text-[#C8C5D5] text-sm leading-relaxed line-clamp-3">{event.description}</p>
                    {event.registrationLink && event.type === "upcoming" && (
                      <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 font-mono text-xs text-[#8B35FF] hover:text-white transition-colors uppercase tracking-widest">
                        Register ↗
                      </a>
                    )}
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
