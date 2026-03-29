import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Lisan Halab, a community-first platform for preserving the Aleppo Arabic dialect.",
};

export default function AboutPage() {
  return (
    <PageShell
      title="About Lisan Halab"
      description="A focused MVP for preserving and teaching community-spoken Aleppo Arabic through contribution and moderation."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="space-y-3 p-6">
            <h2 className="text-xl font-semibold">Why this exists</h2>
            <p className="text-muted-foreground">
              This is not a generic Arabic app. It is intentionally centered on Aleppo speech patterns, diaspora learning needs, and community-reviewed phrase/audio collection.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-3 p-6">
            <h2 className="text-xl font-semibold">How the MVP works</h2>
            <p className="text-muted-foreground">
              Teachers and contributors submit phrases, audio, and lessons. Admins moderate submissions. Learners browse approved content, save phrases, and practice with lightweight review cues.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
