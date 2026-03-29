import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatRelativeDate } from "@/lib/utils";
import { getContributorSubmissions } from "@/lib/services/moderation-service";

export default async function TeacherSubmissionsPage() {
  const submissions = await getContributorSubmissions();

  return (
    <PageShell title="My submissions" description="Track what is pending review, approved, or sent back with changes requested.">
      <div className="grid gap-4">
        {submissions.map((submission) => (
          <Card key={submission.id}>
            <CardContent className="flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-medium">{submission.contribution_type.replaceAll("_", " ")}</p>
                <p className="text-sm text-muted-foreground">Submitted {formatRelativeDate(submission.created_at)}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge>{submission.status}</Badge>
                {submission.reviewer_notes ? <p className="text-sm text-muted-foreground">{submission.reviewer_notes}</p> : null}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
