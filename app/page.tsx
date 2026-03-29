import Link from "next/link";
import { LessonCard } from "@/components/lessons/lesson-card";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { PhraseCard } from "@/components/phrases/phrase-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getApprovedLessons } from "@/lib/services/lessons-service";
import { getApprovedPhrases } from "@/lib/services/phrases-service";

export default async function HomePage() {
  const [lessons, phrases] = await Promise.all([getApprovedLessons(), getApprovedPhrases()]);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-6 py-10">
      <section className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="space-y-6">
          <div className="mosaic-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold text-primary">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d67c3f]" />
            Community-first Aleppo Arabic
          </div>
          <h1 className="display-heading max-w-3xl text-5xl font-bold leading-[0.95] text-[#26483f] md:text-7xl">
            Learn Aleppo Arabic through real phrases, real voices, and repeatable practice.
          </h1>
          <p className="max-w-2xl text-xl font-semibold leading-8 text-muted-foreground">
            Built for diaspora learners, contributors, and teachers who want a living phrase library instead of a generic course.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/lessons">
              <Button size="lg">Start learning</Button>
            </Link>
            <Link href="/phrases">
              <Button variant="secondary" size="lg">
                Browse phrases
              </Button>
            </Link>
          </div>
          <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              ["10+", "seed phrases"],
              ["3", "lesson paths"],
              ["Audio", "native + learner"],
            ].map(([value, label]) => (
              <div key={label} className="app-slab px-5 py-4">
                <div className="display-heading text-3xl font-bold text-primary">{value}</div>
                <div className="text-sm font-extrabold uppercase tracking-[0.08em] text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="soft-panel rounded-[2rem] bg-[linear-gradient(180deg,#17635c,#1e786d)] p-6 text-white">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#cceee8]">Today's focus</p>
                <h2 className="display-heading text-3xl font-bold">Greeting Pack</h2>
              </div>
              <div className="rounded-2xl bg-white/14 px-4 py-3 text-right">
                <div className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#cceee8]">Streak-ready</div>
                <div className="text-2xl font-black">12 min</div>
              </div>
            </div>

            <div className="rounded-[1.7rem] border border-white/20 bg-white/12 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#ffd89e]">Phrase spotlight</p>
                  <p className="arabic mt-2 rounded-[1.2rem] bg-white/95 px-4 py-3 text-[#2d2a26]">أهلين فيكن</p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.08em] text-[#cceee8]">ahleen feekon</p>
                  <p className="mt-1 text-xl font-extrabold">Welcome, all of you</p>
                </div>
                <div className="grid h-20 w-20 place-items-center rounded-[1.6rem] bg-[#f4b565] text-3xl text-[#6c431f] shadow-[0_8px_0_rgba(108,67,31,0.16)]">
                  ♫
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="app-slab bg-white px-4 py-4 text-foreground">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#8a592d]">Teacher queue</span>
                  <span className="rounded-full bg-[#fff1d8] px-2 py-1 text-xs font-extrabold text-[#8a592d]">2 pending</span>
                </div>
                <p className="mt-3 text-lg font-extrabold">Submit phrases, audio, and lessons for review.</p>
              </div>
              <div className="app-slab bg-white px-4 py-4 text-foreground">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-primary">Learner queue</span>
                  <span className="rounded-full bg-[#e7f6f2] px-2 py-1 text-xs font-extrabold text-primary">Next review</span>
                </div>
                <p className="mt-3 text-lg font-extrabold">Save favorites and come back through lightweight spaced review.</p>
              </div>
            </div>

            <div className="app-slab bg-[#f4b565] px-5 py-5 text-[#5e3819]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#8a592d]">Progress feel</p>
                  <p className="mt-1 text-2xl font-black">Small wins, every session</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#8a592d]">Completion</div>
                  <div className="text-3xl font-black">68%</div>
                </div>
              </div>
              <div className="progress-meter mt-4 bg-white/45">
                <span style={{ width: "68%" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Authentic phrase library", "Arabic, transliteration, translation, and usage notes in one readable card."],
          ["Teacher-led lessons", "Ordered phrase sets that feel like short, focused learning paths."],
          ["Audio practice", "Native speaker recordings and learner attempts share the same flow."],
        ].map(([title, copy], index) => (
          <Card
            key={title}
            className={index === 0 ? "bg-[#e7f6f2]" : index === 1 ? "bg-white" : "bg-[#fff1d8]"}
          >
            <CardContent className="space-y-3 p-6">
              <div className="grid h-12 w-12 place-items-center rounded-[1.2rem] bg-white text-xl text-primary shadow-[0_6px_0_rgba(38,72,63,0.08)]">
                {index === 0 ? "A" : index === 1 ? "L" : "S"}
              </div>
              <h2 className="display-heading text-2xl font-bold">{title}</h2>
              <p className="text-sm font-semibold text-muted-foreground">{copy}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <WaitlistForm />
        <Card className="bg-white">
          <CardContent className="space-y-5 p-8">
            <div className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#8a592d]">
              Why it works
            </div>
            <h2 className="display-heading text-4xl font-bold leading-tight text-[#26483f]">
              The app feels friendly, but the content stays serious and community-reviewed.
            </h2>
            <div className="grid gap-3">
              {[
                "Phrases, audio, and lessons are submitted by contributors and reviewed before becoming public.",
                "Learners get a clear path: browse, save, practice, and revisit.",
                "The product is designed to be demoable on seeded data from day one.",
              ].map((item) => (
                <div key={item} className="app-slab px-4 py-4 text-base font-extrabold text-foreground">
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="display-heading text-4xl font-bold">Sample lessons</h2>
            <p className="text-lg font-semibold text-muted-foreground">
              Seeded content makes the MVP demoable right after setup.
            </p>
          </div>
          <Link href="/lessons" className="text-sm font-extrabold">
            View all lessons
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {lessons.slice(0, 2).map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="display-heading text-4xl font-bold">Sample phrases</h2>
            <p className="text-lg font-semibold text-muted-foreground">
              English-first browsing with proper Arabic rendering and room for variants.
            </p>
          </div>
          <Link href="/phrases" className="text-sm font-extrabold">
            View all phrases
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {phrases.slice(0, 3).map((phrase) => (
            <PhraseCard key={phrase.id} phrase={phrase} />
          ))}
        </div>
      </section>
    </div>
  );
}
