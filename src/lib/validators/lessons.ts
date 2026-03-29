import { z } from "zod";

export const lessonSubmissionSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  description: z.string().min(10),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  phrase_ids: z.array(z.string().uuid()).min(1),
  tags: z.array(z.string()).default([]),
});
