import type { PhraseListItem } from "@/lib/types/app";
import { PageShell } from "@/components/layout/page-shell";
import { PhraseCard } from "@/components/phrases/phrase-card";
import { getSavedPhrases } from "@/lib/services/progress-service";

export default async function FavoritesPage() {
  const phrases = (await getSavedPhrases()) as PhraseListItem[];

  return (
    <PageShell title="Favorites" description="Your saved phrases for quick review and practice.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {phrases.map((phrase) => (
          <PhraseCard key={phrase.id} phrase={phrase} />
        ))}
      </div>
    </PageShell>
  );
}
