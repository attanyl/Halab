import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().email(),
  note: z.string().max(300).optional().or(z.literal("")),
});
