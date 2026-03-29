import { describe, expect, it } from "vitest";
import { phraseSubmissionSchema, phraseProgressSchema } from "@/lib/validators/phrases";
import { lessonSubmissionSchema } from "@/lib/validators/lessons";
import { audioUploadSchema } from "@/lib/validators/audio";

describe("phraseSubmissionSchema", () => {
  it("accepts valid phrase submission", () => {
    const result = phraseSubmissionSchema.safeParse({
      arabic_text: "أهلين",
      transliteration: "ahleen",
      english_translation: "Hello",
      usage_note: "",
      register: "greeting",
      category_ids: ["550e8400-e29b-41d4-a716-446655440000"],
      context_note: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty arabic text", () => {
    const result = phraseSubmissionSchema.safeParse({
      arabic_text: "",
      transliteration: "test",
      english_translation: "test",
      register: "casual",
      category_ids: ["550e8400-e29b-41d4-a716-446655440000"],
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty category_ids", () => {
    const result = phraseSubmissionSchema.safeParse({
      arabic_text: "test",
      transliteration: "test",
      english_translation: "test",
      register: "casual",
      category_ids: [],
    });
    expect(result.success).toBe(false);
  });
});

describe("phraseProgressSchema", () => {
  it("accepts valid progress update", () => {
    const result = phraseProgressSchema.safeParse({
      phrase_id: "550e8400-e29b-41d4-a716-446655440000",
      is_saved: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const result = phraseProgressSchema.safeParse({
      phrase_id: "not-a-uuid",
    });
    expect(result.success).toBe(false);
  });
});

describe("lessonSubmissionSchema", () => {
  it("accepts valid lesson submission", () => {
    const result = lessonSubmissionSchema.safeParse({
      title: "First Hellos",
      slug: "first-hellos",
      description: "A beginner lesson",
      difficulty: "beginner",
      phrase_ids: ["550e8400-e29b-41d4-a716-446655440000"],
      tags: [],
    });
    expect(result.success).toBe(true);
  });
});

describe("audioUploadSchema", () => {
  it("accepts valid audio upload", () => {
    const result = audioUploadSchema.safeParse({
      phrase_id: "550e8400-e29b-41d4-a716-446655440000",
      recording_type: "learner_attempt",
      storage_bucket: "learner-recordings",
      storage_path: "user/recording.webm",
      mime_type: "audio/webm",
      duration_ms: null,
      file_size_bytes: null,
    });
    expect(result.success).toBe(true);
  });
});
