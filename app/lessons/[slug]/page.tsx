import type { PhraseListItem } from "@/lib/types/app";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getLessonBySlug } from "@/lib/services/lessons-service";

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = await getLessonBySlug(slug);
  if (!lesson) notFound();

  return (
    <PageShell title={lesson.title} description={lesson.description}>
      <div className="flex flex-wrap gap-2">
        <Badge>{lesson.difficulty}</Badge>
        {lesson.tags.map((tag: string) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <div className="grid gap-4">
        {lesson.phrases?.map((phrase: PhraseListItem, index: number) => (
          <Card key={phrase.id}>
            <CardContent className="space-y-3 p-6">
              <p className="text-sm text-muted-foreground">Phrase {index + 1}</p>
              <p className="arabic">{phrase.arabic_text}</p>
              <p>{phrase.transliteration}</p>
              <p className="font-medium">{phrase.english_translation}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
