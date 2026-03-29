import { TeacherLessonForm } from "@/components/forms/teacher-lesson-form";
import { PageShell } from "@/components/layout/page-shell";
import { getLessonPhraseOptions } from "@/lib/services/lessons-service";

export default async function NewTeacherLessonPage() {
  const phraseOptions = await getLessonPhraseOptions();

  return (
    <PageShell title="New lesson draft" description="Teachers assemble lessons from approved phrases and submit them for moderation.">
      <TeacherLessonForm phraseOptions={phraseOptions} />
    </PageShell>
  );
}
