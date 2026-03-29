import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent } from "@/components/ui/card";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  return (
    <PageShell title={`@${username}`} description="Public contributor or learner profile view.">
      <Card>
        <CardContent className="space-y-3 p-6">
          <p className="text-muted-foreground">
            Profile data comes from the `profiles` table. Seeded fallback mode shows the route shell even before Supabase is connected.
          </p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
