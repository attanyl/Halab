import { PageShell } from "@/components/layout/page-shell";
import { ModerationActions } from "@/components/moderation/moderation-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { moderateEntityAction } from "@/lib/actions";
import { getModerationQueue } from "@/lib/services/moderation-service";

export default async function ModerationPhrasesPage() {
  const queue = (await getModerationQueue("phrases")) as Array<{
    id: string;
    arabic_text: string;
    english_translation: string;
    transliteration: string;
    status: string;
    register: string;
  }>;

  return (
    <PageShell title="Phrase moderation" description="Pending and rejected phrase submissions needing moderator action.">
      <div className="grid gap-4">
        {queue.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-muted-foreground">No phrases awaiting moderation.</CardContent>
          </Card>
        ) : (
          queue.map((phrase) => (
            <Card key={phrase.id}>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="arabic">{phrase.arabic_text}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{phrase.transliteration}</p>
                    <p className="font-medium">{phrase.english_translation}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge>{phrase.status}</Badge>
                    <Badge variant="outline">{phrase.register}</Badge>
                  </div>
                </div>
                <ModerationActions
                  entityType="phrase"
                  entityId={phrase.id}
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
