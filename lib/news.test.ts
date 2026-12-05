import { describe, expect, it } from "vitest";
import {
  getAnnouncementStatus,
  validateAnnouncementRecord,
} from "./news";

describe("newsroom publication records", () => {
  it("requires a title and a valid category when creating an update", () => {
    expect(validateAnnouncementRecord({}, true)).toContain("Title");
    expect(
      validateAnnouncementRecord(
        { title: "   ", category: "announcement" },
        true,
      ),
    ).toContain("Title");
    expect(
      validateAnnouncementRecord(
        { title: "Chapter note", category: "made_up" },
        true,
      ),
    ).toContain("category");
    expect(
      validateAnnouncementRecord(
        { title: "Chapter note", category: "announcement" },
        true,
      ),
    ).toBeNull();
  });

  it("requires a valid publication timestamp before an update can be public", () => {
    expect(
      validateAnnouncementRecord({ published: true, published_at: null }),
    ).toContain("timestamp");
    expect(
      validateAnnouncementRecord({
        published: true,
        published_at: "not-a-date",
      }),
    ).toContain("timestamp");
    expect(
      validateAnnouncementRecord({
        published: true,
        published_at: "2026-12-05T05:30:00.000Z",
      }),
    ).toBeNull();
    expect(
      validateAnnouncementRecord({ published: false, published_at: null }),
    ).toBeNull();
  });

  it("distinguishes scheduled updates from drafts and published records", () => {
    const now = Date.parse("2026-12-05T05:30:00.000Z");
    expect(
      getAnnouncementStatus(
        { published: false, published_at: null },
        now,
      ),
    ).toBe("Draft");
    expect(
      getAnnouncementStatus(
        { published: true, published_at: "2026-12-05T06:30:00.000Z" },
        now,
      ),
    ).toBe("Scheduled");
    expect(
      getAnnouncementStatus(
        { published: true, published_at: "2026-12-05T05:30:00.000Z" },
        now,
      ),
    ).toBe("Published");
  });
});
