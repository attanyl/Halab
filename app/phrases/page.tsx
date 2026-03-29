import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Phrase Library",
  description: "Browse approved Aleppo Arabic phrases with transliteration, English translation, and native-speaker audio.",
};
import { PhraseCard } from "@/components/phrases/phrase-card";
import { PhraseFilters } from "@/components/phrases/phrase-filters";
import { getApprovedPhrases, getPhraseCategories } from "@/lib/services/phrases-service";

export default async function PhrasesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [phrases, categories] = await Promise.all([getApprovedPhrases(), getPhraseCategories()]);

  const q = (params.q ?? "").toLowerCase();
  const categorySlug = params.category ?? "";

  const filtered = phrases.filter((phrase) => {
    if (q) {
      const matchesSearch =
        phrase.arabic_text?.toLowerCase().includes(q) ||
        phrase.transliteration?.toLowerCase().includes(q) ||
        phrase.english_translation?.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }
    if (categorySlug) {
      const matchesCategory = phrase.categories?.some(
        (cat: { slug: string }) => cat.slug === categorySlug,
      );
      if (!matchesCategory) return false;
    }
    return true;
  });

  return (
    <PageShell
      title="Phrase library"
      description="Approved Aleppo Arabic phrases with transliteration, English support, and moderation-backed publishing."
    >
      <PhraseFilters categories={categories} />
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No phrases match your search. Try adjusting your filters.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((phrase) => (
            <PhraseCard key={phrase.id} phrase={phrase} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
