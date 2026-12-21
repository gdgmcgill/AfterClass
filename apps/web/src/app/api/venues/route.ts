import { createPublicDbClient } from "@/lib/supabase/client";

const VENUE_COLUMNS =
  "id,name,category,address,latitude,longitude,created_at,price_min,price_max,source_url,last_confirmed_date,venue_hours(weekday,opens_at,closes_at)";

export async function GET() {
  try {
    const { data, error } = await createPublicDbClient()
      .from("venues")
      .select(VENUE_COLUMNS)
      .order("name")
      .order("weekday", { referencedTable: "venue_hours" })
      .order("opens_at", { referencedTable: "venue_hours" });
    if (error) {
      return Response.json({ error: "Database query failed" }, { status: 502 });
    }
    return Response.json({ venues: data });
  } catch {
    return Response.json({ error: "Database is not configured" }, { status: 503 });
  }
}
