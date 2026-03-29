import { revalidatePath } from "next/cache";
import { hasValidEnv } from "@/lib/env";
import { sampleDashboard, sampleLessons, samplePhrases } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { phraseProgressSchema } from "@/lib/validators/phrases";

export async function getDashboardSummary() {
  if (!hasValidEnv) return sampleDashboard;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      profile: null,
      savedPhrases: 0,
      practicedPhrases: 0,
      completedLessons: 0,
      pendingReviews: 0,
      reviewQueue: [],
    };
  }

  const [{ data: profile }, { count: savedPhrases }, { count: practicedPhrases }, { count: completedLessons }, { data: reviewQueue }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase.from("phrase_progress").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("is_saved", true),
      supabase.from("phrase_progress").select("*", { count: "exact", head: true }).eq("user_id", user.id).gt("practice_count", 0),
      supabase.from("lesson_progress").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("status", "completed"),
      supabase
        .from("phrase_progress")
        .select("phrase_id, next_review_at, phrases(arabic_text, english_translation)")
        .eq("user_id", user.id)
        .order("next_review_at", { ascending: true })
        .limit(5),
    ]);

  return {
    profile: profile ?? null,
    savedPhrases: savedPhrases ?? 0,
    practicedPhrases: practicedPhrases ?? 0,
    completedLessons: completedLessons ?? 0,
    pendingReviews: 0,
    reviewQueue:
      reviewQueue?.map((item: any) => ({
        phrase_id: item.phrase_id,
        arabic_text: Array.isArray(item.phrases) ? item.phrases[0]?.arabic_text ?? "" : item.phrases?.arabic_text ?? "",
        english_translation: Array.isArray(item.phrases)
          ? item.phrases[0]?.english_translation ?? ""
          : item.phrases?.english_translation ?? "",
        next_review_at: item.next_review_at,
      })) ?? [],
  };
}

export async function updatePhraseProgress(input: unknown, userId: string) {
  "use server";
  const values = phraseProgressSchema.parse(input);

  if (!hasValidEnv) {
    return { success: true, fallback: true };
  }

  const supabase = await createSupabaseServerClient();
  const { data: existing } = await supabase
    .from("phrase_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("phrase_id", values.phrase_id)
    .single();

  const practiceCount = (existing?.practice_count ?? 0) + (values.incrementPractice ? 1 : 0);
  const nextReviewAt = practiceCount
    ? new Date(Date.now() + Math.min(practiceCount, 7) * 86400000).toISOString()
    : existing?.next_review_at ?? null;

  await supabase.from("phrase_progress").upsert({
    id: existing?.id,
    user_id: userId,
    phrase_id: values.phrase_id,
    is_saved: values.is_saved ?? existing?.is_saved ?? false,
    practice_count: practiceCount,
    last_practiced_at: values.incrementPractice ? new Date().toISOString() : existing?.last_practiced_at,
    next_review_at: nextReviewAt,
  });

  revalidatePath("/dashboard");
  revalidatePath("/favorites");
  return { success: true };
}

export async function getSavedPhrases() {
  if (!hasValidEnv) return samplePhrases.slice(0, 2);
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("phrase_progress")
    .select("phrases(*)")
    .eq("user_id", user.id)
    .eq("is_saved", true);
  return (data?.map((row: any) => row.phrases).filter(Boolean) ?? []) as any[];
}

export async function getLearnerLessonCards() {
  if (!hasValidEnv) return sampleLessons;
  return getApprovedLessonsProxy();
}

async function getApprovedLessonsProxy() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("lessons").select("*").eq("status", "approved");
  return data ?? [];
}
