export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type AppRole = "learner" | "teacher" | "admin";
export type ModerationStatus = "draft" | "pending_review" | "approved" | "rejected";
export type ContributionStatus =
  | "pending_review"
  | "approved"
  | "rejected"
  | "changes_requested";

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  role: AppRole;
  bio: string | null;
  city_of_residence: string | null;
  family_origin: string | null;
  avatar_path: string | null;
  is_from_aleppo: boolean;
  contributor_verification_status: "unverified" | "pending" | "verified";
  created_at: string;
  updated_at: string;
}

export interface Phrase {
  id: string;
  arabic_text: string;
  transliteration: string;
  english_translation: string;
  usage_note: string | null;
  register: string;
  source_type: "community_contributed" | "teacher_curated" | "admin_seeded";
  status: ModerationStatus;
  canonical_phrase_id: string | null;
  created_by: string;
  approved_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  status: ModerationStatus;
  created_by: string;
  approved_by: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AudioRecording {
  id: string;
  phrase_id: string | null;
  lesson_id: string | null;
  owner_user_id: string | null;
  recording_type: "canonical_native" | "native_variant" | "learner_attempt";
  storage_bucket: string;
  storage_path: string;
  mime_type: string;
  duration_ms: number | null;
  file_size_bytes: number | null;
  transcript_draft: string | null;
  status: "pending_review" | "approved" | "rejected";
  created_at: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
}
