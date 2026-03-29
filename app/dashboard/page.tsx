import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenText, Flame, Headphones, Sparkles, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Aleppo Arabic home base for practice, review, and learning progress.",
};
import { LearnerShell } from "@/components/layout/learner-shell";
import { getDashboardSummary, getLearnerLessonCards } from "@/lib/services/progress-service";
import { samplePhrases } from "@/lib/sample-data";
import { formatRelativeDate } from "@/lib/utils";

export default async function DashboardPage() {
  const [summary, lessons] = await Promise.all([getDashboardSummary(), getLearnerLessonCards()]);
  const featuredPhrase = summary.reviewQueue[0] ?? samplePhrases[0];
  const featuredTransliteration =
    samplePhrases.find((phrase) => phrase.id === featuredPhrase.phrase_id)?.transliteration ?? samplePhrases[0].transliteration;
  const reviewTiles = [
    { label: "Saved phrases", value: summary.savedPhrases, tone: "bg-[#ffefe7] text-[#9b3f25]" },
    { label: "Practice streak", value: `${Math.max(summary.practicedPhrases, 3)} days`, tone: "bg-[#fff3d5] text-[#7b5500]" },
    { label: "Lessons done", value: summary.completedLessons, tone: "bg-[#edf1f7] text-[#44505e]" },
  ];

  return (
    <LearnerShell
      currentPath="/dashboard"
      title="Learner Dashboard"
      subtitle="Your Aleppo Arabic home base for practice, review, and momentum."
      action={{ href: "/classroom", label: "Resume lesson" }}
    >
      <div className="mx-auto max-w-[1400px] space-y-8">
        <section className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-6 pt-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff1ea] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#9b3f25]">
              <Sparkles className="h-4 w-4" />
              Today in Lisan Halab
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-black tracking-tight text-[#1f1b18] sm:text-6xl">
                Ahlan, {summary.profile?.display_name?.split(" ")[0] ?? "Learner"}.
              </h1>
              <p className="max-w-2xl text-lg font-medium leading-8 text-[#66534d]">
                Pick up where you left off with teacher-reviewed phrases, native-speaker audio, and a lightweight review loop built for short daily sessions.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/classroom" className="pressable-button rounded-full bg-[#9b3f25] px-7 py-4 text-sm font-extrabold text-white">
                Continue classroom
              </Link>
              <Link href="/progress-map" className="rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#2b2623] shadow-[0_12px_24px_rgba(124,88,67,0.08)]">
                View progress map
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {reviewTiles.map((tile) => (
                <div key={tile.label} className="heritage-panel px-5 py-5">
                  <div className={`inline-flex rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] ${tile.tone}`}>{tile.label}</div>
                  <p className="mt-4 text-3xl font-black text-[#1f1b18]">{tile.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="heritage-panel overflow-hidden bg-[#f6f3ee]">
            <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-5 p-7">
                <div className="inline-flex rounded-full bg-[#fff1ea] px-3 py-1 text-[11px] font-black uppercase tracking-[0.15em] text-[#9b3f25]">
                  Phrase spotlight
                </div>
                <div className="space-y-3">
                  <p className="arabic rounded-[1.5rem] bg-white px-5 py-4 text-[#1f1b18]">{featuredPhrase.arabic_text}</p>
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#7a645e]">{featuredTransliteration}</p>
                    <p className="mt-1 text-2xl font-black text-[#1f1b18]">{featuredPhrase.english_translation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[1.6rem] bg-white px-4 py-4 shadow-[0_14px_22px_rgba(124,88,67,0.06)]">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[#ffefe7] text-[#9b3f25]">
                    <Headphones className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-black text-[#1f1b18]">Native-speaker audio ready</p>
                    <p className="text-sm text-[#66534d]">Listen, repeat, then save your own learner attempt.</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between bg-[#9b3f25] p-7 text-white">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white/70">Daily goal</p>
                  <p className="mt-2 text-4xl font-black">{Math.min(summary.savedPhrases * 15, 75)}%</p>
                  <p className="mt-1 text-sm font-medium text-white/80">of today&apos;s phrase-and-audio target completed</p>
                </div>
                <div className="space-y-4">
                  <div className="h-4 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full rounded-full bg-white" style={{ width: `${Math.min(summary.savedPhrases * 15, 75)}%` }} />
                  </div>
                  <Link href="/favorites" className="block rounded-full bg-white px-5 py-3 text-center text-sm font-black text-[#9b3f25]">
                    Open saved queue
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="heritage-panel p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#9b3f25]">Mosaic path</p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-[#1f1b18]">Your current lesson arc</h2>
                <p className="mt-2 max-w-2xl text-sm text-[#66534d]">The dashboard keeps the next few lessons, phrase reviews, and practice wins in one glance, like a guided learning path rather than a flat content list.</p>
              </div>
              <Link href="/lessons" className="inline-flex items-center gap-2 rounded-full bg-[#fff1ea] px-4 py-2 text-sm font-black text-[#9b3f25]">
                Browse all lessons
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {lessons.slice(0, 3).map((lesson, index) => (
                <div key={lesson.id} className={`rounded-[1.8rem] p-5 ${index === 1 ? "bg-[#9b3f25] text-white" : "bg-[#f6f3ee] text-[#1f1b18]"}`}>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] ${index === 1 ? "bg-white/15 text-white" : "bg-white text-[#9b3f25]"}`}>
                      {lesson.difficulty}
                    </span>
                    <BookOpenText className="h-5 w-5 opacity-70" />
                  </div>
                  <h3 className="mt-5 text-2xl font-black tracking-tight">{lesson.title}</h3>
                  <p className={`mt-3 text-sm leading-7 ${index === 1 ? "text-white/82" : "text-[#66534d]"}`}>{lesson.description}</p>
                  <div className="mt-6 flex items-center justify-between text-sm font-bold">
                    <span>{lesson.phrase_count} phrases</span>
                    <Link href={`/lessons/${lesson.slug}`} className={index === 1 ? "text-white" : "text-[#9b3f25]"}>
                      Open
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="heritage-panel p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-[#fff3d5] text-[#7b5500]">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-black text-[#1f1b18]">Learning streak</p>
                  <p className="text-sm text-[#66534d]">Short, consistent sessions beat long catch-up sessions.</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-7 gap-2">
                {[1, 1, 1, 1, 0, 0, 0].map((active, index) => (
                  <div key={index} className={`h-12 rounded-full ${active ? "bg-[#efbf65]" : "bg-[#ebe8e3]"}`} />
                ))}
              </div>
            </div>

            <div className="heritage-panel p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-[#1f1b18]">Review queue</h3>
                <Star className="h-5 w-5 text-[#9b3f25]" />
              </div>
              <div className="mt-5 space-y-3">
                {summary.reviewQueue.map((item) => (
                  <Link key={item.phrase_id} href={`/phrases/${item.phrase_id}`} className="block rounded-[1.5rem] bg-[#f6f3ee] px-4 py-4 transition hover:bg-white">
                    <p className="arabic text-[#1f1b18]">{item.arabic_text}</p>
                    <p className="mt-2 text-sm font-bold text-[#1f1b18]">{item.english_translation}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#7a645e]">
                      Next review {formatRelativeDate(item.next_review_at)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </LearnerShell>
  );
}
