import Link from "next/link";
import { Flame, Play, Volume2 } from "lucide-react";
import { LearnerShell } from "@/components/layout/learner-shell";
import { samplePhrases } from "@/lib/sample-data";

const promptPhrase = samplePhrases[1] ?? samplePhrases[0];
const options = [
  { id: 1, label: "How are you?", correct: true },
  { id: 2, label: "Where are you going?", correct: false },
  { id: 3, label: "What is your name?", correct: false },
  { id: 4, label: "Goodbye for now", correct: false },
];

export default function ClassroomPage() {
  return (
    <LearnerShell
      currentPath="/classroom"
      title="Classroom"
      subtitle="Focused lesson play with audio, phrase prompts, and repeatable practice loops."
      action={{ href: "/classroom", label: "Continue lesson" }}
    >
      <div className="mx-auto grid max-w-[1320px] gap-8 xl:grid-cols-[1.08fr_0.92fr]">
        <section className="space-y-6">
          <div className="heritage-panel p-5">
            <div className="flex items-center gap-5">
              <Link href="/dashboard" className="grid h-10 w-10 place-items-center rounded-full bg-[#f6f3ee] text-[#66534d]">
                ×
              </Link>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#e5e2dd]">
                <div className="relative h-full w-2/3 rounded-full bg-[#9b3f25]">
                  <div className="absolute inset-0 animate-pulse bg-white/15" />
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ffdea7] px-4 py-2 text-sm font-black text-[#7b5500]">
                <Flame className="h-4 w-4" />
                12
              </div>
            </div>
          </div>

          <div className="heritage-panel overflow-hidden bg-[#f6f3ee] p-10 sm:p-14">
            <div className="space-y-10 text-center">
              <div className="space-y-4">
                <p className="text-[12px] font-black uppercase tracking-[0.22em] text-[#9b3f25]">Translate this phrase</p>
                <h1 className="text-5xl font-black tracking-tight text-[#1f1b18] sm:text-6xl">{promptPhrase.transliteration}</h1>
                <p className="text-base font-medium text-[#66534d]">Teacher-reviewed starter phrase for the MVP classroom flow.</p>
              </div>

              <div className="flex justify-center">
                <button className="pressable-button grid h-24 w-24 place-items-center rounded-full bg-[#9b3f25] text-white" aria-label="Play phrase audio">
                  <Play className="ml-1 h-10 w-10 fill-current" />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {options.map((option) => (
                  <button
                    key={option.id}
                    className={`rounded-[1.7rem] border-2 p-6 text-left transition ${
                      option.correct
                        ? "border-[#9b3f25] bg-[#fff1ea] shadow-[0_4px_0_0_#7f2a12]"
                        : "border-[rgba(221,192,185,0.5)] bg-white shadow-[0_4px_0_0_#e5e2dd] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#ddc0b9]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-[1rem] text-sm font-black ${
                          option.correct ? "bg-[#9b3f25] text-white" : "border-2 border-[#ddc0b9] text-[#66534d]"
                        }`}
                      >
                        {option.id}
                      </span>
                      <span className={`text-xl ${option.correct ? "font-black text-[#9b3f25]" : "font-bold text-[#1f1b18]"}`}>{option.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6 xl:pt-20">
          <div className="heritage-panel overflow-hidden">
            <div className="h-52 bg-[linear-gradient(135deg,#9b3f25_0%,#c05a3e_50%,#efbf65_100%)]" />
            <div className="space-y-5 p-6">
              <h2 className="text-2xl font-black tracking-tight text-[#1f1b18]">Cultural context</h2>
              <p className="text-sm leading-7 text-[#66534d]">
                This panel is intentionally placeholder sample content. In the real workflow, teachers and moderators would attach approved usage notes so learners get trustworthy context instead of invented lore.
              </p>
              <div className="flex items-center gap-3 border-t border-[rgba(137,114,108,0.12)] pt-4 text-sm font-black uppercase tracking-[0.16em] text-[#7a645e]">
                <Volume2 className="h-4 w-4 text-[#9b3f25]" />
                Audio + context pairing
              </div>
            </div>
          </div>

          <div className="heritage-panel p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-[12px] font-black uppercase tracking-[0.18em] text-[#7a645e]">Lesson progress</h3>
              <span className="text-[12px] font-black uppercase tracking-[0.16em] text-[#9b3f25]">80%</span>
            </div>
            <div className="mt-5 grid grid-cols-5 gap-3">
              {[1, 1, 1, 1, 0].map((item, index) => (
                <div
                  key={index}
                  className={`h-11 rounded-full ${item ? (index === 3 ? "bg-[#9b3f25] ring-2 ring-[#9b3f25]/30 ring-offset-2 ring-offset-white" : "bg-[#efbf65]") : "bg-[#e5e2dd]"}`}
                />
              ))}
            </div>
          </div>

          <div className="heritage-panel flex items-center justify-between gap-4 p-5">
            <button className="rounded-full px-5 py-3 text-sm font-black text-[#66534d] transition hover:bg-[#f6f3ee]">Skip for now</button>
            <div className="rounded-full bg-[#ffdad6] px-4 py-3 text-sm font-bold text-[#93000a]">Sample feedback: correct answer selected</div>
            <button className="pressable-button rounded-full bg-[#9b3f25] px-8 py-3 text-sm font-black text-white">Check answer</button>
          </div>
        </aside>
      </div>
    </LearnerShell>
  );
}
