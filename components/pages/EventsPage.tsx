"use client";

import { useState } from "react";
import { events, Event } from "@/data/events";
import { FadeUp } from "@/components/ui/Animated";

type Filter = "all" | "upcoming" | "past";

export default function EventsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const filtered: Event[] = events.filter((event) => {
    const matchesType = filter === "all" || event.type === filter;
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      event.title.toLowerCase().includes(normalizedQuery) ||
      event.description.toLowerCase().includes(normalizedQuery) ||
      event.venue.toLowerCase().includes(normalizedQuery) ||
      event.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));
    return matchesType && matchesQuery;
  });

  return (
    <div className="bg-[#070610] text-[#F8F7FF] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#8B35FF] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Events</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Make<br /><span className="gradient-neon">something.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#C8C5D5] max-w-2xl leading-relaxed">
              Workshops, talks, and community moments are where ideas meet people.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Featured banner */}
      <section className="py-12 sm:py-14 bg-[#0B0815] border-y border-[rgba(200,197,213,0.08)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-7">
              <div className="flex-1">
                <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.2em] mb-3">VISTAS ACM / Events</p>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-2">A space to learn, build and connect.</h2>
                <p className="font-body text-[#C8C5D5] text-sm leading-relaxed">
                  Discover the workshops, talks and experiences organised by the VISTAS ACM Student Chapter.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-[rgba(200,197,213,0.1)] bg-[#070610]/60 px-5 py-4">
                <span className="font-display text-3xl font-semibold text-white">{String(events.length).padStart(2, "0")}</span>
                <div>
                  <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.16em]">Published events</p>
                  <p className="font-body text-xs text-[#C8C1D2] mt-1">Chapter program</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Filter + listing */}
      <section className="py-20 sm:py-24 bg-[#070610]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="font-heading font-semibold text-xl text-white">Explore the program.</h2>
              <label className="mt-4 block max-w-xl">
                <span className="sr-only">Search events</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search events, venue or topic"
                  className="h-11 w-full rounded-xl border border-[rgba(200,197,213,0.12)] bg-[rgba(16,27,43,0.72)] px-4 font-body text-sm text-[#E9F2FF] placeholder:text-[#81758F] focus:border-[#147DCC] focus:outline-none"
                />
              </label>
            </div>
            <div className="flex gap-2">
              {(["all", "upcoming", "past"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all duration-200 ${
                    filter === f
                      ? "border-[#8B35FF] text-[#8B35FF] bg-[rgba(139,53,255,0.08)]"
                      : "border-[rgba(200,197,213,0.12)] text-[#C8C5D5] hover:border-[rgba(139,53,255,0.3)]"
                  }`}
                >
                  {f === "all" ? "All Events" : f === "upcoming" ? "Upcoming" : "Past Events"}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-[0.9fr_1.1fr] min-h-[300px]">
                <div className="relative min-h-[220px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[rgba(200,197,213,0.1)] bg-[#110D20]">
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                    <span className="font-display text-7xl text-[#C4A3FF]/80">◎</span>
                  </div>
                  <span className="absolute bottom-6 left-7 font-mono text-[9px] uppercase tracking-[0.25em] text-[#C8C1D2]">Events / Archive</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.22em] mb-4">Program updates</p>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-3">The next chapter starts here.</h3>
                  <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                    There are no published events to display yet. Confirmed workshops, talks and community moments will appear here when the chapter team adds them.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,197,213,0.12)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-[#C8C5D5]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8C1D2]" /> Awaiting published events
                    </span>
                    <span className="font-mono text-[9px] text-[#A69AB5]">{events.length.toString().padStart(2, "0")} in the archive</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((event, i) => (
                <FadeUp key={event.id} delay={i * 0.08}>
                  <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                    <div className="aspect-[16/9] bg-[#110D20] overflow-hidden relative">
                      {event.poster ? (
                        <img src={event.poster} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C4A3FF]">VISTAS ACM / EVENT</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded ${event.type === "upcoming" ? "text-[#8B35FF] bg-[rgba(139,53,255,0.1)]" : "text-[#A69AB5] bg-[rgba(200,197,213,0.05)]"}`}>
                          {event.type === "upcoming" ? "Upcoming" : "Past"}
                        </span>
                        <span className="font-mono text-[9px] text-[#A69AB5]">{event.date}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-white text-lg mb-2">{event.title}</h3>
                      <p className="font-body text-[#C8C5D5] text-sm leading-relaxed mb-3">{event.description}</p>
                      <p className="font-mono text-[9px] text-[#A69AB5]">📍 {event.venue}</p>
                      {event.registrationLink && event.type === "upcoming" && (
                        <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-4 font-mono text-xs text-[#8B35FF] hover:text-white transition-colors uppercase tracking-widest">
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
