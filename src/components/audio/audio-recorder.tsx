"use client";

import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function AudioRecorder() {
  const [status, setStatus] = useState("Idle");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  const supported = useMemo(
    () => typeof window !== "undefined" && "MediaRecorder" in window && "mediaDevices" in navigator,
    [],
  );

  async function start() {
    if (!supported) return;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    chunks.current = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.current.push(event.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks.current, { type: "audio/webm" });
      setAudioUrl(URL.createObjectURL(blob));
      setStatus("Recorded");
      stream.getTracks().forEach((track) => track.stop());
    };
    mediaRecorder.current = recorder;
    recorder.start();
    setStatus("Recording");
  }

  function stop() {
    mediaRecorder.current?.stop();
  }

  if (!supported) {
    return <p className="text-sm text-muted-foreground">Browser recording is unavailable here. Use file upload as fallback.</p>;
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <Button type="button" onClick={start}>
          Start recording
        </Button>
        <Button type="button" variant="outline" onClick={stop}>
          Stop
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">Status: {status}</p>
      {audioUrl ? <audio controls src={audioUrl} className="w-full" /> : null}
    </div>
  );
}
