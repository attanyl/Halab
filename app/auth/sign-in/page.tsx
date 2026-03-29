import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SignInCard } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Lisan Halab account to continue learning Aleppo Arabic.",
};

export default function SignInPage() {
  return (
    <PageShell title="Sign in" description="Use email and password or request a magic link.">
      <SignInCard />
    </PageShell>
  );
}
