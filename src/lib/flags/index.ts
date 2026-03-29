import { env } from "@/lib/env";

export const featureFlags = {
  transcription: Boolean(env.OPENAI_API_KEY && env.ENABLE_TRANSCRIPTION),
};
