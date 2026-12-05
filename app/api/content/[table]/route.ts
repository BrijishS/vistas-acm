import { NextResponse } from "next/server";
import { getSupabasePublicClient } from "@/lib/supabase";

const PUBLIC_TABLES = new Set([
  "team_members",
  "events",
  "projects",
  "announcements",
  "gallery_items",
]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ table: string }> },
) {
  const { table } = await context.params;
  if (!PUBLIC_TABLES.has(table)) {
    return NextResponse.json({ error: "Unknown content type." }, { status: 404 });
  }

  const supabase = getSupabasePublicClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error: "Supabase public configuration is missing.",
        data: [],
        configured: false,
      },
      { status: 200 },
    );
  }

  let query = supabase.from(table).select("*");

  if (table === "team_members") {
    query = query.eq("published", true).order("display_order");
  } else if (table === "events") {
    query = query.eq("status", "published").order("event_date");
  } else if (table === "projects") {
    query = query.eq("published", true).order("display_order");
  } else if (table === "announcements") {
    query = query
      .eq("published", true)
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });
  } else if (table === "gallery_items") {
    query = query.eq("published", true).order("display_order");
  }

  const { data, error } = await query;
  if (error) {
    console.error(`Could not load public ${table}:`, error.message);
    return NextResponse.json(
      { error: "Unable to load records.", data: [] },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { data: data ?? [] },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
