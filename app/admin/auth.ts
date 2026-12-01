import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "neon_syndicate_admin";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

interface AdminAuthConfig {
  password: string;
  sessionSecret: string;
}

function getSessionSigningKey(config: AdminAuthConfig) {
  return createHmac("sha256", config.sessionSecret).update(`admin-session:${config.password}`).digest();
}

function getAdminAuthConfig(): AdminAuthConfig | null {
  const password = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!password || password.length < 12 || !sessionSecret || Buffer.byteLength(sessionSecret) < 32) {
    return null;
  }

  return { password, sessionSecret };
}

export function isAdminAuthConfigured() {
  return getAdminAuthConfig() !== null;
}

export function verifyAdminPassword(password: string) {
  const config = getAdminAuthConfig();
  if (!config || password.length > 1024) return false;

  const submittedDigest = createHash("sha256").update(password, "utf8").digest();
  const configuredDigest = createHash("sha256").update(config.password, "utf8").digest();
  return timingSafeEqual(submittedDigest, configuredDigest);
}

export function createAdminSession() {
  const config = getAdminAuthConfig();
  if (!config) return null;

  const issuedAt = Math.floor(Date.now() / 1000).toString();
  const signature = createHmac("sha256", getSessionSigningKey(config)).update(issuedAt).digest("hex");
  return `${issuedAt}.${signature}`;
}

export function verifyAdminSession(token: string | undefined) {
  const config = getAdminAuthConfig();
  if (!config || !token) return false;

  const [issuedAtText, signature, ...extraParts] = token.split(".");
  if (
    extraParts.length > 0 ||
    !/^\d{1,12}$/.test(issuedAtText) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return false;
  }

  const issuedAt = Number(issuedAtText);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(issuedAt) || issuedAt > now + 60 || now - issuedAt > ADMIN_SESSION_MAX_AGE_SECONDS) {
    return false;
  }

  const expected = createHmac("sha256", getSessionSigningKey(config)).update(issuedAtText).digest();
  const actual = Buffer.from(signature, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
