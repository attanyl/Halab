import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageShell } from "@/components/layout/page-shell";
import { resetPasswordAction } from "@/lib/actions";

export default function ResetPasswordPage() {
  return (
    <PageShell title="Set new password" description="Choose a new password for your account.">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Set new password</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">New password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Minimum 8 characters"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Repeat your new password"
              />
            </div>
            <Button type="submit" className="w-full" formAction={resetPasswordAction}>
              Update password
            </Button>
          </form>
        </CardContent>
      </Card>
    </PageShell>
  );
}
