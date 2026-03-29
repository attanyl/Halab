"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";

export function AudioPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);

  return (
    <div className="flex items-center gap-3">
      <audio ref={ref} src={src} preload="none" />
      <Button type="button" variant="secondary" onClick={() => ref.current?.play()}>
        Play audio
      </Button>
    </div>
  );
}
