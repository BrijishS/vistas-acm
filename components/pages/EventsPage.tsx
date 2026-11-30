"use client";

import { useState } from "react";
import { events, Event } from "@/data/events";
import NeuralBg from "@/components/ui/NeuralBg";
import { FadeUp } from "@/components/ui/Animated";

type Filter = "all" | "upcoming" | "past";

export default function EventsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered: Event[] = filter === "all" ? events : events.filter((e) => e.type === filter);

  return (
    <div className="bg-[#020817] text-[#f2f7ff] min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <NeuralBg opacity={0.3} />
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Events</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Make<br /><span className="gradient-blue">something.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#9aacc4] max-w-2xl leading-relaxed">
              Workshops, talks, and community moments are where ideas meet people.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Featured banner */}
      <section className="py-10 bg-[#040d1e] border-y border-[rgba(150,200,255,0.06)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="glass-card rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <p className="font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest mb-2">01 / Featured · THE VISTAS ACM PROGRAM</p>
                <h2 className="font-heading font-semibold text-2xl text-white mb-2">A space to learn, build and connect.</h2>
                <p className="font-body text-[#9aacc4] text-sm leading-relaxed">
                  Discover the workshops, talks and experiences organised by the VISTAS ACM Student Chapter.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#19a8ff] animate-pulse" />
                <span className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-widest">Chapter active</span>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Filter + listing */}
      <section className="py-20 bg-[#020817]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-heading font-semibold text-xl text-white">Explore the program.</h2>
            <div className="flex gap-2">
              {(["all", "upcoming", "past"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all duration-200 ${
                    filter === f
                      ? "border-[#19a8ff] text-[#19a8ff] bg-[rgba(25,168,255,0.08)]"
                      : "border-[rgba(150,200,255,0.12)] text-[#9aacc4] hover:border-[rgba(25,168,255,0.3)]"
                  }`}
                >
                  {f === "all" ? "All Events" : f === "upcoming" ? "Upcoming" : "Past Events"}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-2xl p-16 text-center">
                <div className="w-12 h-12 mx-auto mb-6 rounded-xl border border-[rgba(25,168,255,0.2)] flex items-center justify-center">
                  <span className="font-mono text-[#19a8ff]">◎</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-white mb-3">NO EVENTS TO SHOW</h3>
                <p className="font-body text-[#9aacc4] text-sm max-w-sm mx-auto leading-relaxed">
                  The next chapter starts here. Published events will appear here once they are added by the chapter team.
                </p>
                <p className="font-mono text-[9px] text-[#6b8aaa] mt-4">0 published events from the VISTAS ACM chapter.</p>
              </div>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((event, i) => (
                <FadeUp key={event.id} delay={i * 0.08}>
                  <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                    {event.poster && (
                      <div className="aspect-video bg-[#06162b] overflow-hidden">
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
                      <p className="font-body text-[#9aacc4] text-sm leading-relaxed mb-3">{event.description}</p>
                      <p className="font-mono text-[9px] text-[#6b8aaa]">📍 {event.venue}</p>
                      {event.registrationLink && event.type === "upcoming" && (
                        <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-4 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">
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
    </div>
  );
}
