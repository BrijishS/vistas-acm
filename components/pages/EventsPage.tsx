"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { events as fallbackEvents, type Event } from "@/data/events";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";
import { usePublicContent } from "@/components/hooks/usePublicContent";
import { mapPublicEvent } from "@/lib/public-content";

type Filter = "all" | "upcoming" | "past";

export default function EventsPage() {
  const {
    records: events,
    loading,
    error,
    configured,
  } = usePublicContent("events", fallbackEvents, mapPublicEvent);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;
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
    <div className="bg-[#080B12] text-[#F8F7FF] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Events</p></FadeUp>
          <CreativeReveal variant="editorial" delay={0.04}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Make<br /><span className="gradient-neon">something.</span>
            </h1>
          </CreativeReveal>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#D5DEEA] max-w-2xl leading-relaxed">
              Workshops, talks, and community moments are where ideas meet people.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Featured banner */}
      <section className="py-12 sm:py-14 bg-[#101B2B] border-y border-[rgba(200,197,213,0.08)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-7">
              <div className="flex-1">
                <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.2em] mb-3">VISTAS ACM / Events</p>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-2">A space to learn, build and connect.</h2>
                <p className="font-body text-[#D5DEEA] text-sm leading-relaxed">
                  Discover the workshops, talks and experiences organised by the VISTAS ACM Student Chapter.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-[rgba(200,197,213,0.1)] bg-[#080B12]/60 px-5 py-4">
                <span className="font-display text-3xl font-semibold text-white">{String(events.length).padStart(2, "0")}</span>
                <div>
                  <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.16em]">Published events</p>
                  <p className="font-body text-xs text-[#B7C7DA] mt-1">Chapter program</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Filter + listing */}
      <section className="py-20 sm:py-24 bg-[#080B12]">
        <div className="max-w-6xl mx-auto px-6">
          {error && (
            <p role="alert" className="mb-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.04] px-4 py-3 text-sm text-amber-100">
              Published events could not be refreshed. Showing the available local content.
            </p>
          )}
          {configured === false && events.length === 0 && (
            <p role="status" className="mb-6 font-body text-sm text-[#B7C7DA]">
              Publishing events requires the Supabase content service to be configured.
            </p>
          )}
          <div className="mb-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="font-heading font-semibold text-xl text-white">Explore the program.</h2>
              <label className="mt-4 block max-w-xl">
                <span className="sr-only">Search events</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSelectedEventId(null);
                  }}
                  placeholder="Search events, venue or topic"
                  className="h-11 w-full rounded-xl border border-[rgba(200,197,213,0.12)] bg-[rgba(16,27,43,0.72)] px-4 font-body text-sm text-[#E9F2FF] placeholder:text-[#8897AA] focus:border-[#147DCC] focus:outline-none"
                />
              </label>
            </div>
            <div className="flex gap-2">
              {(["all", "upcoming", "past"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    setFilter(f);
                    setSelectedEventId(null);
                  }}
                  aria-pressed={filter === f}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all duration-200 ${
                    filter === f
                      ? "border-[#147DCC] text-[#147DCC] bg-[rgba(20,125,204,0.08)]"
                      : "border-[rgba(200,197,213,0.12)] text-[#D5DEEA] hover:border-[rgba(20,125,204,0.3)]"
                  }`}
                >
                  {f === "all" ? "All Events" : f === "upcoming" ? "Upcoming" : "Past Events"}
                </button>
              ))}
            </div>
          </div>

          {loading && events.length === 0 ? (
            <p role="status" className="py-12 text-center font-body text-sm text-[#B7C7DA]">
              Checking for published events…
            </p>
          ) : filtered.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-[0.9fr_1.1fr] min-h-[300px]">
                <div className="relative min-h-[220px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[rgba(200,197,213,0.1)] bg-[#13243A]">
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                    <span className="font-display text-7xl text-[#7DD3FC]/80">◎</span>
                  </div>
                  <span className="absolute bottom-6 left-7 font-mono text-[9px] uppercase tracking-[0.25em] text-[#B7C7DA]">Events / Archive</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.22em] mb-4">Program updates</p>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-3">The next chapter starts here.</h3>
                  <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                    There are no published events to display yet. Confirmed workshops, talks and community moments will appear here when the chapter team adds them.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,197,213,0.12)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-[#D5DEEA]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B7C7DA]" /> Awaiting published events
                    </span>
                    <span className="font-mono text-[9px] text-[#AEBBCD]">{events.length.toString().padStart(2, "0")} in the archive</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((event, i) => {
                  const isSelected = selectedEventId === event.id;
                  const detailsId = `event-details-${event.id}`;

                  return (
                  <motion.div
                    key={event.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -7, scale: 0.985 }}
                    viewport={{ once: true, margin: "-64px 0px" }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionDurations.reveal,
                      delay: prefersReducedMotion ? 0 : Math.min(i * 0.04, 0.16),
                      ease: motionEase,
                    }}
                    className="h-full"
                  >
                  <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                    <div className="aspect-[16/9] bg-[#13243A] overflow-hidden relative">
                      {event.poster ? (
                        <Image
                          src={event.poster}
                          alt={event.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#7DD3FC]">VISTAS ACM / EVENT</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded ${event.type === "upcoming" ? "text-[#147DCC] bg-[rgba(20,125,204,0.1)]" : "text-[#AEBBCD] bg-[rgba(200,197,213,0.05)]"}`}>
                          {event.type === "upcoming" ? "Upcoming" : "Past"}
                        </span>
                        <span className="font-mono text-[9px] text-[#AEBBCD]">{event.date}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-white text-lg mb-2">{event.title}</h3>
                      <p className="font-body text-[#D5DEEA] text-sm leading-relaxed mb-3">{event.description}</p>
                      <p className="font-mono text-[9px] text-[#AEBBCD]">📍 {event.venue}</p>
                      <button
                        type="button"
                        aria-expanded={isSelected}
                        aria-controls={isSelected ? detailsId : undefined}
                        onClick={() =>
                          setSelectedEventId(isSelected ? null : event.id)
                        }
                        className="mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                      >
                        {isSelected ? "Close event details" : "Event details"}
                        <span aria-hidden="true">{isSelected ? "−" : "↗"}</span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            id={detailsId}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, height: 0, y: 6 }
                            }
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, height: 0, y: 4 }
                            }
                            transition={{
                              duration: prefersReducedMotion
                                ? 0
                                : motionDurations.reveal,
                              ease: motionEase,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 border-t border-white/[0.08] pt-4">
                              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#AEBBCD]">
                                Event information
                              </p>
                              {event.tags.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {event.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full border border-white/[0.1] px-2.5 py-1 font-mono text-[9px] text-[#D5DEEA]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      {event.registrationLink && event.type === "upcoming" && (
                        <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-4 font-mono text-xs text-[#147DCC] hover:text-white transition-colors uppercase tracking-widest">
                          Register ↗
                        </a>
                      )}
                    </div>
                  </article>
                  </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
