import { TeacherPhraseForm } from "@/components/forms/teacher-phrase-form";
import { PageShell } from "@/components/layout/page-shell";
import { getPhraseCategories } from "@/lib/services/phrases-service";

export default async function NewTeacherPhrasePage() {
  const categories = await getPhraseCategories();

  return (
    <PageShell title="New phrase submission" description="Teacher and contributor submissions always go through moderation before publication.">
      <TeacherPhraseForm categories={categories} />
    </PageShell>
  );
}
