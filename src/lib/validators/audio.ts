import { z } from "zod";

export const audioUploadSchema = z.object({
  phrase_id: z.string().uuid().optional(),
  lesson_id: z.string().uuid().optional(),
  recording_type: z.enum(["canonical_native", "native_variant", "learner_attempt"]),
  storage_bucket: z.enum(["phrase-audio", "learner-recordings", "lesson-assets"]),
  storage_path: z.string().min(3),
  mime_type: z.string().min(3),
  duration_ms: z.number().int().nonnegative().nullable().optional(),
  file_size_bytes: z.number().int().nonnegative().nullable().optional(),
});
