import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageShell } from "@/components/layout/page-shell";
import { forgotPasswordAction } from "@/lib/actions";

export default function ForgotPasswordPage() {
  return (
    <PageShell title="Forgot password" description="Enter your email to receive a password reset link.">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Reset your password</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" />
            </div>
            <Button type="submit" className="w-full" formAction={forgotPasswordAction}>
              Send reset link
            </Button>
          </form>
          <p className="text-sm text-muted-foreground">
            Remembered your password?{" "}
            <Link href="/auth/sign-in" className="font-medium text-foreground">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
