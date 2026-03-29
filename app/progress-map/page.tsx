import Link from "next/link";
import { Castle, Compass, Lock, Minus, Plus, Sparkles, Store, Users } from "lucide-react";
import { LearnerShell } from "@/components/layout/learner-shell";
import { getDashboardSummary, getLearnerLessonCards } from "@/lib/services/progress-service";

const mapStops = [
  {
    title: "Souq greetings",
    subtitle: "Completed",
    icon: Store,
    className: "left-[8%] top-[65%]",
    state: "done",
  },
  {
    title: "Citadel phrases",
    subtitle: "Current expedition",
    icon: Castle,
    className: "left-[36%] top-[38%]",
    state: "current",
  },
  {
    title: "Family visits",
    subtitle: "Locked next",
    icon: Lock,
    className: "left-[66%] top-[26%]",
    state: "locked",
  },
];

export default async function ProgressMapPage() {
  const [summary, lessons] = await Promise.all([getDashboardSummary(), getLearnerLessonCards()]);
  const currentLesson = lessons[0];

  return (
    <LearnerShell
      currentPath="/progress-map"
      title="Progress Map"
      subtitle="A visual path through saved phrases, lessons, and practice milestones."
      action={{ href: "/classroom", label: "Start daily lesson" }}
    >
      <div className="mx-auto max-w-[1400px]">
        <section className="relative min-h-[760px] overflow-hidden rounded-[2.5rem] border border-[rgba(221,192,185,0.42)] bg-[#f6f3ee] shadow-[0_20px_40px_rgba(86,66,61,0.06)]">
          <div className="map-dots absolute inset-0 opacity-80" />
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 760" fill="none" preserveAspectRatio="none">
            <path d="M180 520C300 500 370 420 430 320C500 205 700 160 880 250" stroke="#ddc0b9" strokeWidth="8" strokeDasharray="14 18" strokeLinecap="round" />
            <path d="M180 520C300 500 370 420 430 320" stroke="#9b3f25" strokeWidth="8" strokeLinecap="round" />
          </svg>

          <div className="absolute inset-0">
            {mapStops.map((stop) => {
              const Icon = stop.icon;
              const isCurrent = stop.state === "current";
              const isLocked = stop.state === "locked";

              return (
                <div key={stop.title} className={`absolute ${stop.className}`}>
                  <div className="relative flex flex-col items-center">
                    {isCurrent ? <div className="absolute -inset-5 animate-ping rounded-full bg-[#9b3f25]/20" /> : null}
                    <div
                      className={`relative grid h-20 w-20 place-items-center rounded-full border-4 ${
                        isCurrent
                          ? "border-[#9b3f25] bg-white text-[#9b3f25] shadow-[0_18px_32px_rgba(155,63,37,0.18)]"
                          : isLocked
                            ? "border-dashed border-[#89726c] bg-[#e5e2dd] text-[#89726c]"
                            : "border-[#9b3f25] bg-[#9b3f25] text-white"
                      }`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className={`mt-4 rounded-[1.3rem] px-5 py-3 text-center shadow-sm ${isCurrent ? "bg-[#9b3f25] text-white" : "bg-white text-[#1f1b18]"}`}>
                      <p className="text-[11px] font-black uppercase tracking-[0.16em]">{stop.subtitle}</p>
                      <p className="mt-1 text-lg font-black">{stop.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="absolute right-6 top-6 w-full max-w-[390px] rounded-[2rem] border border-[rgba(221,192,185,0.3)] bg-[rgba(252,249,244,0.86)] p-7 shadow-[0_24px_40px_rgba(86,66,61,0.08)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#9b3f25]">Active lesson</p>
                <h1 className="mt-2 text-3xl font-black tracking-tight text-[#1f1b18]">{currentLesson?.title ?? "Citadel greetings"}</h1>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-full bg-[#fff1ea] text-[#9b3f25]">
                <Sparkles className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[#66534d]">
              This visual path is a learner-facing MVP view. It groups lessons, phrase sets, and culture moments into a progression map so practice feels guided instead of list-heavy.
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Vocabulary set: greetings and quick responses",
                "Audio drill: listen and repeat twice",
                "Culture note: placeholder curator panel for approved context",
              ].map((item, index) => (
                <div key={item} className={`rounded-[1.4rem] px-4 py-4 ${index === 1 ? "border-2 border-[#9b3f25]/20 bg-white" : "bg-[#f6f3ee]"}`}>
                  <p className="text-sm font-bold text-[#1f1b18]">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[rgba(137,114,108,0.12)] pt-5">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-[0.16em] text-[#7a645e]">
                <span>Chapter progress</span>
                <span>{summary.completedLessons + 1}/6 tiles</span>
              </div>
              <div className="mt-4 flex gap-2">
                {[1, 1, 1, 1, 0, 0].map((item, index) => (
                  <div key={index} className={`mosaic-hex h-4 flex-1 ${item ? "bg-[#efbf65]" : "bg-[#e5e2dd]"}`} />
                ))}
              </div>
            </div>
          </aside>

          <div className="absolute bottom-6 left-6 flex flex-col gap-3">
            {[Plus, Minus, Compass].map((Icon, index) => (
              <button key={index} className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#66534d] shadow-[0_12px_22px_rgba(124,88,67,0.08)] transition hover:text-[#9b3f25]" aria-label={`Map control ${index + 1}`}>
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>

          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-full bg-[#1f1b18] px-6 py-4 text-white shadow-[0_20px_34px_rgba(31,27,24,0.25)]">
            <div className="flex -space-x-2">
              {["MA", "RK", "+8"].map((label, index) => (
                <div key={index} className={`grid h-10 w-10 place-items-center rounded-full border-2 border-[#1f1b18] text-xs font-black ${index < 2 ? "bg-[#ead7cf] text-[#8f3d27]" : "bg-[#9b3f25]"}`}>
                  {label}
                </div>
              ))}
            </div>
            <div className="h-6 w-px bg-white/20" />
            <div className="flex items-center gap-2 text-sm font-medium">
              <Users className="h-4 w-4 text-[#efbf65]" />
              <span>14 learners exploring nearby in demo mode</span>
            </div>
          </div>
        </section>
      </div>
    </LearnerShell>
  );
}
