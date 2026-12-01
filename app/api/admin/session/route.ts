import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSession,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from "@/app/admin/auth";

interface PasswordPayload {
  password: string;
}

function isPasswordPayload(value: unknown): value is PasswordPayload {
  return (
    typeof value === "object" &&
    value !== null &&
    "password" in value &&
    typeof value.password === "string" &&
    value.password.length > 0 &&
    value.password.length <= 1024
  );
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: "Send credentials as JSON." }, { status: 415 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    throw error;
  }

  if (!isPasswordPayload(payload)) {
    return NextResponse.json({ error: "Enter a valid password." }, { status: 400 });
  }

  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "Admin sign-in is not configured. Set ADMIN_PASSWORD (12+ characters) and ADMIN_SESSION_SECRET (32+ characters) on the server." },
      { status: 503 },
    );
  }

  if (!verifyAdminPassword(payload.password)) {
    return NextResponse.json({ error: "Unable to sign in with those credentials." }, { status: 401 });
  }

  const session = createAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin sign-in is not configured." }, { status: 503 });
  }

  const response = NextResponse.json({ authenticated: true }, {
    headers: { "Cache-Control": "no-store" },
  });
  response.cookies.set(ADMIN_SESSION_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ signedOut: true }, {
    headers: { "Cache-Control": "no-store" },
  });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: 0,
  });
  return response;
}
