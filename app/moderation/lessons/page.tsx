import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getModerationQueue } from "@/lib/services/moderation-service";

export default async function ModerationLessonsPage() {
  const queue = (await getModerationQueue("lessons")) as Array<{
    id: string;
    title: string;
    description: string;
    status: string;
  }>;
  return (
    <PageShell title="Lesson moderation" description="Review draft and pending lessons before they become public.">
      <div className="grid gap-4">
        {queue.map((lesson) => (
          <Card key={lesson.id}>
            <CardContent className="flex items-center justify-between gap-4 p-6">
              <div>
                <p className="font-medium">{lesson.title}</p>
                <p className="text-sm text-muted-foreground">{lesson.description}</p>
              </div>
              <Badge>{lesson.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
