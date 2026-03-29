import { redirect } from "next/navigation";
import { hasValidEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/types/database";

const DEMO_USER = {
  id: "00000000-0000-0000-0000-000000000003",
  email: "learner@demo.local",
  aud: "authenticated",
  role: "authenticated",
  app_metadata: {},
  user_metadata: {},
  created_at: new Date().toISOString(),
} as const;

export async function requireUser() {
  if (!hasValidEnv) {
    return DEMO_USER as unknown as Awaited<ReturnType<typeof _getSupabaseUser>>;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/sign-in");
  }

  return user;
}

async function _getSupabaseUser() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  return data.user!;
}

export async function requireRole(roles: AppRole[]) {
  if (!hasValidEnv) {
    return { user: DEMO_USER as unknown as Awaited<ReturnType<typeof _getSupabaseUser>>, role: "learner" as AppRole };
  }

  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !roles.includes(profile.role)) {
    redirect("/dashboard");
  }

  return { user, role: profile.role as AppRole };
}
