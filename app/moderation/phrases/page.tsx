import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getModerationQueue } from "@/lib/services/moderation-service";

export default async function ModerationPhrasesPage() {
  const queue = (await getModerationQueue("phrases")) as Array<{
    id: string;
    arabic_text: string;
    english_translation: string;
    status: string;
  }>;
  return (
    <PageShell title="Phrase moderation" description="Pending and rejected phrase submissions needing moderator action.">
      <div className="grid gap-4">
        {queue.map((phrase) => (
          <Card key={phrase.id}>
            <CardContent className="space-y-3 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="arabic">{phrase.arabic_text}</p>
                  <p>{phrase.english_translation}</p>
                </div>
                <Badge>{phrase.status}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
