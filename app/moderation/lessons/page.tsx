import { PageShell } from "@/components/layout/page-shell";
import { ModerationActions } from "@/components/moderation/moderation-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { moderateEntityAction } from "@/lib/actions";
import { getModerationQueue } from "@/lib/services/moderation-service";

export default async function ModerationLessonsPage() {
  const queue = (await getModerationQueue("lessons")) as Array<{
    id: string;
    title: string;
    description: string;
    difficulty: string;
    status: string;
  }>;

  return (
    <PageShell title="Lesson moderation" description="Review draft and pending lessons before they become public.">
      <div className="grid gap-4">
        {queue.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-muted-foreground">No lessons awaiting moderation.</CardContent>
          </Card>
        ) : (
          queue.map((lesson) => (
            <Card key={lesson.id}>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">{lesson.title}</p>
                    <p className="text-sm text-muted-foreground">{lesson.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge>{lesson.status}</Badge>
                    <Badge variant="outline">{lesson.difficulty}</Badge>
                  </div>
                </div>
                <ModerationActions
                  entityType="lesson"
                  entityId={lesson.id}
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
