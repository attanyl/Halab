import { NextResponse } from "next/server";
import { featureFlags } from "@/lib/flags";
import { maybeDraftTranscript } from "@/lib/services/transcription-service";

export async function POST(request: Request) {
  if (!featureFlags.transcription) {
    return NextResponse.json({ enabled: false, transcript: null });
  }

  const body = (await request.json()) as { storagePath: string };
  const transcript = await maybeDraftTranscript(body.storagePath);

  return NextResponse.json({ enabled: true, transcript });
}
