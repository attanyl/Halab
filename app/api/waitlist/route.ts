import { NextResponse } from "next/server";
import { hasValidEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { waitlistSchema } from "@/lib/validators/waitlist";

export async function POST(request: Request) {
  const body = await request.json();
  const values = waitlistSchema.parse(body);

  if (hasValidEnv) {
    const supabase = await createSupabaseServerClient();
    await supabase.from("waitlist_signups").insert(values);
  }

  return NextResponse.json({ message: "You are on the list. We will reach out as the MVP opens up." });
}
