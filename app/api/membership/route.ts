import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

interface MembershipPayload {
  name: string;
  email: string;
  department: string;
  year: string;
  interests: string[];
}

function isMembershipPayload(value: unknown): value is MembershipPayload {
  if (!value || typeof value !== "object") return false;
  const payload = value as Record<string, unknown>;
  return (
    typeof payload.name === "string" &&
    payload.name.trim().length >= 2 &&
    payload.name.length <= 120 &&
    typeof payload.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) &&
    payload.email.length <= 254 &&
    typeof payload.department === "string" &&
    payload.department.length <= 120 &&
    typeof payload.year === "string" &&
    payload.year.length <= 40 &&
    Array.isArray(payload.interests) &&
    payload.interests.every(
      (interest) => typeof interest === "string" && interest.length <= 80,
    )
  );
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isMembershipPayload(payload)) {
    return NextResponse.json(
      { error: "Please provide a valid name, email, department and year." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Membership registration is not configured. Please contact the chapter directly.",
      },
      { status: 503 },
    );
  }

  const { error } = await supabase.from("membership_registrations").insert({
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    department: payload.department,
    year: payload.year,
    interests: payload.interests,
  });

  if (error) {
    console.error("Membership registration failed:", error.message);
    return NextResponse.json(
      { error: "We could not save your registration. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { received: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
