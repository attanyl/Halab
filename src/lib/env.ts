import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  OPENAI_API_KEY: z.string().min(1).optional(),
  ENABLE_TRANSCRIPTION: z
    .string()
    .optional()
    .transform((value) => value === "true"),
  NEXT_PUBLIC_APP_URL: z.string().url(),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  ENABLE_TRANSCRIPTION: process.env.ENABLE_TRANSCRIPTION,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

export const env = parsed.success
  ? parsed.data
  : ({
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "development-anon-key",
      SUPABASE_SERVICE_ROLE_KEY: "development-service-role-key",
      OPENAI_API_KEY: undefined,
      ENABLE_TRANSCRIPTION: false,
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
    } satisfies z.infer<typeof envSchema>);

export const hasValidEnv = parsed.success;
export const envErrors = parsed.success ? [] : parsed.error.flatten().fieldErrors;
