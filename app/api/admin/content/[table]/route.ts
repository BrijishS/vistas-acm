import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSession,
} from "@/app/admin/auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { validateAnnouncementRecord } from "@/lib/news";
import { validateAdminContentRecord } from "@/lib/admin-content";

const TABLES = new Set([
  "team_members",
  "events",
  "projects",
  "announcements",
  "gallery_items",
  "membership_registrations",
  "activity_logs",
]);

const FIELD_ALLOWLISTS: Record<string, Set<string>> = {
  team_members: new Set([
    "source_id","name","role","department","category","bio","responsibilities",
    "email","linkedin","github","instagram","image","show_portrait",
    "display_order","published","created_at","updated_at",
  ]),
  events: new Set([
    "title","description","event_date","venue","status","poster",
    "registration_link","tags","gallery","created_at","updated_at",
  ]),
  projects: new Set([
    "title","description","category","tech_stack","image","github_url",
    "live_url","author","tags","published","display_order","created_at","updated_at",
  ]),
  announcements: new Set([
    "title","summary","body","category","published","published_at","created_at","updated_at",
  ]),
  gallery_items: new Set([
    "src","alt","caption","category","event_id","date","published",
    "display_order","created_at",
  ]),
  membership_registrations: new Set([
    "name","email","department","year","interests","status","created_at",
  ]),
};

function sanitizeRecord(table: string, payload: unknown) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
  const allowed = FIELD_ALLOWLISTS[table];
  if (!allowed) return null;
  const source = payload as Record<string, unknown>;
  const record: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (key !== "id" && allowed.has(key)) record[key] = value;
  }
  return record;
}

async function isAuthorized() {
  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ table: string }> },
) {
  if (!(await isAuthorized())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { table } = await context.params;
  if (!TABLES.has(table)) {
    return NextResponse.json({ error: "Unknown content type." }, { status: 404 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error: "Supabase server configuration is missing.",
        data: [],
        configured: false,
      },
      { status: 200 },
    );
  }

  let query = supabase
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });
  if (table === "activity_logs") {
    query = query.limit(10);
  }
  const { data, error } = await query;

  if (error) {
    console.error(`Could not load ${table}:`, error.message);
    return NextResponse.json(
      { error: "Unable to load records." },
      { status: 500 },
    );
  }

  return NextResponse.json({ data });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ table: string }> },
) {
  if (!(await isAuthorized())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { table } = await context.params;
  if (!TABLES.has(table) || table === "activity_logs") {
    return NextResponse.json({ error: "Unknown content type." }, { status: 404 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const record = sanitizeRecord(table, payload);
  if (!record) {
    return NextResponse.json({ error: "Invalid record." }, { status: 400 });
  }
  if (table === "announcements") {
    const validationError = validateAnnouncementRecord(record, true);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }
    if (typeof record.title === "string") {
      record.title = record.title.trim();
    }
  } else {
    const validationError = validateAdminContentRecord(table, record, "create");
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase server configuration is missing." },
      { status: 503 },
    );
  }

  const { data, error } = await supabase
    .from(table)
    .insert(record)
    .select()
    .single();

  if (error) {
    console.error(`Could not create ${table}:`, error.message);
    return NextResponse.json(
      { error: "Unable to create the record." },
      { status: 500 },
    );
  }

  await supabase.from("activity_logs").insert({
    action: "created",
    entity_type: table,
    entity_id: data?.id ? String(data.id) : null,
  });

  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ table: string }> },
) {
  if (!(await isAuthorized())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { table } = await context.params;
  if (!TABLES.has(table) || table === "activity_logs") {
    return NextResponse.json({ error: "Unknown content type." }, { status: 404 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const record = sanitizeRecord(table, payload);
  if (!record) {
    return NextResponse.json({ error: "Invalid record." }, { status: 400 });
  }
  if (table === "announcements") {
    const validationError = validateAnnouncementRecord(record);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }
    if (typeof record.title === "string") record.title = record.title.trim();
  } else {
    const validationError = validateAdminContentRecord(table, record, "update");
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }
  }
  const source = payload as Record<string, unknown>;
  const id = source.id;
  if (!id) {
    return NextResponse.json({ error: "Record id is required." }, { status: 400 });
  }
  delete record.id;

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase server configuration is missing." },
      { status: 503 },
    );
  }

  const { data, error } = await supabase
    .from(table)
    .update({ ...record, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(`Could not update ${table}:`, error.message);
    return NextResponse.json(
      { error: "Unable to update the record." },
      { status: 500 },
    );
  }

  await supabase.from("activity_logs").insert({
    action: "updated",
    entity_type: table,
    entity_id: String(id),
  });

  return NextResponse.json({ data });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ table: string }> },
) {
  if (!(await isAuthorized())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { table } = await context.params;
  if (!TABLES.has(table) || table === "activity_logs") {
    return NextResponse.json({ error: "Unknown content type." }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Record id is required." }, { status: 400 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase server configuration is missing." },
      { status: 503 },
    );
  }

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) {
    console.error(`Could not delete ${table}:`, error.message);
    return NextResponse.json(
      { error: "Unable to delete the record." },
      { status: 500 },
    );
  }

  await supabase.from("activity_logs").insert({
    action: "deleted",
    entity_type: table,
    entity_id: id,
  });

  return NextResponse.json({ deleted: true });
}
