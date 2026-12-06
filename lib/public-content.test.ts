import { describe, expect, it } from "vitest";
import {
  mapPublicEvent,
  mapPublicGalleryItem,
  mapPublicProject,
  mapPublicTeamMember,
  resolvePublicRecords,
} from "./public-content";

describe("public content mappings", () => {
  it("does not restore local records over an intentionally empty published list", () => {
    const fallback = [{ id: "local-profile" }];

    expect(resolvePublicRecords([], true, fallback)).toEqual([]);
    expect(resolvePublicRecords([], false, fallback)).toEqual(fallback);
  });

  it("maps database event fields and preserves an undated event as upcoming", () => {
    expect(
      mapPublicEvent({
        id: "event-1",
        title: "Verified workshop",
        event_date: null,
        registration_link: "https://example.edu/register",
        tags: ["Workshop"],
      }),
    ).toMatchObject({
      id: "event-1",
      title: "Verified workshop",
      date: "Date to be announced",
      type: "upcoming",
      registrationLink: "https://example.edu/register",
      tags: ["Workshop"],
    });
  });

  it("maps project database fields and rejects executable URLs", () => {
    expect(
      mapPublicProject({
        id: "project-1",
        title: "Verified project",
        tech_stack: ["TypeScript"],
        github_url: "javascript:alert(1)",
        image: "/images/project.png",
      }),
    ).toMatchObject({
      id: "project-1",
      techStack: ["TypeScript"],
      githubUrl: undefined,
      image: "/images/project.png",
    });
  });

  it("requires a safe image and descriptive text for gallery entries", () => {
    expect(
      mapPublicGalleryItem({
        id: "gallery-1",
        src: "https://example.edu/photo.jpg",
        alt: "Students at a workshop",
      }),
    ).toMatchObject({
      id: "gallery-1",
      caption: "Students at a workshop",
      category: "Chapter",
    });
    expect(
      mapPublicGalleryItem({
        id: "gallery-2",
        src: "javascript:alert(1)",
        alt: "Unsafe URL",
      }),
    ).toBeNull();
  });

  it("maps team member source ids and verified profile fields", () => {
    expect(
      mapPublicTeamMember({
        id: "uuid-1",
        source_id: 7,
        name: "A. Member",
        role: "Student Chairperson",
        department: "Executive Council",
        linkedin: "https://www.linkedin.com/in/member",
      }),
    ).toMatchObject({
      id: 7,
      name: "A. Member",
      role: "Student Chairperson",
      linkedin: "https://www.linkedin.com/in/member",
    });
  });
});
