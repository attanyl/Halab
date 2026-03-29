import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SignUpCard } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Join Lisan Halab as a learner or teacher to start preserving Aleppo Arabic.",
};

export default function SignUpPage() {
  return (
    <PageShell title="Create an account" description="Choose your path as a learner or teacher after signup.">
      <SignUpCard />
    </PageShell>
  );
}
