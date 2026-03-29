import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).optional(),
  mode: z.enum(["password", "magic_link"]).default("password"),
});

export const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const onboardingSchema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-z0-9-]+$/),
  display_name: z.string().min(2).max(60),
  role: z.enum(["learner", "teacher"]),
  bio: z.string().max(300).optional().or(z.literal("")),
  city_of_residence: z.string().max(120).optional().or(z.literal("")),
  family_origin: z.string().max(120).optional().or(z.literal("")),
  is_from_aleppo: z.coerce.boolean(),
});
