import type { Event } from "@/data/events";
import type { GalleryItem } from "@/data/gallery";
import type { Project } from "@/data/projects";
import type { TeamMember } from "@/data/team";

type ContentRecord = Record<string, unknown>;

export function resolvePublicRecords<T>(
  records: T[],
  configured: boolean,
  fallback: T[],
): T[] {
  return configured ? records : fallback;
}

function isRecord(value: unknown): value is ContentRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function safeLink(value: unknown): string | undefined {
  const candidate = text(value);
  if (!candidate) return undefined;

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" || url.protocol === "http:"
      ? candidate
      : undefined;
  } catch {
    return undefined;
  }
}

function safeImage(value: unknown): string | undefined {
  const candidate = text(value);
  if (!candidate) return undefined;
  if (candidate.startsWith("/") && !candidate.startsWith("//")) return candidate;
  return safeLink(candidate);
}

export function mapPublicEvent(value: unknown): Event | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  const title = text(value.title);
  if (!title) return null;

  const timestamp =
    typeof value.event_date === "string" ? Date.parse(value.event_date) : NaN;
  const date = Number.isFinite(timestamp)
    ? new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeZone: "Asia/Kolkata",
      }).format(timestamp)
    : "Date to be announced";

  return {
    id: value.id,
    title,
    description: text(value.description) ?? "",
    date,
    venue: text(value.venue) ?? "Venue to be announced",
    type:
      !Number.isFinite(timestamp) || timestamp >= Date.now()
        ? "upcoming"
        : "past",
    poster: safeImage(value.poster),
    registrationLink: safeLink(value.registration_link),
    tags: strings(value.tags),
  };
}

export function mapPublicProject(value: unknown): Project | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  const title = text(value.title);
  if (!title) return null;

  return {
    id: value.id,
    title,
    description: text(value.description) ?? "",
    category: text(value.category),
    techStack: strings(value.tech_stack),
    image: safeImage(value.image),
    githubUrl: safeLink(value.github_url),
    liveUrl: safeLink(value.live_url),
    tags: strings(value.tags),
    author: text(value.author),
  };
}

export function mapPublicGalleryItem(value: unknown): GalleryItem | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  const src = safeImage(value.src);
  const alt = text(value.alt);
  if (!src || !alt) return null;

  return {
    id: value.id,
    src,
    alt,
    caption: text(value.caption) ?? alt,
    category: text(value.category) ?? "Chapter",
    date: text(value.date),
  };
}

export function mapPublicTeamMember(value: unknown): TeamMember | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  const name = text(value.name);
  const role = text(value.role);
  if (!name || !role) return null;

  const sourceId =
    typeof value.source_id === "number" && Number.isInteger(value.source_id)
      ? value.source_id
      : undefined;

  return {
    id: sourceId ?? value.id,
    name,
    role,
    department: text(value.department) ?? "VISTAS ACM",
    category: text(value.category),
    bio: text(value.bio),
    responsibilities: text(value.responsibilities),
    achievements: text(value.achievements),
    email: text(value.email),
    showPortrait: value.show_portrait !== false,
    linkedin: safeLink(value.linkedin),
    github: safeLink(value.github),
    instagram: safeLink(value.instagram),
    image: safeImage(value.image),
  };
}
