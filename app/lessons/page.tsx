import { LessonCard } from "@/components/lessons/lesson-card";
import { PageShell } from "@/components/layout/page-shell";
import { getApprovedLessons } from "@/lib/services/lessons-service";

export default async function LessonsPage() {
  const lessons = await getApprovedLessons();

  return (
    <PageShell title="Lessons" description="Browse approved teacher-led Aleppo Arabic lessons.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </PageShell>
  );
}
