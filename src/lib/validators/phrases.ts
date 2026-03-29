import { z } from "zod";

export const phraseSubmissionSchema = z.object({
  arabic_text: z.string().min(2),
  transliteration: z.string().min(2),
  english_translation: z.string().min(2),
  usage_note: z.string().max(500).optional().or(z.literal("")),
  register: z.string().min(2),
  category_ids: z.array(z.string().uuid()).min(1),
  context_note: z.string().max(500).optional().or(z.literal("")),
});

export const phraseProgressSchema = z.object({
  phrase_id: z.string().uuid(),
  is_saved: z.boolean().optional(),
  incrementPractice: z.boolean().optional(),
});
