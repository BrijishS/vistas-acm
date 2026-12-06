"use client";

import { useEffect, useState } from "react";
import { resolvePublicRecords } from "@/lib/public-content";

export type PublicContentTable =
  | "team_members"
  | "events"
  | "projects"
  | "gallery_items";

export function usePublicContent<T>(
  table: PublicContentTable,
  fallback: T[],
  mapRecord: (value: unknown) => T | null,
) {
  const [records, setRecords] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContent() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/content/${table}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        const payload: unknown = await response.json();
        if (!response.ok) {
          const message =
            typeof payload === "object" &&
            payload !== null &&
            "error" in payload &&
            typeof payload.error === "string"
              ? payload.error
              : "Unable to load published content.";
          throw new Error(message);
        }

        if (
          typeof payload !== "object" ||
          payload === null ||
          !("data" in payload) ||
          !Array.isArray(payload.data)
        ) {
          throw new Error("Published content returned an invalid response.");
        }

        const isConfigured =
          !("configured" in payload && payload.configured === false);
        setConfigured(isConfigured);
        const mappedRecords = payload.data.map(mapRecord);
        const nextRecords = mappedRecords.filter(
          (record): record is T => record !== null,
        );
        setRecords(resolvePublicRecords(nextRecords, isConfigured, fallback));
        if (nextRecords.length !== payload.data.length) {
          setError(
            "Some published records were ignored because required content fields are missing.",
          );
        }
      } catch (loadError) {
        if (controller.signal.aborted) return;
        setConfigured(null);
        setRecords(fallback);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load published content.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadContent();
    return () => controller.abort();
  }, [fallback, mapRecord, table]);

  return { records, loading, error, configured };
}
