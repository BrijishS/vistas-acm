import { describe, expect, it } from "vitest";
import { buildContactMailto } from "./contact";

describe("buildContactMailto", () => {
  it("addresses the verified chapter contact and safely encodes message details", () => {
    const mailto = buildContactMailto({
      name: "Riya & Co",
      email: "riya@example.edu",
      branchYear: "CSE, 2nd year",
      interest: "AI & Machine Learning",
      message: "I would like to learn more.",
    });

    expect(mailto).toMatch(/^mailto:nudayakumar\.se@vistas\.ac\.in\?/);
    expect(mailto).toContain("subject=VISTAS%20ACM%20enquiry%20from%20Riya%20%26%20Co");
    expect(decodeURIComponent(mailto)).toContain("Email: riya@example.edu");
    expect(decodeURIComponent(mailto)).toContain("I would like to learn more.");
  });

  it("does not allow line breaks in the email subject", () => {
    const mailto = buildContactMailto({
      name: "Riya\nSubject: changed",
      email: "riya@example.edu",
      branchYear: "",
      interest: "",
      message: "Hello",
    });
    const subject = new URL(mailto).searchParams.get("subject");

    expect(subject).toBe("VISTAS ACM enquiry from Riya Subject: changed");
  });
});
