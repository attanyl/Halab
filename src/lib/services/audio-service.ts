import { revalidatePath } from "next/cache";
import { hasValidEnv } from "@/lib/env";
import { featureFlags } from "@/lib/flags";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { maybeDraftTranscript } from "@/lib/services/transcription-service";
import { audioUploadSchema } from "@/lib/validators/audio";

export async function createAudioRecord(input: unknown, ownerUserId?: string) {
  "use server";
  const values = audioUploadSchema.parse(input);

  if (!hasValidEnv) {
    return { success: true, fallback: true };
  }

  const supabase = await createSupabaseServerClient();
  const transcript =
    featureFlags.transcription && values.recording_type !== "learner_attempt"
      ? await maybeDraftTranscript(values.storage_path)
      : null;

  const { data, error } = await supabase
    .from("audio_recordings")
    .insert({
      ...values,
      owner_user_id: ownerUserId ?? null,
      transcript_draft: transcript,
      status: "pending_review",
    })
    .select()
    .single();

  if (error) {
    return { success: false, message: error.message };
  }

  await supabase.from("contributions").insert({
    contributor_user_id: ownerUserId,
    contribution_type: "audio_upload",
    target_entity_type: "audio_recording",
    target_entity_id: data.id,
    status: "pending_review",
  });

  revalidatePath("/teacher/submissions");
  revalidatePath("/moderation/audio");
  return { success: true, audioId: data.id };
}

export async function createSignedUploadUrl(bucket: string, path: string) {
  if (!hasValidEnv) {
    return { signedUrl: `/uploads/${bucket}/${path}` };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.storage.from(bucket).createSignedUploadUrl(path);
  if (error) throw error;
  return data;
}
