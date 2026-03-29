import { notFound } from "next/navigation";
import { AudioPlayer } from "@/components/audio/audio-player";
import { AudioRecorder } from "@/components/audio/audio-recorder";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { learnerAudioUploadAction, practicePhraseAction, savePhraseAction } from "@/lib/actions";
import { getPhraseById } from "@/lib/services/phrases-service";

export default async function PhraseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const phrase = await getPhraseById(id);
  if (!phrase) notFound();

  return (
    <PageShell title={phrase.english_translation} description={phrase.usage_note ?? "Aleppo Arabic phrase detail."}>
      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="flex flex-wrap gap-3">
            <form action={savePhraseAction}>
              <input type="hidden" name="phrase_id" value={phrase.id} />
              <Button type="submit" variant="outline">
                Save phrase
              </Button>
            </form>
            <form action={practicePhraseAction}>
              <input type="hidden" name="phrase_id" value={phrase.id} />
              <Button type="submit">Mark practiced</Button>
            </form>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>{phrase.register}</Badge>
            {phrase.categories.map((category: { id: string; name: string }) => (
              <Badge key={category.id}>{category.name}</Badge>
            ))}
          </div>
          <p className="arabic">{phrase.arabic_text}</p>
          <p>{phrase.transliteration}</p>
          <p className="font-medium">{phrase.english_translation}</p>
          {phrase.audio[0] ? <AudioPlayer src={`/${phrase.audio[0].storage_path}`} /> : <p className="text-sm text-muted-foreground">No approved audio is attached in the fallback demo.</p>}
        </CardContent>
      </Card>
      <Card>
        <CardContent className="space-y-4 p-6">
          <h2 className="text-lg font-semibold">Record your own attempt</h2>
          <AudioRecorder />
          <form action={learnerAudioUploadAction} className="space-y-3 rounded-2xl border border-border p-4">
            <input type="hidden" name="phrase_id" value={phrase.id} />
            <input type="hidden" name="mime_type" value="audio/webm" />
            <div>
              <label htmlFor="storage_path" className="mb-2 block text-sm font-medium">
                Fallback uploaded file path
              </label>
              <input
                id="storage_path"
                name="storage_path"
                placeholder="learner-recordings/demo-attempt.webm"
                className="h-11 w-full rounded-2xl border border-input bg-white px-4 text-sm"
              />
            </div>
            <Button type="submit" variant="outline">
              Save learner attempt metadata
            </Button>
          </form>
        </CardContent>
      </Card>
    </PageShell>
  );
}
