import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent } from "@/components/ui/card";

export default function ModerationPage() {
  return (
    <PageShell title="Moderation dashboard" description="Review phrases, lessons, and audio uploads with an audit trail.">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["/moderation/phrases", "Phrase queue"],
          ["/moderation/audio", "Audio queue"],
          ["/moderation/lessons", "Lesson queue"],
        ].map(([href, label]) => (
          <Link key={href} href={href}>
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold">{label}</h2>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
