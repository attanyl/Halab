import { PageShell } from "@/components/layout/page-shell";
import { PhraseCard } from "@/components/phrases/phrase-card";
import { getApprovedPhrases } from "@/lib/services/phrases-service";

export default async function PhrasesPage() {
  const phrases = await getApprovedPhrases();

  return (
    <PageShell title="Phrase library" description="Approved Aleppo Arabic phrases with transliteration, English support, and moderation-backed publishing.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {phrases.map((phrase) => (
          <PhraseCard key={phrase.id} phrase={phrase} />
        ))}
      </div>
    </PageShell>
  );
}
