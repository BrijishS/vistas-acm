"use client";

import { useCallback, useEffect, useState } from "react";

interface ActivityRecord {
  id: string;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  created_at: string;
}

function isActivityRecord(value: unknown): value is ActivityRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.action === "string" &&
    (typeof record.entity_type === "string" || record.entity_type === null) &&
    (typeof record.entity_id === "string" || record.entity_id === null) &&
    typeof record.created_at === "string"
  );
}

function formatActivityDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

export default function ActivityLogFeed() {
  const [records, setRecords] = useState<ActivityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/content/activity_logs", {
        cache: "no-store",
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "Unable to load recent activity.";
        throw new Error(message);
      }
      if (
        typeof payload !== "object" ||
        payload === null ||
        !("data" in payload) ||
        !Array.isArray(payload.data) ||
        !payload.data.every(isActivityRecord)
      ) {
        throw new Error("Recent activity returned an invalid response.");
      }
      setConfigured(
        "configured" in payload && payload.configured === false
          ? false
          : true,
      );
      setRecords(payload.data);
    } catch (loadError) {
      setConfigured(null);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load recent activity.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadRecords);
  }, [loadRecords]);

  return (
    <section aria-labelledby="admin-activity-title" className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
          Audit trail
        </p>
        <h3 id="admin-activity-title" className="mt-2 font-heading text-sm font-semibold text-white">
          Recent content activity
        </h3>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-200">
          {error}
        </p>
      )}
      {loading ? (
        <p role="status" className="text-sm text-[#B7C7DA]">
          Loading recent activity…
        </p>
      ) : configured === false ? (
        <p className="text-sm text-[#B7C7DA]">
          Activity records are unavailable until Supabase is configured.
        </p>
      ) : records.length === 0 ? (
        <p className="text-sm text-[#B7C7DA]">
          No content changes have been recorded yet.
        </p>
      ) : (
        <ol className="divide-y divide-white/[0.08]">
          {records.map((record) => (
            <li
              key={record.id}
              className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <p className="font-body text-sm text-[#D5DEEA]">
                <span className="capitalize text-white">{record.action}</span>
                {record.entity_type ? ` ${record.entity_type.replace(/_/g, " ")}` : " content"}
                {record.entity_id ? ` · ${record.entity_id.slice(0, 8)}` : ""}
              </p>
              <time
                dateTime={record.created_at}
                className="shrink-0 font-mono text-[9px] text-[#9B90A7]"
              >
                {formatActivityDate(record.created_at)}
              </time>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
