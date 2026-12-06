type WriteMode = "create" | "update";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MEMBERSHIP_STATUSES = new Set(["pending", "accepted", "rejected"]);
const EVENT_STATUSES = new Set(["draft", "published", "cancelled"]);

function isOptionalText(
  record: Record<string, unknown>,
  field: string,
  maxLength: number,
  required = false,
) {
  const value = record[field];
  if (value === undefined) return !required;
  if (value === null) return !required;
  return (
    typeof value === "string" &&
    value.length <= maxLength &&
    (!required || value.trim().length > 0)
  );
}

function isOptionalUrl(
  record: Record<string, unknown>,
  field: string,
  allowLocalPath = false,
) {
  const value = record[field];
  if (value === undefined || value === null || value === "") return true;
  if (typeof value !== "string") return false;
  if (
    allowLocalPath &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !value.split("/").includes("..")
  ) {
    return true;
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isStringArray(value: unknown, maximumItems = 40) {
  return (
    Array.isArray(value) &&
    value.length <= maximumItems &&
    value.every(
      (item) => typeof item === "string" && item.trim().length <= 100,
    )
  );
}

function isOptionalInteger(record: Record<string, unknown>, field: string) {
  const value = record[field];
  return (
    value === undefined ||
    value === null ||
    (typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 100_000)
  );
}

function isOptionalBoolean(record: Record<string, unknown>, field: string) {
  const value = record[field];
  return value === undefined || typeof value === "boolean";
}

function isOptionalDateTime(record: Record<string, unknown>, field: string) {
  const value = record[field];
  return (
    value === undefined ||
    value === null ||
    (typeof value === "string" && Number.isFinite(Date.parse(value)))
  );
}

export function validateAdminContentRecord(
  table: string,
  record: Record<string, unknown>,
  mode: WriteMode,
): string | null {
  if (table === "events") {
    if (
      !isOptionalText(record, "title", 160, mode === "create") ||
      !isOptionalText(record, "description", 5000, mode === "create") ||
      !isOptionalText(record, "venue", 240) ||
      !isOptionalDateTime(record, "event_date") ||
      !isOptionalUrl(record, "poster", true) ||
      !isOptionalUrl(record, "registration_link") ||
      !isOptionalInteger(record, "display_order") ||
      !isOptionalBoolean(record, "published") ||
      (record.tags !== undefined && !isStringArray(record.tags)) ||
      (record.status !== undefined &&
        (typeof record.status !== "string" ||
          !EVENT_STATUSES.has(record.status))) ||
      (mode === "create" && !EVENT_STATUSES.has(String(record.status ?? "draft")))
    ) {
      return "Provide a valid event title, description, date, links, tags and publication status.";
    }
  }

  if (table === "projects") {
    if (
      !isOptionalText(record, "title", 160, mode === "create") ||
      !isOptionalText(record, "description", 5000, mode === "create") ||
      !isOptionalText(record, "category", 100) ||
      !isOptionalText(record, "author", 160) ||
      !isOptionalUrl(record, "image", true) ||
      !isOptionalUrl(record, "github_url") ||
      !isOptionalUrl(record, "live_url") ||
      !isOptionalInteger(record, "display_order") ||
      !isOptionalBoolean(record, "published") ||
      (record.tech_stack !== undefined && !isStringArray(record.tech_stack)) ||
      (record.tags !== undefined && !isStringArray(record.tags))
    ) {
      return "Provide a valid project title, description, links, technologies and tags.";
    }
  }

  if (table === "team_members") {
    if (
      !isOptionalText(record, "name", 160, mode === "create") ||
      !isOptionalText(record, "role", 160, mode === "create") ||
      !isOptionalText(record, "department", 160) ||
      !isOptionalText(record, "category", 100) ||
      !isOptionalText(record, "bio", 5000) ||
      !isOptionalText(record, "responsibilities", 5000) ||
      !isOptionalText(record, "email", 254) ||
      !isOptionalUrl(record, "linkedin") ||
      !isOptionalUrl(record, "github") ||
      !isOptionalUrl(record, "instagram") ||
      !isOptionalUrl(record, "image", true) ||
      !isOptionalInteger(record, "source_id") ||
      !isOptionalInteger(record, "display_order") ||
      !isOptionalBoolean(record, "show_portrait") ||
      !isOptionalBoolean(record, "published")
    ) {
      return "Provide a valid team member name, role, profile links and publication settings.";
    }

    if (
      record.email !== undefined &&
      record.email !== null &&
      record.email !== "" &&
      (typeof record.email !== "string" || !EMAIL_PATTERN.test(record.email))
    ) {
      return "Enter a valid team member email address.";
    }
  }

  if (table === "gallery_items") {
    if (
      !isOptionalText(record, "src", 2048, mode === "create") ||
      !isOptionalText(record, "alt", 500, mode === "create") ||
      !isOptionalText(record, "caption", 240) ||
      !isOptionalText(record, "category", 100) ||
      !isOptionalUrl(record, "src", true) ||
      !isOptionalInteger(record, "display_order") ||
      !isOptionalBoolean(record, "published") ||
      (record.date !== undefined &&
        record.date !== null &&
        (typeof record.date !== "string" ||
          !/^\d{4}-\d{2}-\d{2}$/.test(record.date) ||
          !Number.isFinite(Date.parse(`${record.date}T00:00:00Z`))))
    ) {
      return "Provide a valid gallery image, accessible description, date and publication settings.";
    }
  }

  if (table === "membership_registrations") {
    if (
      !isOptionalText(record, "name", 120, mode === "create") ||
      !isOptionalText(record, "email", 254, mode === "create") ||
      !isOptionalText(record, "department", 120) ||
      !isOptionalText(record, "year", 40) ||
      (record.interests !== undefined && !isStringArray(record.interests, 20)) ||
      (record.status !== undefined &&
        (typeof record.status !== "string" ||
          !MEMBERSHIP_STATUSES.has(record.status)))
    ) {
      return "Provide valid membership details and a supported review status.";
    }

    if (
      record.email !== undefined &&
      record.email !== null &&
      (typeof record.email !== "string" || !EMAIL_PATTERN.test(record.email))
    ) {
      return "Enter a valid membership email address.";
    }
  }

  return null;
}
