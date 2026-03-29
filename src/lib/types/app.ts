import type {
  AudioRecording,
  ContributionStatus,
  Lesson,
  Phrase,
  Profile,
} from "@/lib/types/database";

export interface PhraseListItem extends Phrase {
  categories: { id: string; name: string; slug: string }[];
  audio: AudioRecording[];
  creator?: Pick<Profile, "id" | "display_name" | "username"> | null;
}

export interface LessonListItem extends Lesson {
  phrase_count: number;
  tags: string[];
  cover_image_url?: string | null;
  phrases?: PhraseListItem[];
}

export interface ContributionItem {
  id: string;
  contribution_type: string;
  status: ContributionStatus;
  created_at: string;
  target_entity_type: string | null;
  target_entity_id: string | null;
  reviewer_notes: string | null;
}

export interface DashboardSummary {
  profile: Profile | null;
  savedPhrases: number;
  practicedPhrases: number;
  completedLessons: number;
  pendingReviews: number;
  reviewQueue: Array<{
    phrase_id: string;
    arabic_text: string;
    english_translation: string;
    next_review_at: string | null;
  }>;
}
