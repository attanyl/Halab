import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { LessonListItem } from "@/lib/types/app";

export function LessonCard({ lesson }: { lesson: LessonListItem }) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-4 p-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge>{lesson.difficulty}</Badge>
            <Badge className="bg-accent text-accent-foreground">{lesson.phrase_count} phrases</Badge>
          </div>
          <h3 className="display-heading text-2xl font-bold">{lesson.title}</h3>
          <p className="text-sm text-muted-foreground">{lesson.description}</p>
          <div className="progress-meter">
            <span style={{ width: `${Math.min(lesson.phrase_count * 18, 100)}%` }} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {lesson.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <Link href={`/lessons/${lesson.slug}`} className="block">
          <Button variant="outline" className="w-full">
            Open lesson
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
