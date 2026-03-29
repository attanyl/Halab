import { OnboardingForm } from "@/components/forms/onboarding-form";
import { PageShell } from "@/components/layout/page-shell";

export default function OnboardingPage() {
  return (
    <PageShell title="Onboarding" description="Set up your public profile and choose whether you are here to learn or contribute.">
      <OnboardingForm />
    </PageShell>
  );
}
