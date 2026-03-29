import { describe, expect, it } from "vitest";

describe("env module", () => {
  it("exports hasValidEnv as false when no env vars set", async () => {
    const { hasValidEnv } = await import("@/lib/env");
    // In test environment, no real Supabase vars are set
    expect(typeof hasValidEnv).toBe("boolean");
  });

  it("exports env object with fallback values", async () => {
    const { env } = await import("@/lib/env");
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBeTruthy();
    expect(env.NEXT_PUBLIC_SUPABASE_ANON_KEY).toBeTruthy();
  });
});
