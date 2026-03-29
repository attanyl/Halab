import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminUsersPage() {
  return (
    <PageShell title="Admin users" description="Assign and inspect roles through database-backed admin tooling.">
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          The initial MVP keeps admin assignment simple: admin users are seeded manually and role enforcement lives in Supabase RLS.
        </CardContent>
      </Card>
    </PageShell>
  );
}
