import OpenAI from "openai";
import { env } from "@/lib/env";
import { logger } from "@/lib/utils/logger";

export async function maybeDraftTranscript(storagePath: string) {
  if (!env.OPENAI_API_KEY || !env.ENABLE_TRANSCRIPTION) {
    return null;
  }

  logger.info("Draft transcription requested", { storagePath });

  try {
    const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
    void client;
    return `Draft transcript placeholder for ${storagePath}`;
  } catch (error) {
    logger.warn("Transcription failed", { storagePath, error });
    return null;
  }
}
