import { revalidatePath } from "next/cache";
import { hasValidEnv } from "@/lib/env";
import { sampleCategories, samplePhrases } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { phraseSubmissionSchema } from "@/lib/validators/phrases";

export async function getApprovedPhrases() {
  if (!hasValidEnv) {
    return samplePhrases.filter((phrase) => phrase.status === "approved");
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("phrases")
    .select(
      "*, phrase_category_links(category_id, phrase_categories(id, name, slug)), audio_recordings(*)",
    )
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data.map((item: any) => ({
    ...item,
    categories:
      item.phrase_category_links?.map((link: any) => link.phrase_categories).filter(Boolean) ?? [],
    audio: item.audio_recordings ?? [],
  }));
}

export async function getPhraseById(id: string) {
  const phrases = await getApprovedPhrases();
  return phrases.find((phrase) => phrase.id === id) ?? null;
}

export async function getPhraseCategories() {
  if (!hasValidEnv) {
    return sampleCategories;
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("phrase_categories").select("*").order("name");
  return data ?? [];
}

export async function createPhraseSubmission(input: unknown, userId: string) {
  "use server";
  const values = phraseSubmissionSchema.parse(input);

  if (!hasValidEnv) {
    return { success: true, fallback: true };
  }

  const supabase = await createSupabaseServerClient();
  const { data: phrase, error } = await supabase
    .from("phrases")
    .insert({
      arabic_text: values.arabic_text,
      transliteration: values.transliteration,
      english_translation: values.english_translation,
      usage_note: [values.usage_note, values.context_note].filter(Boolean).join("\n\n") || null,
      register: values.register,
      source_type: "community_contributed",
      status: "pending_review",
      created_by: userId,
    })
    .select()
    .single();

  if (error || !phrase) {
    return { success: false, message: error?.message ?? "Unable to create phrase." };
  }

  const categoryLinks = values.category_ids.map((categoryId) => ({
    phrase_id: phrase.id,
    category_id: categoryId,
  }));

  await supabase.from("phrase_category_links").insert(categoryLinks);
  await supabase.from("contributions").insert({
    contributor_user_id: userId,
    contribution_type: "new_phrase",
    target_entity_type: "phrase",
    target_entity_id: phrase.id,
    status: "pending_review",
  });

  revalidatePath("/teacher/submissions");
  revalidatePath("/moderation/phrases");
  return { success: true, phraseId: phrase.id };
}
