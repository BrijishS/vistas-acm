"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  NEWS_CATEGORIES,
  type Announcement,
  type NewsCategory,
} from "@/lib/news";

const categoryLabels: Record<NewsCategory, string> = {
  announcement: "Announcement",
  technical_article: "Technical article",
  event_summary: "Event summary",
  student_achievement: "Student achievement",
  competition: "Competition",
  workshop_report: "Workshop report",
  newsletter: "Newsletter",
};

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Recently published"
    : new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
}

export default function AnnouncementFeed({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | NewsCategory>("all");
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    let active = true;

    async function loadAnnouncements() {
      try {
        const response = await fetch("/api/content/announcements", {
          cache: "no-store",
        });
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error || "Unable to load chapter updates.");
        }
        if (payload.configured === false) {
          throw new Error(
            "The newsroom is not connected yet. Chapter updates are unavailable until its content service is configured.",
          );
        }
        if (!Array.isArray(payload.data)) {
          throw new Error("The newsroom returned an invalid response.");
        }

        if (active) setAnnouncements(payload.data as Announcement[]);
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load chapter updates.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadAnnouncements();
    return () => {
      active = false;
    };
  }, []);

  const visibleAnnouncements = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return announcements
      .filter((announcement) => {
        const matchesCategory =
          category === "all" || announcement.category === category;
        const searchableText = [
          announcement.title,
          announcement.summary,
          announcement.body,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return (
          matchesCategory &&
          (!normalizedQuery || searchableText.includes(normalizedQuery))
        );
      })
      .slice(0, compact ? 3 : undefined);
  }, [announcements, category, compact, query]);

  return (
    <div>
      {!compact && (
        <div className="mb-8 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label>
            <span className="sr-only">Search chapter updates</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search updates"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 font-body text-sm text-white placeholder:text-[#AEBBCD] focus:border-[#147DCC] focus:outline-none"
            />
          </label>
          <label>
            <span className="sr-only">Filter by update category</span>
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as "all" | NewsCategory)
              }
              className="h-11 w-full rounded-xl border border-white/10 bg-[#101B2B] px-4 font-body text-sm text-white focus:border-[#147DCC] focus:outline-none"
            >
              <option value="all">All categories</option>
              {NEWS_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {categoryLabels[item]}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {loading ? (
        <p className="font-body text-sm text-[#AEBBCD]" role="status">
          Loading chapter updates…
        </p>
      ) : loadError ? (
        compact ? (
          <p className="rounded-xl border border-red-300/15 bg-red-300/[0.04] p-4 font-body text-sm text-red-200" role="alert">
            {loadError}
          </p>
        ) : (
          <section
            aria-labelledby="newsroom-status-heading"
            className="grid gap-6 border-y border-white/[0.1] py-7 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-10 sm:py-9"
          >
            <div className="flex items-start justify-between gap-4 sm:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                Publication status
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#AEBBCD]">
                Unavailable
              </span>
            </div>
            <div>
              <h2
                id="newsroom-status-heading"
                className="max-w-2xl font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl"
              >
                Chapter updates will appear here when the newsroom is available.
              </h2>
              <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-[#D5DEEA]" role="alert">
                {loadError}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  href="/contact"
                  className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                >
                  Contact the chapter ↗
                </Link>
                <a
                  href="https://www.instagram.com/vistas_acm/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#B7C7DA] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
                >
                  Chapter Instagram ↗
                </a>
              </div>
            </div>
          </section>
        )
      ) : visibleAnnouncements.length === 0 ? (
        <p className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 font-body text-sm leading-relaxed text-[#D5DEEA]">
          No published chapter updates are available yet. Confirmed news and
          activity reports will appear here when the chapter team publishes
          them.
        </p>
      ) : (
        <div
          className={
            compact
              ? "grid gap-4 lg:grid-cols-3"
              : "grid gap-5 md:grid-cols-2"
          }
        >
          <AnimatePresence mode="popLayout" initial={false}>
          {visibleAnnouncements.map((announcement, index) => (
            <motion.article
              key={announcement.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.99 }}
              viewport={{ once: true, margin: "-64px 0px" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.38,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.16),
                ease: "easeOut",
              }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#147DCC]/25 bg-[#147DCC]/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#78C8FF]">
                  {categoryLabels[announcement.category] ?? "Chapter update"}
                </span>
                {announcement.published_at && (
                  <time
                    className="font-mono text-[10px] text-[#AEBBCD]"
                    dateTime={announcement.published_at}
                  >
                    {formatDate(announcement.published_at)}
                  </time>
                )}
              </div>
              <h2 className="font-heading text-lg font-semibold text-white">
                {announcement.title}
              </h2>
              {announcement.summary && (
                <p className="mt-2 font-body text-sm font-medium leading-relaxed text-[#E4EAF4]">
                  {announcement.summary}
                </p>
              )}
              {announcement.body && (
                <p className="mt-3 whitespace-pre-line font-body text-sm leading-relaxed text-[#D5DEEA]">
                  {announcement.body}
                </p>
              )}
            </motion.article>
          ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
