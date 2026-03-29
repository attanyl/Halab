import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getCurrentUserProfile, signOut } from "@/lib/services/auth-service";

const baseNavItems = [
  { href: "/lessons", label: "Lessons" },
  { href: "/phrases", label: "Phrases" },
  { href: "/about", label: "About" },
];

export async function SiteHeader() {
  const profile = await getCurrentUserProfile();
  const navItems = [
    ...baseNavItems,
    ...(profile?.role === "teacher" ? [{ href: "/teacher", label: "Teacher" }] : []),
    ...(profile?.role === "admin" ? [{ href: "/moderation", label: "Moderation" }] : []),
  ];

  return (
    <header className="sticky top-0 z-30 bg-background/95 backdrop-blur">
      <div className="border-b border-[rgba(116,97,71,0.08)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="grid h-[4.2rem] w-[4.2rem] place-items-center rounded-[1.35rem] border border-[rgba(116,97,71,0.12)] bg-white text-sm font-black uppercase tracking-[0.16em] text-[#9b3f25] shadow-[0_10px_22px_rgba(131,100,62,0.08)]">
              LH
            </span>
            <span className="min-w-0">
              <span className="display-heading block truncate text-lg font-bold leading-none">Lisan Halab</span>
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
                Aleppo Arabic
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {profile ? (
              <>
                <Link
                  href="/dashboard"
                  className="hidden items-center gap-2 rounded-[1rem] border border-[rgba(116,97,71,0.12)] bg-white px-4 py-2 text-sm font-extrabold shadow-[0_8px_16px_rgba(131,100,62,0.06)] sm:inline-flex"
                >
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                  {profile.display_name}
                </Link>
                <form action={signOut}>
                  <Button variant="outline" size="sm" type="submit">
                    Sign out
                  </Button>
                </form>
              </>
            ) : (
              <>
                <Link href="/auth/sign-in" className="text-sm font-extrabold text-muted-foreground">
                  Sign in
                </Link>
                <Link href="/auth/sign-up">
                  <Button size="sm">Join waitlist</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="border-b border-[rgba(116,97,71,0.08)] bg-white/72">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <nav className="flex flex-wrap items-center gap-2">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  index === 0
                    ? "rounded-[1rem] bg-primary px-4 py-2 text-sm font-extrabold text-white shadow-[0_6px_0_rgba(15,106,97,0.18)]"
                    : "rounded-[1rem] bg-transparent px-4 py-2 text-sm font-extrabold text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[#8a592d]">
              Community reviewed
            </span>
            <span className="rounded-full bg-[#e7f6f2] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-primary">
              Audio ready
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
