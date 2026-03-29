import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent } from "@/components/ui/card";

export default function TeacherPage() {
  return (
    <PageShell title="Teacher workspace" description="Create phrases and lessons, then track their moderation status.">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["/teacher/phrases/new", "Submit phrase", "Add a new phrase and send it into review."],
          ["/teacher/lessons/new", "Create lesson", "Build a lesson from approved phrases."],
          ["/teacher/submissions", "Track submissions", "See pending, approved, and rejected contributions."],
        ].map(([href, title, copy]) => (
          <Link key={href} href={href}>
            <Card className="h-full transition hover:-translate-y-0.5">
              <CardContent className="space-y-2 p-6">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="text-sm text-muted-foreground">{copy}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
