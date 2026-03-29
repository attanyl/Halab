"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function WaitlistForm() {
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    const response = await fetch("/api/waitlist", {
      method: "POST",
      body: JSON.stringify({
        email: formData.get("email"),
        note: formData.get("note"),
      }),
    });

    const data = await response.json();
    setMessage(data.message);
  }

  return (
    <form action={onSubmit} className="soft-panel space-y-4 rounded-[2rem] bg-white/95 p-6">
      <div className="space-y-2">
        <div className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[#8a592d]">
          Early access
        </div>
        <h3 className="display-heading text-2xl font-bold">Join the early access list</h3>
        <p className="text-sm text-muted-foreground">
          Get updates as we test phrase collection, audio review, and teacher-led lessons.
        </p>
      </div>
      <Input name="email" type="email" required placeholder="you@example.com" />
      <Textarea name="note" placeholder="Optional note: what would help you learn Aleppo Arabic?" />
      <Button type="submit">Join waitlist</Button>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
    </form>
  );
}
