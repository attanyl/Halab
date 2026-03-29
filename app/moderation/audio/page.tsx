import { PageShell } from "@/components/layout/page-shell";
import { ModerationActions } from "@/components/moderation/moderation-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { moderateEntityAction } from "@/lib/actions";
import { getModerationQueue } from "@/lib/services/moderation-service";

export default async function ModerationAudioPage() {
  const queue = (await getModerationQueue("audio")) as Array<{
    id: string;
    recording_type: string;
    storage_path: string;
    status: string;
    mime_type: string;
  }>;

  return (
    <PageShell title="Audio moderation" description="Review uploaded native-speaker and learner audio.">
      <div className="grid gap-4">
        {queue.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-muted-foreground">No audio recordings awaiting moderation.</CardContent>
          </Card>
        ) : (
          queue.map((audio) => (
            <Card key={audio.id}>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">{audio.recording_type.replaceAll("_", " ")}</p>
                    <p className="text-sm text-muted-foreground">{audio.storage_path}</p>
                  </div>
                  <Badge>{audio.status}</Badge>
                </div>
                <ModerationActions
                  entityType="audio_recording"
                  entityId={audio.id}
                  moderateAction={moderateEntityAction}
                />
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </PageShell>
  );
}
