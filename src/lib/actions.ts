"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { hasValidEnv } from "@/lib/env";
import { createAudioRecord } from "@/lib/services/audio-service";
import { createLessonSubmission } from "@/lib/services/lessons-service";
import { moderateEntity } from "@/lib/services/moderation-service";
import { createPhraseSubmission } from "@/lib/services/phrases-service";
import { updatePhraseProgress } from "@/lib/services/progress-service";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!hasValidEnv) redirect("/dashboard");

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signInWithPassword({ email, password });
  redirect("/dashboard");
}

export async function magicLinkAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");

  if (!hasValidEnv) redirect("/dashboard");

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/dashboard`,
    },
  });
  redirect("/auth/sign-in");
}

export async function signUpAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!hasValidEnv) redirect("/onboarding");

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signUp({ email, password });
  redirect("/onboarding");
}

export async function onboardingAction(formData: FormData) {
  if (!hasValidEnv) redirect("/dashboard");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await supabase.from("profiles").upsert({
    id: user.id,
    display_name: String(formData.get("display_name") ?? ""),
    username: slugify(String(formData.get("username") ?? "")),
    role: String(formData.get("role") ?? "learner"),
    bio: String(formData.get("bio") ?? "") || null,
    city_of_residence: String(formData.get("city_of_residence") ?? "") || null,
    family_origin: String(formData.get("family_origin") ?? "") || null,
    is_from_aleppo: formData.get("is_from_aleppo") === "on",
  });

  redirect("/dashboard");
}

export async function teacherPhraseSubmitAction(formData: FormData) {
  if (!hasValidEnv) redirect("/teacher/submissions");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await createPhraseSubmission(
    {
      arabic_text: String(formData.get("arabic_text") ?? ""),
      transliteration: String(formData.get("transliteration") ?? ""),
      english_translation: String(formData.get("english_translation") ?? ""),
      usage_note: String(formData.get("usage_note") ?? ""),
      register: String(formData.get("register") ?? ""),
      category_ids: [String(formData.get("category_ids") ?? "")],
      context_note: String(formData.get("context_note") ?? ""),
    },
    user.id,
  );

  redirect("/teacher/submissions");
}

export async function teacherLessonSubmitAction(formData: FormData) {
  if (!hasValidEnv) redirect("/teacher/submissions");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await createLessonSubmission(
    {
      title: String(formData.get("title") ?? ""),
      slug: slugify(String(formData.get("slug") ?? "")),
      description: String(formData.get("description") ?? ""),
      difficulty: String(formData.get("difficulty") ?? "beginner"),
      phrase_ids: [String(formData.get("phrase_ids") ?? "")],
      tags: [],
    },
    user.id,
  );

  redirect("/teacher/submissions");
}

export async function savePhraseAction(formData: FormData) {
  if (!hasValidEnv) redirect("/favorites");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await updatePhraseProgress(
    { phrase_id: String(formData.get("phrase_id") ?? ""), is_saved: true },
    user.id,
  );
  redirect("/favorites");
}

export async function practicePhraseAction(formData: FormData) {
  if (!hasValidEnv) redirect("/dashboard");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await updatePhraseProgress(
    { phrase_id: String(formData.get("phrase_id") ?? ""), incrementPractice: true },
    user.id,
  );
  redirect("/dashboard");
}

export async function forgotPasswordAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");

  if (!hasValidEnv) redirect("/auth/sign-in");

  const supabase = await createSupabaseServerClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/auth/reset-password`,
  });
  redirect("/auth/sign-in");
}

export async function resetPasswordAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!hasValidEnv) redirect("/auth/sign-in");

  if (password !== confirmPassword) {
    redirect("/auth/reset-password");
  }

  const supabase = await createSupabaseServerClient();
  await supabase.auth.updateUser({ password });
  redirect("/auth/sign-in");
}

export async function learnerAudioUploadAction(formData: FormData) {
  if (!hasValidEnv) redirect("/dashboard");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await createAudioRecord(
    {
      phrase_id: String(formData.get("phrase_id") ?? ""),
      recording_type: "learner_attempt",
      storage_bucket: "learner-recordings",
      storage_path: String(formData.get("storage_path") ?? ""),
      mime_type: String(formData.get("mime_type") ?? "audio/webm"),
      duration_ms: null,
      file_size_bytes: null,
    },
    user.id,
  );

  redirect(`/phrases/${String(formData.get("phrase_id") ?? "")}`);
}

export async function moderateEntityAction(formData: FormData) {
  if (!hasValidEnv) {
    revalidatePath("/moderation");
    return;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await moderateEntity({
    entityType: String(formData.get("entityType") ?? "") as "phrase" | "lesson" | "audio_recording",
    entityId: String(formData.get("entityId") ?? ""),
    action: String(formData.get("action") ?? "") as "approved" | "rejected" | "changes_requested",
    reviewerUserId: user.id,
    notes: String(formData.get("notes") ?? "") || undefined,
  });

  revalidatePath("/moderation");
}

export async function unsavePhraseAction(formData: FormData) {
  if (!hasValidEnv) redirect("/favorites");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  await updatePhraseProgress(
    { phrase_id: String(formData.get("phrase_id") ?? ""), is_saved: false },
    user.id,
  );
  redirect("/favorites");
}
