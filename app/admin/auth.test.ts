import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSession,
  verifyAdminPassword,
  verifyAdminSession,
} from "./auth";

const PASSWORD = "Local-Only-Admin-Passphrase";
const SESSION_SECRET = "local-test-session-secret-with-more-than-32-bytes";

let originalPassword: string | undefined;
let originalSessionSecret: string | undefined;

beforeEach(() => {
  originalPassword = process.env.ADMIN_PASSWORD;
  originalSessionSecret = process.env.ADMIN_SESSION_SECRET;
  process.env.ADMIN_PASSWORD = PASSWORD;
  process.env.ADMIN_SESSION_SECRET = SESSION_SECRET;
});

afterEach(() => {
  if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = originalPassword;

  if (originalSessionSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = originalSessionSecret;

  vi.useRealTimers();
});

describe("admin authentication", () => {
  it("rejects incomplete or undersized server configuration", () => {
    process.env.ADMIN_PASSWORD = "short";
    expect(verifyAdminPassword("short")).toBe(false);
    expect(createAdminSession()).toBeNull();

    process.env.ADMIN_PASSWORD = PASSWORD;
    process.env.ADMIN_SESSION_SECRET = "too-short";
    expect(createAdminSession()).toBeNull();
  });

  it("verifies the configured password and rejects invalid credentials", () => {
    expect(verifyAdminPassword(PASSWORD)).toBe(true);
    expect(verifyAdminPassword("incorrect-password")).toBe(false);
  });

  it("accepts signed sessions and rejects tampered or rotated-password sessions", () => {
    const session = createAdminSession();
    expect(session).not.toBeNull();
    if (!session) throw new Error("Expected an admin session to be created.");
    expect(verifyAdminSession(session)).toBe(true);

    const [issuedAt, signature] = session.split(".");
    const changedSignature = `${signature[0] === "0" ? "1" : "0"}${signature.slice(1)}`;
    expect(verifyAdminSession(`${issuedAt}.${changedSignature}`)).toBe(false);

    process.env.ADMIN_PASSWORD = "A different secure password";
    expect(verifyAdminSession(session)).toBe(false);
  });

  it("rejects sessions after the eight-hour lifetime", () => {
    vi.useFakeTimers();
    const issuedAt = new Date("2026-01-01T00:00:00.000Z");
    vi.setSystemTime(issuedAt);
    const session = createAdminSession();

    vi.setSystemTime(new Date(issuedAt.getTime() + (ADMIN_SESSION_MAX_AGE_SECONDS + 1) * 1000));
    expect(verifyAdminSession(session ?? undefined)).toBe(false);
  });
});
