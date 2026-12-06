"use client";

import { useCallback, useEffect, useState } from "react";

interface MembershipRecord {
  id: string;
  name: string;
  email: string;
  department: string | null;
  year: string | null;
  interests: string[];
  status: "pending" | "accepted" | "rejected";
  created_at: string;
}

const STATUS_OPTIONS: MembershipRecord["status"][] = [
  "pending",
  "accepted",
  "rejected",
];

function isMembershipRecord(value: unknown): value is MembershipRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.name === "string" &&
    typeof record.email === "string" &&
    (typeof record.department === "string" || record.department === null) &&
    (typeof record.year === "string" || record.year === null) &&
    Array.isArray(record.interests) &&
    record.interests.every((item) => typeof item === "string") &&
    typeof record.status === "string" &&
    STATUS_OPTIONS.some((status) => status === record.status) &&
    typeof record.created_at === "string"
  );
}

export default function MembershipManager() {
  const [records, setRecords] = useState<MembershipRecord[]>([]);
  const [statusById, setStatusById] = useState<
    Record<string, MembershipRecord["status"]>
  >({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        "/api/admin/content/membership_registrations",
        { cache: "no-store" },
      );
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "Unable to load membership registrations.";
        throw new Error(message);
      }
      if (
        typeof payload !== "object" ||
        payload === null ||
        !("data" in payload)
      ) {
        throw new Error("Membership records returned an invalid response.");
      }
      if ("configured" in payload && payload.configured === false) {
        setConfigured(false);
        setRecords([]);
        setError("Supabase server configuration is missing.");
        return;
      }
      if (!Array.isArray(payload.data)) {
        throw new Error("Membership records returned an invalid response.");
      }
      if (!payload.data.every(isMembershipRecord)) {
        throw new Error("Membership records returned an invalid record.");
      }
      const nextRecords = payload.data;
      setRecords(nextRecords);
      setStatusById(
        Object.fromEntries(nextRecords.map((record) => [record.id, record.status])),
      );
      setConfigured(true);
    } catch (loadError) {
      setConfigured(null);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load membership registrations.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadRecords);
  }, [loadRecords]);

  const saveStatus = async (record: MembershipRecord) => {
    setSavingId(record.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        "/api/admin/content/membership_registrations",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: record.id,
            status: statusById[record.id] ?? record.status,
          }),
        },
      );
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "Unable to update this registration.";
        throw new Error(message);
      }
      setNotice(`Registration status updated for ${record.name}.`);
      await loadRecords();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to update this registration.",
      );
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            Membership
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-white">
            Registration review
          </h2>
        </div>
        <button
          type="button"
          onClick={() => void loadRecords()}
          disabled={loading || savingId !== null}
          className="min-h-11 rounded-xl border border-white/10 px-4 font-mono text-[10px] uppercase tracking-widest text-[#D5DEEA] transition-colors hover:border-[#28B8FF]/40 hover:text-white disabled:opacity-50"
        >
          Refresh
        </button>
      </header>

      {error && (
        <p role="alert" className="rounded-xl border border-red-300/20 bg-red-300/[0.05] p-4 text-sm text-red-200">
          {error}
          {configured === false && (
            <span className="mt-2 block text-xs text-[#D5DEEA]">
              Configure the Supabase URL and server-only service role key, then apply the database migrations.
            </span>
          )}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-xl border border-emerald-300/20 bg-emerald-300/[0.04] p-3 text-sm text-emerald-200">
          {notice}
        </p>
      )}

      {loading ? (
        <p role="status" className="py-8 text-center text-sm text-[#B7C7DA]">
          Loading registrations…
        </p>
      ) : records.length === 0 ? (
        <div className="glass-card rounded-2xl px-5 py-10 text-center">
          <p className="font-heading text-sm font-semibold text-white">
            No registrations to review
          </p>
          <p className="mt-2 font-body text-sm text-[#B7C7DA]">
            Submitted membership requests will appear here when the database is configured.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {records.map((record) => (
            <article
              key={record.id}
              className="glass-card grid gap-4 rounded-2xl p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
            >
              <div className="min-w-0">
                <h3 className="break-words font-heading text-sm font-semibold text-white">
                  {record.name}
                </h3>
                <a
                  href={`mailto:${record.email}`}
                  className="mt-1 inline-block break-all font-body text-sm text-[#7DD3FC] hover:text-white"
                >
                  {record.email}
                </a>
                <p className="mt-2 font-body text-xs text-[#B7C7DA]">
                  {[record.department, record.year].filter(Boolean).join(" · ") || "No department details"}
                </p>
                {record.interests.length > 0 && (
                  <p className="mt-2 font-body text-xs text-[#B7C7DA]">
                    Interests: {record.interests.join(", ")}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor={`membership-status-${record.id}`} className="sr-only">
                  Status for {record.name}
                </label>
                <select
                  id={`membership-status-${record.id}`}
                  value={statusById[record.id] ?? record.status}
                  onChange={(event) => {
                    const selectedStatus = STATUS_OPTIONS.find(
                      (status) => status === event.currentTarget.value,
                    );
                    if (selectedStatus) {
                      setStatusById((current) => ({
                        ...current,
                        [record.id]: selectedStatus,
                      }));
                    }
                  }}
                  className="min-h-11 rounded-lg border border-white/10 bg-[#080B12] px-3 font-mono text-[10px] uppercase tracking-widest text-[#D5DEEA]"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => void saveStatus(record)}
                  disabled={
                    savingId !== null ||
                    (statusById[record.id] ?? record.status) === record.status
                  }
                  className="min-h-11 rounded-lg bg-[#28B8FF] px-4 font-heading text-xs font-semibold text-[#07111F] transition-colors hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {savingId === record.id ? "Saving…" : "Save status"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
