"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
      <section className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-10 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(250px,0.6fr)] lg:gap-16">
          <div>
            <FadeUp>
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.35em] text-[#7DD3FC]">
                VISTAS ACM / Events
              </p>
            </FadeUp>
            <CreativeReveal variant="editorial" delay={0.04}>
              <h1 className="mb-6 max-w-3xl font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-white">
                Make room
                <span className="block text-[#28B8FF]">for what&apos;s next.</span>
              </h1>
            </CreativeReveal>
            <FadeUp delay={0.2}>
              <p className="max-w-2xl font-body text-lg leading-relaxed text-[#D5DEEA] sm:text-xl">
                Workshops, talks, and community moments are where ideas meet people.
              </p>
            </FadeUp>
          </div>
          <FadeUp delay={0.16}>
            <div className="border-l border-white/15 py-2 pl-5 sm:pl-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#AEBBCD]">
                Published program
              </p>
              <p className="mt-3 font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-white">
                {String(events.length).padStart(2, "0")}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#7DD3FC]">
                {events.length === 1 ? "event listed" : "events listed"}
              </p>
              <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-[#B7C7DA]">
                {events.length > 0
                  ? "Browse the chapter program and open any listing for its details."
                  : "Only confirmed chapter events appear in this calendar."}
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="bg-[#080B12] pb-24 pt-10 sm:pb-32 sm:pt-14">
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
          {events.length > 0 && (
            <div className="mb-10 grid gap-4 border-y border-white/[0.09] py-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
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
              <div className="flex flex-wrap gap-2">
                {(["all", "upcoming", "past"] as Filter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setFilter(f);
                      setSelectedEventId(null);
                    }}
                    aria-pressed={filter === f}
                    className={`min-h-10 rounded-full border px-4 font-mono text-[10px] uppercase tracking-widest transition-colors duration-200 ${
                      filter === f
                        ? "border-[#28B8FF]/60 bg-[#28B8FF]/10 text-[#7DD3FC]"
                        : "border-white/[0.12] text-[#D5DEEA] hover:border-[#28B8FF]/35"
                    }`}
                  >
                    {f === "all" ? "All Events" : f === "upcoming" ? "Upcoming" : "Past Events"}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && events.length === 0 ? (
            <p role="status" className="py-12 text-center font-body text-sm text-[#B7C7DA]">
              Checking for published events…
            </p>
          ) : filtered.length === 0 ? (
            events.length === 0 ? (
              <FadeUp>
                <div className="grid gap-8 border-y border-white/[0.09] py-10 sm:py-14 lg:grid-cols-[0.5fr_1.5fr] lg:gap-16">
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#7DD3FC]">00</span>
                    <div className="h-24 w-px bg-gradient-to-b from-[#28B8FF]/70 to-transparent" aria-hidden="true" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#AEBBCD]">Schedule / open</span>
                  </div>
                  <div className="max-w-2xl">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">No confirmed dates</p>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                      The calendar is ready for its next entry.
                    </h2>
                    <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-[#D5DEEA] sm:text-base">
                      There are no published events to display yet. Confirmed workshops, talks and community moments will appear here when the chapter team adds them.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
                      <Link href="/contact" className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#7DD3FC] transition-colors hover:text-white">
                        Contact the chapter <span aria-hidden="true">↗</span>
                      </Link>
                      <a href="https://www.instagram.com/vistas_acm/" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#D5DEEA] transition-colors hover:text-white">
                        Follow chapter updates <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ) : (
              <div role="status" className="border-y border-white/[0.09] py-10">
                <p className="font-display text-2xl font-semibold text-white">No matching events.</p>
                <p className="mt-2 font-body text-sm text-[#D5DEEA]">Try another search or choose a different time period.</p>
              </div>
            )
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
