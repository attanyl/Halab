import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PhraseListItem } from "@/lib/types/app";

export function PhraseCard({ phrase }: { phrase: PhraseListItem }) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="arabic rounded-[1.35rem] bg-[linear-gradient(135deg,#fff8ee,#eef7f4)] px-4 py-3 font-medium">
              {phrase.arabic_text}
            </p>
            <p className="text-sm text-muted-foreground">{phrase.transliteration}</p>
            <p className="text-lg font-extrabold">{phrase.english_translation}</p>
          </div>
          <Badge>{phrase.register}</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {phrase.categories.map((category) => (
            <Badge key={category.slug} className="bg-accent text-accent-foreground">
              {category.name}
            </Badge>
          ))}
          <Badge>{phrase.source_type.replaceAll("_", " ")}</Badge>
        </div>
        {phrase.usage_note ? <p className="text-sm text-muted-foreground">{phrase.usage_note}</p> : null}
        <Link href={`/phrases/${phrase.id}`} className="block">
          <Button variant="outline" className="w-full">
            Open phrase
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
