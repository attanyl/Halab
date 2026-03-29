import { PageShell } from "@/components/layout/page-shell";
import { SignUpCard } from "@/components/forms/auth-forms";

export default function SignUpPage() {
  return (
    <PageShell title="Create an account" description="Choose your path as a learner or teacher after signup.">
      <SignUpCard />
    </PageShell>
  );
}
