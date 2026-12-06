import { describe, expect, it } from "vitest";
import { validateAdminContentRecord } from "./admin-content";

describe("validateAdminContentRecord", () => {
  it("requires event essentials and accepts valid published event details", () => {
    expect(validateAdminContentRecord("events", { status: "published" }, "create"))
      .toBeTruthy();
    expect(
      validateAdminContentRecord(
        "events",
        {
          title: "Chapter workshop",
          description: "A verified event description.",
          status: "published",
          event_date: "2026-12-10T10:00:00.000Z",
          poster: "/images/workshop.png",
          tags: ["Workshop"],
        },
        "create",
      ),
    ).toBeNull();
  });

  it("rejects unsafe project links and invalid team email addresses", () => {
    expect(
      validateAdminContentRecord(
        "projects",
        {
          title: "Project",
          description: "Details",
          github_url: "javascript:alert(1)",
        },
        "create",
      ),
    ).toBeTruthy();
    expect(
      validateAdminContentRecord(
        "team_members",
        { name: "Member", role: "Student Lead", email: "not-an-email" },
        "create",
      ),
    ).toBeTruthy();
  });

  it("validates partial membership status changes without requiring the full record", () => {
    expect(
      validateAdminContentRecord(
        "membership_registrations",
        { status: "accepted" },
        "update",
      ),
    ).toBeNull();
    expect(
      validateAdminContentRecord(
        "membership_registrations",
        { status: "unknown" },
        "update",
      ),
    ).toBeTruthy();
  });
});
