import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getModerationQueue } from "@/lib/services/moderation-service";

export default async function ModerationAudioPage() {
  const queue = (await getModerationQueue("audio")) as Array<{
    id: string;
    recording_type: string;
    storage_path: string;
    status: string;
  }>;
  return (
    <PageShell title="Audio moderation" description="Review uploaded native-speaker and learner audio.">
      <div className="grid gap-4">
        {queue.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-muted-foreground">No pending audio in the seeded fallback queue yet.</CardContent>
          </Card>
        ) : (
          queue.map((audio) => (
            <Card key={audio.id}>
              <CardContent className="flex items-center justify-between gap-4 p-6">
                <div>
                  <p className="font-medium">{audio.recording_type}</p>
                  <p className="text-sm text-muted-foreground">{audio.storage_path}</p>
                </div>
                <Badge>{audio.status}</Badge>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </PageShell>
  );
}
