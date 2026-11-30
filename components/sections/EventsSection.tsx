"use client";

import Link from "next/link";
import { events } from "@/data/events";
import { FadeUp } from "@/components/ui/Animated";

export default function EventsSection() {
  const featured = events.slice(0, 3);

  return (
    <section id="events" className="py-28 sm:py-36 bg-[#040d1e] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em]">03 / Events</span>
          <div className="flex-1 h-px bg-[rgba(25,168,255,0.15)]" />
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              Moments that<br /><span className="gradient-blue">move us.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link href="/events" className="inline-flex items-center gap-2 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors link-underline uppercase tracking-widest">
              All events ↗
            </Link>
          </FadeUp>
        </div>

        {featured.length === 0 ? (
          <FadeUp delay={0.1}>
            <div className="glass-card rounded-2xl p-16 text-center">
              <div className="w-12 h-12 mx-auto mb-6 rounded-xl border border-[rgba(25,168,255,0.2)] flex items-center justify-center">
                <span className="font-mono text-[#19a8ff] text-lg">◎</span>
              </div>
              <h3 className="font-heading font-semibold text-xl text-white mb-3">The next chapter starts here.</h3>
              <p className="font-body text-[#9aacc4] text-sm max-w-sm mx-auto leading-relaxed">
                Published events will appear here once they are added by the chapter team. Workshops, talks, and community moments are on the way.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-1.5 mt-6 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">
                Get involved ↗
              </Link>
            </div>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((event, i) => (
              <FadeUp key={event.id} delay={i * 0.1}>
                <article className="glass-card rounded-2xl overflow-hidden group h-full">
                  {event.poster && (
                    <div className="aspect-video bg-[#06162b] relative overflow-hidden">
                      <img src={event.poster} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded ${event.type === "upcoming" ? "text-[#19a8ff] bg-[rgba(25,168,255,0.1)]" : "text-[#6b8aaa] bg-[rgba(150,200,255,0.05)]"}`}>
                        {event.type === "upcoming" ? "Upcoming" : "Past"}
                      </span>
                      <span className="font-mono text-[9px] text-[#6b8aaa]">{event.date}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-lg mb-2">{event.title}</h3>
                    <p className="font-body text-[#9aacc4] text-sm leading-relaxed line-clamp-3">{event.description}</p>
                    {event.registrationLink && event.type === "upcoming" && (
                      <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">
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
