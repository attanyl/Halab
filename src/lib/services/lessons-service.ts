import { revalidatePath } from "next/cache";
import { hasValidEnv } from "@/lib/env";
import { sampleLessons, samplePhrases } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { lessonSubmissionSchema } from "@/lib/validators/lessons";

export async function getApprovedLessons() {
  if (!hasValidEnv) {
    return sampleLessons.filter((lesson) => lesson.status === "approved");
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("lessons")
    .select("*, lesson_phrases(phrase_id, sort_order, phrases(*))")
    .eq("status", "approved")
    .order("published_at", { ascending: false });

  return (
    data?.map((lesson: any) => ({
      ...lesson,
      phrase_count: lesson.lesson_phrases?.length ?? 0,
      tags: [],
      phrases:
        lesson.lesson_phrases
          ?.sort((a: any, b: any) => a.sort_order - b.sort_order)
          .map((item: any) => ({ ...item.phrases, categories: [], audio: [] })) ?? [],
    })) ?? []
  );
}

export async function getLessonBySlug(slug: string) {
  const lessons = await getApprovedLessons();
  return lessons.find((lesson) => lesson.slug === slug) ?? null;
}

export async function createLessonSubmission(input: unknown, userId: string) {
  "use server";
  const values = lessonSubmissionSchema.parse(input);

  if (!hasValidEnv) {
    return { success: true, fallback: true };
  }

  const supabase = await createSupabaseServerClient();
  const { data: lesson, error } = await supabase
    .from("lessons")
    .insert({
      slug: values.slug,
      title: values.title,
      description: values.description,
      difficulty: values.difficulty,
      status: "pending_review",
      created_by: userId,
    })
    .select()
    .single();

  if (error || !lesson) {
    return { success: false, message: error?.message ?? "Unable to create lesson." };
  }

  await supabase.from("lesson_phrases").insert(
    values.phrase_ids.map((phraseId, index) => ({
      lesson_id: lesson.id,
      phrase_id: phraseId,
      sort_order: index,
    })),
  );

  await supabase.from("contributions").insert({
    contributor_user_id: userId,
    contribution_type: "lesson_create",
    target_entity_type: "lesson",
    target_entity_id: lesson.id,
    status: "pending_review",
  });

  revalidatePath("/teacher/submissions");
  revalidatePath("/moderation/lessons");
  return { success: true, lessonId: lesson.id };
}

export async function getLessonPhraseOptions() {
  const phrases = await getApprovedPhrasesForSelection();
  return phrases.map((phrase) => ({
    id: phrase.id,
    label: `${phrase.arabic_text} - ${phrase.english_translation}`,
  }));
}

async function getApprovedPhrasesForSelection() {
  if (!hasValidEnv) return samplePhrases;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("phrases")
    .select("id, arabic_text, english_translation")
    .eq("status", "approved")
    .order("arabic_text");

  return data ?? [];
}
