import type { Metadata } from "next";
import { LessonCard } from "@/components/lessons/lesson-card";

export const metadata: Metadata = {
  title: "Lessons",
  description: "Browse approved teacher-led Aleppo Arabic lessons with ordered phrase sets and audio practice.",
};
import { LessonFilters } from "@/components/lessons/lesson-filters";
import { PageShell } from "@/components/layout/page-shell";
import { getApprovedLessons } from "@/lib/services/lessons-service";

export default async function LessonsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string }>;
}) {
  const params = await searchParams;
  const lessons = await getApprovedLessons();

  const q = (params.q ?? "").toLowerCase();
  const difficulty = params.difficulty ?? "";

  const filtered = lessons.filter((lesson) => {
    if (q) {
      const matchesSearch =
        lesson.title?.toLowerCase().includes(q) ||
        lesson.description?.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }
    if (difficulty) {
      if (lesson.difficulty !== difficulty) return false;
    }
    return true;
  });

  return (
    <PageShell title="Lessons" description="Browse approved teacher-led Aleppo Arabic lessons.">
      <LessonFilters />
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No lessons match your search. Try adjusting your filters.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
