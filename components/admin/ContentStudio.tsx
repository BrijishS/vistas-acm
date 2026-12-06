"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { teamDirectoryMembers } from "@/data/team";

type ContentTable = "events" | "projects" | "team_members" | "gallery_items";
type FieldType =
  | "text"
  | "email"
  | "url"
  | "textarea"
  | "number"
  | "datetime-local"
  | "date"
  | "select"
  | "toggle"
  | "tags";
type FormValue = string | boolean;

interface FieldDefinition {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  maxLength?: number;
  defaultValue?: FormValue;
  options?: { label: string; value: string }[];
  helpText?: string;
}

interface ContentRecord {
  id: string;
  [key: string]: unknown;
}

const CONTENT_FIELDS: Record<ContentTable, FieldDefinition[]> = {
  events: [
    { name: "title", label: "Event title", type: "text", required: true, maxLength: 160 },
    { name: "description", label: "Description", type: "textarea", required: true, maxLength: 5000 },
    { name: "event_date", label: "Date and time", type: "datetime-local" },
    { name: "venue", label: "Venue", type: "text", maxLength: 240 },
    {
      name: "status",
      label: "Publication status",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Cancelled", value: "cancelled" },
      ],
    },
    { name: "poster", label: "Poster URL or local path", type: "text", maxLength: 2048 },
    { name: "registration_link", label: "Registration link", type: "url", maxLength: 2048 },
    { name: "tags", label: "Topics", type: "tags", helpText: "Enter one topic per line." },
  ],
  projects: [
    { name: "title", label: "Project title", type: "text", required: true, maxLength: 160 },
    { name: "description", label: "Description", type: "textarea", required: true, maxLength: 5000 },
    { name: "category", label: "Category", type: "text", maxLength: 100 },
    { name: "tech_stack", label: "Technologies", type: "tags", helpText: "Enter one technology per line." },
    { name: "image", label: "Image URL or local path", type: "text", maxLength: 2048 },
    { name: "github_url", label: "GitHub URL", type: "url", maxLength: 2048 },
    { name: "live_url", label: "Demo URL", type: "url", maxLength: 2048 },
    { name: "author", label: "Author or team", type: "text", maxLength: 160 },
    { name: "tags", label: "Project tags", type: "tags", helpText: "Enter one tag per line." },
    { name: "display_order", label: "Display order", type: "number", defaultValue: "0" },
    { name: "published", label: "Published", type: "toggle", defaultValue: true },
  ],
  team_members: [
    { name: "source_id", label: "Existing roster ID", type: "number" },
    { name: "name", label: "Name", type: "text", required: true, maxLength: 160 },
    { name: "role", label: "Role", type: "text", required: true, maxLength: 160 },
    { name: "department", label: "Department", type: "text", maxLength: 160 },
    { name: "category", label: "Directory category", type: "text", maxLength: 100 },
    { name: "bio", label: "Biography", type: "textarea", maxLength: 5000 },
    { name: "responsibilities", label: "Responsibilities", type: "textarea", maxLength: 5000 },
    { name: "email", label: "Email", type: "email", maxLength: 254 },
    { name: "linkedin", label: "LinkedIn URL", type: "url", maxLength: 2048 },
    { name: "github", label: "GitHub URL", type: "url", maxLength: 2048 },
    { name: "instagram", label: "Instagram URL", type: "url", maxLength: 2048 },
    { name: "image", label: "Portrait URL or local path", type: "text", maxLength: 2048 },
    { name: "show_portrait", label: "Show portrait", type: "toggle", defaultValue: true },
    { name: "display_order", label: "Display order", type: "number", defaultValue: "0" },
    { name: "published", label: "Published", type: "toggle", defaultValue: true },
  ],
  gallery_items: [
    { name: "src", label: "Image URL or local path", type: "text", required: true, maxLength: 2048 },
    { name: "alt", label: "Accessible image description", type: "text", required: true, maxLength: 500 },
    { name: "caption", label: "Caption", type: "text", maxLength: 240 },
    { name: "category", label: "Category", type: "text", maxLength: 100 },
    { name: "date", label: "Photo date", type: "date" },
    { name: "display_order", label: "Display order", type: "number", defaultValue: "0" },
    { name: "published", label: "Published", type: "toggle", defaultValue: true },
  ],
};

const INPUT_CLASS =
  "min-h-11 w-full rounded-xl border border-white/10 bg-[#080B12] px-3 py-2.5 font-body text-sm text-white outline-none transition-colors focus:border-[#28B8FF]/60";

function emptyForm(fields: FieldDefinition[]) {
  return Object.fromEntries(
    fields.map((field) => [
      field.name,
      field.defaultValue ?? (field.type === "toggle" ? false : ""),
    ]),
  ) as Record<string, FormValue>;
}

function toLocalDateTime(value: unknown) {
  if (typeof value !== "string" || !value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
}

function formValue(field: FieldDefinition, record: ContentRecord): FormValue {
  const value = record[field.name];
  if (field.type === "toggle") return value === true;
  if (field.type === "tags") {
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string").join("\n")
      : "";
  }
  if (field.type === "datetime-local") return toLocalDateTime(value);
  if (field.type === "date" && typeof value === "string") {
    return value.slice(0, 10);
  }
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  return "";
}

function makePayload(
  fields: FieldDefinition[],
  values: Record<string, FormValue>,
) {
  const payload: Record<string, unknown> = {};

  for (const field of fields) {
    const value = values[field.name];
    if (field.type === "toggle") {
      payload[field.name] = value === true;
    } else if (field.type === "tags") {
      payload[field.name] = String(value)
        .split(/\r?\n/)
        .map((item) => item.trim())
        .filter(Boolean);
    } else if (field.type === "number") {
      payload[field.name] =
        String(value).trim() === "" ? null : Number(value);
    } else if (field.type === "datetime-local") {
      const date = String(value).trim();
      payload[field.name] = date ? new Date(date).toISOString() : null;
    } else if (field.type === "date") {
      payload[field.name] = String(value).trim() || null;
    } else {
      payload[field.name] = String(value).trim() || null;
    }
  }

  return payload;
}

function recordTitle(table: ContentTable, record: ContentRecord) {
  const field = table === "team_members" ? "name" : table === "gallery_items" ? "caption" : "title";
  const title = record[field];
  return typeof title === "string" && title.trim()
    ? title
    : table === "gallery_items"
      ? "Gallery image"
      : `Record ${record.id.slice(0, 8)}`;
}

function recordSubtitle(table: ContentTable, record: ContentRecord) {
  const fields =
    table === "events"
      ? ["venue", "event_date"]
      : table === "projects"
        ? ["category", "author"]
        : table === "team_members"
          ? ["role", "department"]
          : ["category", "date"];
  return fields
    .map((field) => record[field])
    .filter((value): value is string => typeof value === "string" && Boolean(value))
    .join(" · ");
}

async function responsePayload(response: Response): Promise<Record<string, unknown>> {
  const payload: unknown = await response.json();
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    throw new Error("The content service returned an invalid response.");
  }
  return payload as Record<string, unknown>;
}

function parseRecords(value: unknown): ContentRecord[] {
  if (!Array.isArray(value)) {
    throw new Error("The content service returned an invalid record list.");
  }
  return value.map((record) => {
    if (
      typeof record !== "object" ||
      record === null ||
      Array.isArray(record) ||
      !("id" in record) ||
      (typeof record.id !== "string" && typeof record.id !== "number")
    ) {
      throw new Error("The content service returned an invalid record.");
    }
    return { ...record, id: String(record.id) };
  });
}

export default function ContentStudio({ table }: { table: ContentTable }) {
  const fields = CONTENT_FIELDS[table];
  const [records, setRecords] = useState<ContentRecord[]>([]);
  const [values, setValues] = useState<Record<string, FormValue>>(() =>
    emptyForm(fields),
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/content/${table}`, {
        cache: "no-store",
      });
      const payload = await responsePayload(response);
      if (!response.ok) {
        throw new Error(
          typeof payload.error === "string"
            ? payload.error
            : "Unable to load records.",
        );
      }
      if (payload.configured === false) {
        setConfigured(false);
        setRecords([]);
        setError(
          typeof payload.error === "string"
            ? payload.error
            : "Supabase server configuration is missing.",
        );
        return;
      }
      setConfigured(true);
      setRecords(parseRecords(payload.data));
    } catch (loadError) {
      setConfigured(null);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load records.",
      );
    } finally {
      setLoading(false);
    }
  }, [table]);

  useEffect(() => {
    void Promise.resolve().then(loadRecords);
  }, [loadRecords]);

  const filteredRecords = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return records;
    return records.filter((record) =>
      Object.values(record)
        .filter((value): value is string => typeof value === "string")
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [query, records]);

  const resetForm = () => {
    setValues(emptyForm(fields));
    setEditingId(null);
    setError("");
    setNotice("");
  };

  const updateValue = (name: string, value: FormValue) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");

    for (const field of fields) {
      const value = values[field.name];
      if (
        field.required &&
        typeof value === "string" &&
        !value.trim()
      ) {
        setError(`${field.label} is required.`);
        return;
      }
    }

    let payload: Record<string, unknown>;
    try {
      payload = makePayload(fields, values);
    } catch {
      setError("Enter a valid date and time.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`/api/admin/content/${table}`, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingId ? { ...payload, id: editingId } : payload,
        ),
      });
      const result = await responsePayload(response);
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Unable to save this record.",
        );
      }
      setNotice(editingId ? "Changes saved." : "Record created.");
      setValues(emptyForm(fields));
      setEditingId(null);
      await loadRecords();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save this record.",
      );
    } finally {
      setSaving(false);
    }
  };

  const editRecord = (record: ContentRecord) => {
    setValues(
      Object.fromEntries(
        fields.map((field) => [field.name, formValue(field, record)]),
      ),
    );
    setEditingId(record.id);
    setError("");
    setNotice("");
  };

  const deleteRecord = async (record: ContentRecord) => {
    const title = recordTitle(table, record);
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/content/${table}?id=${encodeURIComponent(record.id)}`,
        { method: "DELETE" },
      );
      const result = await responsePayload(response);
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Unable to delete this record.",
        );
      }
      if (editingId === record.id) resetForm();
      setNotice("Record deleted.");
      await loadRecords();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete this record.",
      );
    }
  };

  const importVerifiedRoster = async () => {
    const sourceIds = new Set(
      records
        .map((record) => record.source_id)
        .filter((id): id is number => typeof id === "number"),
    );
    const missingMembers = teamDirectoryMembers.filter(
      (member) =>
        typeof member.id === "number" && !sourceIds.has(member.id),
    );
    if (missingMembers.length === 0) return;
    if (
      !window.confirm(
        `Import ${missingMembers.length} existing, verified team profiles into Supabase?`,
      )
    ) {
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");
    try {
      for (const member of missingMembers) {
        const response = await fetch(`/api/admin/content/${table}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source_id: member.id,
            name: member.name,
            role: member.role,
            department: member.department,
            category: member.category ?? member.department,
            bio: member.bio ?? null,
            responsibilities: member.responsibilities ?? null,
            email: member.email ?? null,
            linkedin: member.linkedin ?? null,
            github: member.github ?? null,
            instagram: member.instagram ?? null,
            image: member.image ?? null,
            show_portrait: member.showPortrait ?? true,
            display_order: teamDirectoryMembers.indexOf(member),
            published: true,
          }),
        });
        const result = await responsePayload(response);
        if (!response.ok) {
          throw new Error(
            typeof result.error === "string"
              ? `Could not import ${member.name}: ${result.error}`
              : `Could not import ${member.name}.`,
          );
        }
      }
      setNotice(`${missingMembers.length} existing team profiles imported.`);
    } catch (importError) {
      setError(
        importError instanceof Error
          ? importError.message
          : "Unable to import the verified roster.",
      );
    } finally {
      await loadRecords();
      setSaving(false);
    }
  };

  const title =
    table === "team_members"
      ? "Team directory"
      : table === "gallery_items"
        ? "Gallery"
        : table === "events"
          ? "Events"
          : "Projects";
  const missingRosterMembers =
    table === "team_members"
      ? teamDirectoryMembers.filter(
          (member) =>
            typeof member.id === "number" &&
            !records.some((record) => record.source_id === member.id),
        ).length
      : 0;
  const canCreate =
    configured === true && (table !== "team_members" || records.length > 0);

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            Content management
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-white">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => void loadRecords()}
          disabled={loading || saving}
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
              Configure the Supabase URL and server-only service role key, then apply the migrations in supabase/migrations/.
            </span>
          )}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-xl border border-emerald-300/20 bg-emerald-300/[0.04] p-3 text-sm text-emerald-200">
          {notice}
        </p>
      )}

      {table === "team_members" &&
        configured === true &&
        missingRosterMembers > 0 && (
          <div className="flex flex-col gap-3 rounded-xl border border-[#28B8FF]/15 bg-[#28B8FF]/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-[#D5DEEA]">
              {missingRosterMembers} existing profiles from the verified chapter directory are not in Supabase yet.
              Import them before adding new profiles so the public directory stays complete.
            </p>
            <button
              type="button"
              onClick={() => void importVerifiedRoster()}
              disabled={saving}
              className="min-h-11 shrink-0 rounded-xl bg-[#28B8FF] px-4 font-heading text-xs font-semibold text-[#07111F] transition-colors hover:bg-[#7DD3FC] disabled:opacity-50"
            >
              Import verified roster
            </button>
          </div>
        )}

      {canCreate && (
        <form
          onSubmit={submitForm}
          aria-busy={saving}
          className="glass-card rounded-2xl p-4 sm:p-6"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-heading text-sm font-semibold text-white">
              {editingId ? "Edit record" : "Add a record"}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="min-h-11 font-mono text-[10px] uppercase tracking-widest text-[#B7C7DA] hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label
                key={field.name}
                htmlFor={`${table}-${field.name}`}
                className={`block ${field.type === "textarea" || field.type === "tags" ? "md:col-span-2" : ""}`}
              >
                {field.type === "toggle" ? (
                  <span className="flex min-h-11 items-center gap-3 font-body text-sm text-[#D5DEEA]">
                    <input
                      id={`${table}-${field.name}`}
                      type="checkbox"
                      checked={values[field.name] === true}
                      onChange={(event) =>
                        updateValue(field.name, event.currentTarget.checked)
                      }
                      className="h-4 w-4 accent-[#28B8FF]"
                    />
                    {field.label}
                  </span>
                ) : (
                  <>
                    <span className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-[#B7C7DA]">
                      {field.label}
                      {field.required && <span aria-hidden="true"> *</span>}
                    </span>
                    {field.type === "textarea" || field.type === "tags" ? (
                      <textarea
                        id={`${table}-${field.name}`}
                        required={field.required}
                        maxLength={field.maxLength}
                        rows={field.type === "tags" ? 3 : 4}
                        value={String(values[field.name] ?? "")}
                        onChange={(event) =>
                          updateValue(field.name, event.currentTarget.value)
                        }
                        className={INPUT_CLASS}
                      />
                    ) : field.type === "select" ? (
                      <select
                        id={`${table}-${field.name}`}
                        required={field.required}
                        value={String(values[field.name] ?? "")}
                        onChange={(event) =>
                          updateValue(field.name, event.currentTarget.value)
                        }
                        className={INPUT_CLASS}
                      >
                        {(field.options ?? []).map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={`${table}-${field.name}`}
                        type={field.type}
                        required={field.required}
                        maxLength={field.maxLength}
                        value={String(values[field.name] ?? "")}
                        onChange={(event) =>
                          updateValue(field.name, event.currentTarget.value)
                        }
                        className={INPUT_CLASS}
                      />
                    )}
                    {field.helpText && (
                      <span className="mt-1.5 block font-body text-xs text-[#9B90A7]">
                        {field.helpText}
                      </span>
                    )}
                  </>
                )}
              </label>
            ))}
          </div>
          <button
            type="submit"
            disabled={saving}
            className="mt-5 min-h-11 rounded-xl bg-[#28B8FF] px-5 font-heading text-xs font-semibold text-[#07111F] transition-colors hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Saving…" : editingId ? "Save changes" : "Create record"}
          </button>
        </form>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-heading text-sm font-semibold text-white">
          Records <span className="text-[#9B90A7]">({records.length})</span>
        </h3>
        <label className="block sm:w-72">
          <span className="sr-only">Search {title.toLowerCase()}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder={`Search ${title.toLowerCase()}`}
            className={INPUT_CLASS}
          />
        </label>
      </div>

      {loading ? (
        <p role="status" className="py-8 text-center text-sm text-[#B7C7DA]">
          Loading {title.toLowerCase()}…
        </p>
      ) : filteredRecords.length > 0 ? (
        <div className="grid gap-3">
          {filteredRecords.map((record) => {
            const status =
              table === "events"
                ? record.status
                : record.published === false
                  ? "draft"
                  : "published";
            return (
              <article
                key={record.id}
                className="glass-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h4 className="break-words font-heading text-sm font-semibold text-white">
                    {recordTitle(table, record)}
                  </h4>
                  <p className="mt-1 break-words font-body text-xs text-[#B7C7DA]">
                    {recordSubtitle(table, record) || "No additional details"}
                  </p>
                  {typeof status === "string" && (
                    <span className="mt-2 inline-flex rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-[#D5DEEA]">
                      {status}
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => editRecord(record)}
                    disabled={saving}
                    className="min-h-11 rounded-lg border border-white/10 px-3 font-mono text-[9px] uppercase tracking-widest text-[#D5DEEA] hover:border-[#28B8FF]/40 hover:text-white disabled:opacity-50"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteRecord(record)}
                    disabled={saving}
                    className="min-h-11 rounded-lg border border-red-300/15 px-3 font-mono text-[9px] uppercase tracking-widest text-red-200 hover:border-red-300/40 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="glass-card rounded-2xl px-5 py-10 text-center">
          <p className="font-heading text-sm font-semibold text-white">
            {query ? "No matching records" : `No ${title.toLowerCase()} yet`}
          </p>
          <p className="mt-2 font-body text-sm text-[#B7C7DA]">
            {query
              ? "Try another search term."
              : configured === true
                ? "Create a record above when the chapter confirms its details."
                : "Published content will appear here after the content service is configured."}
          </p>
        </div>
      )}
    </section>
  );
}
