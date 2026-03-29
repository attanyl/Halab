import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { magicLinkAction, signInAction, signUpAction } from "@/lib/actions";

export function SignInCard() {
  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="Minimum 8 characters" />
          </div>
          <Button type="submit" className="w-full" formAction={signInAction}>
            Sign in
          </Button>
          <Button type="submit" variant="outline" className="w-full" formAction={magicLinkAction}>
            Email me a magic link
          </Button>
        </form>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            <Link href="/auth/forgot-password" className="font-medium text-foreground">
              Forgot password?
            </Link>
          </p>
          <p>
            Need an account?{" "}
            <Link href="/auth/sign-up" className="font-medium text-foreground">
              Create one
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function SignUpCard() {
  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form className="space-y-4" action={signUpAction}>
          <div className="space-y-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input id="signup-email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input id="signup-password" name="password" type="password" placeholder="Minimum 8 characters" />
          </div>
          <Button type="submit" className="w-full">
            Sign up
          </Button>
        </form>
        <p className="text-sm text-muted-foreground">
          Already have an account? <Link href="/auth/sign-in" className="font-medium text-foreground">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
