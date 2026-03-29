import type { ReactNode } from "react";
import Link from "next/link";
import {
  Bell,
  BookOpenText,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Map,
  MessagesSquare,
  Search,
  Settings,
} from "lucide-react";
import { getCurrentUserProfile, signOut } from "@/lib/services/auth-service";
import { cn } from "@/lib/utils";

type ShellAction = {
  href: string;
  label: string;
};

type LearnerShellProps = {
  currentPath: string;
  title: string;
  subtitle: string;
  action: ShellAction;
  children: ReactNode;
};

const sidebarItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/classroom", label: "Classroom", icon: GraduationCap },
  { href: "/progress-map", label: "Progress Map", icon: Map },
  { href: "/community", label: "Community Hub", icon: MessagesSquare },
  { href: "/phrases", label: "Phrase Library", icon: BookOpenText },
];

function isActivePath(currentPath: string, href: string) {
  return currentPath === href || currentPath.startsWith(`${href}/`);
}

export async function LearnerShell({ currentPath, title, subtitle, action, children }: LearnerShellProps) {
  const profile = await getCurrentUserProfile();

  return (
    <div className="heritage-shell min-h-screen">
      <aside className="heritage-sidebar hidden xl:flex">
        <div className="shrink-0 space-y-4">
          <div className="rounded-[1.6rem] bg-[#f6f2eb] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            <div className="grid h-[4.15rem] place-items-center rounded-[1.3rem] bg-white text-xl font-black uppercase tracking-[0.18em] text-[#9b3f25] shadow-[0_10px_22px_rgba(131,100,62,0.08)]">
              LH
            </div>
            <div className="mt-2 px-1">
              <p className="text-sm font-black tracking-tight text-[#8f3d27]">Lisan Halab</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7a645e]">Community-first Aleppo Arabic</p>
            </div>
          </div>

          <div className="rounded-[1.6rem] bg-[#f6f2eb] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#ead7cf] text-xs font-black text-[#8f3d27]">
                {(profile?.display_name ?? "Learner").slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-[#2b2623]">{profile?.display_name ?? "Learner Sample"}</p>
                <p className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a645e]">
                  {profile?.role === "teacher" ? "Contributor mode" : "Learner path"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <nav className="mt-6 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = isActivePath(currentPath, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold transition-all",
                  active
                    ? "translate-x-1 bg-[#fcf9f4] text-[#9b3f25] shadow-[0_12px_24px_rgba(123,79,57,0.08)]"
                    : "text-[#66534d] hover:bg-[#f6f3ee] hover:text-[#9b3f25]",
                )}
              >
                <Icon className={cn("h-5 w-5", active ? "stroke-[2.4]" : "stroke-[2.1]")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 space-y-3 border-t border-[rgba(86,66,61,0.1)] pt-5">
          <Link href={action.href} className="pressable-button block rounded-[1.2rem] bg-[#9b3f25] px-4 py-3 text-center text-sm font-extrabold text-white">
            {action.label}
          </Link>
          <div className="space-y-1">
            <Link href="/profile/learner-sample" className="flex items-center gap-3 rounded-full px-3 py-2 text-sm font-semibold text-[#66534d] hover:bg-[#f6f3ee]">
              <Compass className="h-4 w-4" />
              Profile
            </Link>
            <Link href="/about" className="flex items-center gap-3 rounded-full px-3 py-2 text-sm font-semibold text-[#66534d] hover:bg-[#f6f3ee]">
              <Settings className="h-4 w-4" />
              About
            </Link>
            <form action={signOut}>
              <button type="submit" className="flex w-full items-center gap-3 rounded-full px-3 py-2 text-sm font-semibold text-[#66534d] hover:bg-[#f6f3ee]">
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="xl:ml-72">
        <header className="heritage-topbar">
          <div className="flex min-w-0 items-center gap-5">
            <div>
              <p className="text-2xl font-black tracking-tight text-[#2b2623]">{title}</p>
              <p className="text-sm font-medium text-[#66534d]">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a736d]" />
              <input
                aria-label="Search app"
                placeholder="Search phrases or lessons"
                className="h-11 w-64 rounded-full border border-[rgba(137,114,108,0.16)] bg-[#f6f3ee] pl-11 pr-4 text-sm outline-none transition focus:border-[rgba(155,63,37,0.28)] focus:bg-white"
              />
            </label>
            <button className="grid h-11 w-11 place-items-center rounded-full text-[#66534d] transition hover:bg-[#f6f3ee]" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </button>
            <div className="grid h-11 w-11 place-items-center rounded-full bg-[#ead7cf] text-sm font-black text-[#8f3d27]">
              {(profile?.display_name ?? "LS").slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="px-4 pb-28 pt-6 sm:px-6 lg:px-8 xl:px-10">{children}</div>

        <nav className="heritage-mobile-nav xl:hidden">
          {sidebarItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const active = isActivePath(currentPath, item.href);
            return (
              <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-1 text-[11px] font-bold", active ? "text-[#9b3f25]" : "text-[#7a645e]")}>
                <Icon className="h-5 w-5" />
                <span>{item.label.split(" ")[0]}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
