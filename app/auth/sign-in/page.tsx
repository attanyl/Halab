import { PageShell } from "@/components/layout/page-shell";
import { SignInCard } from "@/components/forms/auth-forms";

export default function SignInPage() {
  return (
    <PageShell title="Sign in" description="Use email and password or request a magic link.">
      <SignInCard />
    </PageShell>
  );
}
