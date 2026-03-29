import { NextResponse } from "next/server";
import { createSignedUploadUrl } from "@/lib/services/audio-service";

export async function POST(request: Request) {
  const body = (await request.json()) as { bucket: string; path: string };
  const data = await createSignedUploadUrl(body.bucket, body.path);
  return NextResponse.json(data);
}
