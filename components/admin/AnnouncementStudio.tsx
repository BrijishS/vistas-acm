"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  getAnnouncementStatus,
  NEWS_CATEGORIES,
  type Announcement,
  type NewsCategory,
} from "@/lib/news";

type PublishMode = "draft" | "publish" | "schedule";

interface AnnouncementForm {
  title: string;
  summary: string;
  body: string;
  category: NewsCategory;
  mode: PublishMode;
  scheduledAt: string;
}

const emptyForm: AnnouncementForm = {
  title: "",
  summary: "",
  body: "",
  category: "announcement",
  mode: "draft",
  scheduledAt: "",
};

const categoryLabels: Record<NewsCategory, string> = {
  announcement: "Announcement",
  technical_article: "Technical article",
  event_summary: "Event summary",
  student_achievement: "Student achievement",
  competition: "Competition",
  workshop_report: "Workshop report",
  newsletter: "Newsletter",
};

function toLocalDateTime(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
}

function toForm(announcement: Announcement): AnnouncementForm {
  const isScheduled =
    getAnnouncementStatus(announcement) === "Scheduled";
  return {
    title: announcement.title,
    summary: announcement.summary ?? "",
    body: announcement.body ?? "",
    category: announcement.category,
    mode: !announcement.published
      ? "draft"
      : isScheduled
        ? "schedule"
        : "publish",
    scheduledAt: isScheduled
      ? toLocalDateTime(announcement.published_at)
      : "",
  };
}

function formatDate(value: string | null) {
  if (!value) return "Not scheduled";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Invalid date"
    : new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

async function requestAnnouncements() {
  const response = await fetch("/api/admin/content/announcements", {
    cache: "no-store",
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error || "Unable to load newsroom content.");
  }
  if (payload.configured === false) {
    return {
      configured: false,
      announcements: [] as Announcement[],
      message: payload.error || "Supabase is not configured.",
    };
  }
  if (!Array.isArray(payload.data)) {
    throw new Error("The newsroom returned an invalid response.");
  }
  return {
    configured: true,
    announcements: payload.data as Announcement[],
    message: "",
  };
}

export default function AnnouncementStudio() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [form, setForm] = useState<AnnouncementForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await requestAnnouncements();
      setConfigured(result.configured);
      setAnnouncements(result.announcements);
      setError(result.message);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load newsroom content.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function loadInitialAnnouncements() {
      try {
        const result = await requestAnnouncements();
        if (!active) return;
        setConfigured(result.configured);
        setAnnouncements(result.announcements);
        setError(result.message);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load newsroom content.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadInitialAnnouncements();
    return () => {
      active = false;
    };
  }, []);

  const filteredAnnouncements = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return announcements;
    return announcements.filter((announcement) =>
      [announcement.title, announcement.summary, announcement.body]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(searchTerm),
    );
  }, [announcements, query]);

  const updateForm = <K extends keyof AnnouncementForm>(
    key: K,
    value: AnnouncementForm[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setNotice("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (form.mode === "schedule") {
      const scheduleTime = Date.parse(form.scheduledAt);
      if (!form.scheduledAt || !Number.isFinite(scheduleTime)) {
        setError("Choose a valid publication date and time.");
        return;
      }
      if (scheduleTime <= Date.now()) {
        setError("Scheduled publication must be in the future.");
        return;
      }
    }

    const publishedAt =
      form.mode === "draft"
        ? null
        : form.mode === "schedule"
          ? new Date(form.scheduledAt).toISOString()
          : new Date().toISOString();
    const payload = {
      title: form.title.trim(),
      summary: form.summary.trim() || null,
      body: form.body.trim() || null,
      category: form.category,
      published: form.mode !== "draft",
      published_at: publishedAt,
    };

    setSaving(true);
    try {
      const response = await fetch("/api/admin/content/announcements", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingId ? { ...payload, id: editingId } : payload,
        ),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to save this update.");
      }

      resetForm();
      setNotice(editingId ? "Update saved." : "Update created.");
      await loadAnnouncements();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save this update.",
      );
    } finally {
      setSaving(false);
    }
  };

  const editAnnouncement = (announcement: Announcement) => {
    setEditingId(announcement.id);
    setForm(toForm(announcement));
    setError("");
    setNotice("");
  };

  const deleteAnnouncement = async (announcement: Announcement) => {
    if (!window.confirm(`Delete "${announcement.title}"? This cannot be undone.`)) {
      return;
    }
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/content/announcements?id=${encodeURIComponent(announcement.id)}`,
        { method: "DELETE" },
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to delete this update.");
      }
      if (editingId === announcement.id) resetForm();
      setNotice("Update deleted.");
      await loadAnnouncements();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete this update.",
      );
    }
  };

  return (
    <div className="space-y-8">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-300/20 bg-red-300/[0.05] p-4 text-sm text-red-200"
        >
          {error}
          {configured === false && (
            <span className="mt-2 block text-xs text-[#C8C5D5]">
              Configure the Supabase environment variables and apply the
              newsroom migration before publishing content.
            </span>
          )}
        </p>
      )}
      {notice && (
        <p role="status" className="text-sm text-emerald-300">
          {notice}
        </p>
      )}

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-2xl p-6"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78C8FF]">
              Content Studio
            </p>
            <h2 className="mt-2 font-heading text-xl font-semibold text-white">
              {editingId ? "Edit chapter update" : "Create chapter update"}
            </h2>
          </div>

          <label className="block">
            <span className="mb-2 block text-xs text-[#C8C5D5]">Title</span>
            <input
              required
              maxLength={160}
              value={form.title}
              onChange={(event) => updateForm("title", event.target.value)}
              className="h-11 w-full rounded-lg border border-white/10 bg-black/20 px-3 text-sm text-white focus:border-[#147DCC] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs text-[#C8C5D5]">Category</span>
            <select
              value={form.category}
              onChange={(event) =>
                updateForm("category", event.target.value as NewsCategory)
              }
              className="h-11 w-full rounded-lg border border-white/10 bg-[#0B0815] px-3 text-sm text-white focus:border-[#147DCC] focus:outline-none"
            >
              {NEWS_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {categoryLabels[category]}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-xs text-[#C8C5D5]">Summary</span>
            <textarea
              rows={2}
              maxLength={400}
              value={form.summary}
              onChange={(event) => updateForm("summary", event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black/20 p-3 text-sm text-white focus:border-[#147DCC] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs text-[#C8C5D5]">Content</span>
            <textarea
              rows={7}
              value={form.body}
              onChange={(event) => updateForm("body", event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black/20 p-3 text-sm leading-relaxed text-white focus:border-[#147DCC] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs text-[#C8C5D5]">
              Publication
            </span>
            <select
              value={form.mode}
              onChange={(event) =>
                updateForm("mode", event.target.value as PublishMode)
              }
              className="h-11 w-full rounded-lg border border-white/10 bg-[#0B0815] px-3 text-sm text-white focus:border-[#147DCC] focus:outline-none"
            >
              <option value="draft">Save as draft</option>
              <option value="publish">Publish now</option>
              <option value="schedule">Schedule publication</option>
            </select>
          </label>

          {form.mode === "schedule" && (
            <label className="block">
              <span className="mb-2 block text-xs text-[#C8C5D5]">
                Publish date and time (your local timezone)
              </span>
              <input
                required
                type="datetime-local"
                min={toLocalDateTime(new Date().toISOString())}
                value={form.scheduledAt}
                onChange={(event) =>
                  updateForm("scheduledAt", event.target.value)
                }
                className="h-11 w-full rounded-lg border border-white/10 bg-[#0B0815] px-3 text-sm text-white focus:border-[#147DCC] focus:outline-none"
              />
            </label>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving || configured !== true}
              className="rounded-lg bg-[#147DCC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A94E8] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving…" : editingId ? "Save changes" : "Create update"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-white/10 px-5 py-2.5 text-sm text-[#C8C5D5] hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>

        <section aria-labelledby="newsroom-items-heading" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78C8FF]">
                Newsroom
              </p>
              <h2
                id="newsroom-items-heading"
                className="mt-2 font-heading text-xl font-semibold text-white"
              >
                Existing updates
              </h2>
            </div>
            <label className="w-full sm:w-56">
              <span className="sr-only">Search updates</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search content"
                className="h-10 w-full rounded-lg border border-white/10 bg-black/20 px-3 text-sm text-white placeholder:text-[#A69AB5] focus:border-[#147DCC] focus:outline-none"
              />
            </label>
          </div>

          {loading ? (
            <p role="status" className="text-sm text-[#A69AB5]">
              Loading newsroom records…
            </p>
          ) : filteredAnnouncements.length === 0 ? (
            <p className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 text-sm text-[#C8C5D5]">
              {announcements.length === 0
                ? "No newsroom records yet."
                : "No updates match your search."}
            </p>
          ) : (
            <div className="space-y-3">
              {filteredAnnouncements.map((announcement) => (
                <article
                  key={announcement.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-semibold text-white">
                        {announcement.title}
                      </p>
                      <p className="mt-1 text-xs text-[#A69AB5]">
                        {categoryLabels[announcement.category] ??
                          "Chapter update"}{" "}
                        · {getAnnouncementStatus(announcement)} ·{" "}
                        {formatDate(announcement.published_at)}
                      </p>
                      {announcement.summary && (
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#C8C5D5]">
                          {announcement.summary}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => editAnnouncement(announcement)}
                        className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#C8C5D5] hover:text-white"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteAnnouncement(announcement)}
                        className="rounded-md border border-red-300/15 px-3 py-1.5 text-xs text-red-200 hover:bg-red-300/[0.06]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
