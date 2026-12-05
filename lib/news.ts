export const NEWS_CATEGORIES = [
  "announcement",
  "technical_article",
  "event_summary",
  "student_achievement",
  "competition",
  "workshop_report",
  "newsletter",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export interface Announcement {
  id: string;
  title: string;
  summary: string | null;
  body: string | null;
  category: NewsCategory;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at?: string;
}

export function validateAnnouncementRecord(
  record: Record<string, unknown>,
  requireTitle = false,
) {
  if (
    (requireTitle || Object.hasOwn(record, "title")) &&
    (typeof record.title !== "string" ||
      record.title.trim().length === 0 ||
      record.title.trim().length > 160)
  ) {
    return "Title must be between 1 and 160 characters.";
  }
  if (
    Object.hasOwn(record, "summary") &&
    record.summary !== null &&
    (typeof record.summary !== "string" || record.summary.length > 400)
  ) {
    return "Summary must be 400 characters or fewer.";
  }
  if (
    Object.hasOwn(record, "body") &&
    record.body !== null &&
    (typeof record.body !== "string" || record.body.length > 50_000)
  ) {
    return "Content must be 50,000 characters or fewer.";
  }
  if (
    Object.hasOwn(record, "category") &&
    !NEWS_CATEGORIES.some((category) => category === record.category)
  ) {
    return "Choose a supported newsroom category.";
  }
  if (
    Object.hasOwn(record, "published") &&
    typeof record.published !== "boolean"
  ) {
    return "Publication status must be true or false.";
  }
  if (
    Object.hasOwn(record, "published_at") &&
    record.published_at !== null &&
    (typeof record.published_at !== "string" ||
      !Number.isFinite(Date.parse(record.published_at)))
  ) {
    return "Publication date must be a valid timestamp.";
  }
  if (
    record.published === true &&
    (typeof record.published_at !== "string" ||
      !Number.isFinite(Date.parse(record.published_at)))
  ) {
    return "Published updates require a publication timestamp.";
  }
  return null;
}

export function getAnnouncementStatus(
  announcement: Pick<Announcement, "published" | "published_at">,
  now = Date.now(),
) {
  if (!announcement.published) return "Draft";
  if (
    announcement.published_at &&
    Date.parse(announcement.published_at) > now
  ) {
    return "Scheduled";
  }
  return "Published";
}
