"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";

type ModerationActionsProps = {
  entityType: "phrase" | "lesson" | "audio_recording";
  entityId: string;
  moderateAction: (formData: FormData) => Promise<void>;
};

export function ModerationActions({ entityType, entityId, moderateAction }: ModerationActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  function handleAction(action: "approved" | "rejected" | "changes_requested") {
    startTransition(async () => {
      const formData = new FormData();
      formData.set("entityType", entityType);
      formData.set("entityId", entityId);
      formData.set("action", action);
      formData.set("notes", notes);
      await moderateAction(formData);
    });
  }

  return (
    <div className="space-y-3">
      {showNotes && (
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional reviewer notes..."
          className="h-20 w-full rounded-2xl border border-input bg-white px-4 py-3 text-sm"
        />
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          disabled={isPending}
          onClick={() => handleAction("approved")}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          {isPending ? "..." : "Approve"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => {
            setShowNotes(true);
            handleAction("changes_requested");
          }}
        >
          Request changes
        </Button>
        <Button
          size="sm"
          variant="destructive"
          disabled={isPending}
          onClick={() => {
            setShowNotes(true);
            handleAction("rejected");
          }}
        >
          Reject
        </Button>
        {!showNotes && (
          <Button size="sm" variant="ghost" onClick={() => setShowNotes(true)}>
            Add notes
          </Button>
        )}
      </div>
    </div>
  );
}
