import { revalidatePath } from "next/cache";
import { hasValidEnv } from "@/lib/env";
import { sampleLessons, samplePhrases, sampleSubmissions } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getModerationQueue(kind: "phrases" | "audio" | "lessons") {
  if (!hasValidEnv) {
    if (kind === "phrases") return samplePhrases.filter((item) => item.status !== "approved");
    if (kind === "lessons") return sampleLessons.filter((item) => item.status !== "approved");
    return [];
  }

  const supabase = await createSupabaseServerClient();

  if (kind === "phrases") {
    const { data } = await supabase
      .from("phrases")
      .select("*")
      .in("status", ["pending_review", "rejected", "draft"])
      .order("created_at");
    return data ?? [];
  }

  if (kind === "audio") {
    const { data } = await supabase
      .from("audio_recordings")
      .select("*")
      .eq("status", "pending_review")
      .order("created_at");
    return data ?? [];
  }

  const { data } = await supabase
    .from("lessons")
    .select("*")
    .in("status", ["pending_review", "rejected", "draft"])
    .order("created_at");
  return data ?? [];
}

export async function getContributorSubmissions() {
  if (!hasValidEnv) return sampleSubmissions;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("contributions").select("*").order("created_at", {
    ascending: false,
  });
  return data ?? [];
}

export async function moderateEntity(input: {
  entityType: "phrase" | "lesson" | "audio_recording";
  entityId: string;
  action: "approved" | "rejected" | "changes_requested";
  reviewerUserId: string;
  notes?: string;
}) {
  "use server";
  if (!hasValidEnv) return { success: true, fallback: true };

  const supabase = await createSupabaseServerClient();
  const table =
    input.entityType === "phrase"
      ? "phrases"
      : input.entityType === "lesson"
        ? "lessons"
        : "audio_recordings";

  const status = input.action === "changes_requested" ? "rejected" : input.action;
  const update =
    table === "audio_recordings"
      ? { status, reviewed_by: input.reviewerUserId, reviewed_at: new Date().toISOString() }
      : { status, approved_by: input.action === "approved" ? input.reviewerUserId : null };

  await supabase.from(table).update(update).eq("id", input.entityId);
  await supabase
    .from("contributions")
    .update({ status: input.action, reviewer_notes: input.notes ?? null })
    .eq("target_entity_id", input.entityId);
  await supabase.from("moderation_events").insert({
    reviewer_user_id: input.reviewerUserId,
    entity_type: input.entityType,
    entity_id: input.entityId,
    action: input.action,
    notes: input.notes ?? null,
  });

  revalidatePath("/moderation");
  return { success: true };
}
