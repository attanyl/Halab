"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Flame, Play, RotateCcw, Volume2, X } from "lucide-react";
import type { LessonListItem, PhraseListItem } from "@/lib/types/app";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface QuizOption {
  id: number;
  label: string;
  correct: boolean;
}

type AnswerState = "unanswered" | "correct" | "incorrect";

interface ClassroomSessionProps {
  lesson: LessonListItem;
  phrases: PhraseListItem[];
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Fisher-Yates shuffle (non-mutating). */
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Build four quiz options for a given phrase, using other phrases as distractors. */
function buildOptions(
  currentPhrase: PhraseListItem,
  allPhrases: PhraseListItem[],
): QuizOption[] {
  const distractors = shuffle(
    allPhrases.filter((p) => p.id !== currentPhrase.id),
  ).slice(0, 3);

  const options: QuizOption[] = [
    { id: 1, label: currentPhrase.english_translation, correct: true },
    ...distractors.map((d, i) => ({
      id: i + 2,
      label: d.english_translation,
      correct: false,
    })),
  ];

  // If we don't have enough distractors, pad with clearly-wrong placeholders.
  while (options.length < 4) {
    options.push({
      id: options.length + 1,
      label: "(no other phrase available)",
      correct: false,
    });
  }

  return shuffle(options);
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function ClassroomSession({ lesson, phrases }: ClassroomSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentPhrase = phrases[currentIndex];
  const totalPhrases = phrases.length;
  const progressPct = totalPhrases > 0 ? ((currentIndex) / totalPhrases) * 100 : 0;

  // Rebuild options when the phrase changes (not on every render).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const options = useMemo(
    () => (currentPhrase ? buildOptions(currentPhrase, phrases) : []),
    // We intentionally only depend on currentIndex so options stay stable
    // for the same phrase, even though buildOptions uses randomness.
    [currentIndex, phrases],
  );

  /* ---------- actions ---------- */

  const handleSelect = useCallback(
    (option: QuizOption) => {
      if (answerState !== "unanswered") return; // already answered
      setSelectedId(option.id);
    },
    [answerState],
  );

  const handleCheck = useCallback(() => {
    if (selectedId === null) return;
    const chosen = options.find((o) => o.id === selectedId);
    if (!chosen) return;

    if (chosen.correct) {
      setAnswerState("correct");
      setScore((s) => s + 1);
    } else {
      setAnswerState("incorrect");
    }
  }, [selectedId, options]);

  const handleNext = useCallback(() => {
    const nextIdx = currentIndex + 1;
    if (nextIdx >= totalPhrases) {
      setCompleted(true);
      return;
    }
    setCurrentIndex(nextIdx);
    setSelectedId(null);
    setAnswerState("unanswered");
  }, [currentIndex, totalPhrases]);

  const handleSkip = useCallback(() => {
    handleNext();
  }, [handleNext]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedId(null);
    setAnswerState("unanswered");
    setScore(0);
    setCompleted(false);
  }, []);

  /* ---------- audio playback ---------- */

  const handlePlayAudio = useCallback(() => {
    if (!currentPhrase?.audio?.length) return;
    const audioUrl = currentPhrase.audio[0].storage_path;
    try {
      const audio = new Audio(audioUrl);
      audio.play().catch(() => {
        /* silently fail if no real audio file */
      });
    } catch {
      /* ignore */
    }
  }, [currentPhrase]);

  /* ---------- completion screen ---------- */

  if (completed) {
    return (
      <div className="mx-auto max-w-xl space-y-8 py-16 text-center">
        <div className="heritage-panel space-y-6 p-10">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f5e9]">
            <Check className="h-10 w-10 text-[#2e7d32]" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-[#1f1b18]">
            Lesson complete!
          </h1>
          <p className="text-lg font-medium text-[#66534d]">
            You scored <span className="font-black text-[#9b3f25]">{score}</span> out
            of <span className="font-black">{totalPhrases}</span> on{" "}
            <span className="font-black">{lesson.title}</span>.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={handleRestart}
              className="pressable-button inline-flex items-center gap-2 rounded-full bg-[#9b3f25] px-8 py-3 text-sm font-black text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Restart lesson
            </button>
            <Link
              href="/classroom"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#ddc0b9] px-8 py-3 text-sm font-black text-[#66534d] transition hover:bg-[#f6f3ee]"
            >
              Back to lessons
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- guard: no phrases ---------- */

  if (!currentPhrase) {
    return (
      <div className="heritage-panel mx-auto max-w-md p-10 text-center">
        <p className="text-lg font-bold text-[#66534d]">
          This lesson has no phrases yet.
        </p>
        <Link
          href="/classroom"
          className="mt-6 inline-block rounded-full bg-[#9b3f25] px-8 py-3 text-sm font-black text-white"
        >
          Back to lessons
        </Link>
      </div>
    );
  }

  /* ---------- option styling ---------- */

  function optionClasses(option: QuizOption) {
    const base = "rounded-[1.7rem] border-2 p-6 text-left transition";

    if (answerState === "unanswered") {
      // Nothing checked yet
      if (option.id === selectedId) {
        return `${base} border-[#9b3f25] bg-[#fff1ea] shadow-[0_4px_0_0_#7f2a12]`;
      }
      return `${base} border-[rgba(221,192,185,0.5)] bg-white shadow-[0_4px_0_0_#e5e2dd] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#ddc0b9]`;
    }

    // After checking
    if (option.correct) {
      return `${base} border-[#2e7d32] bg-[#e8f5e9] shadow-[0_4px_0_0_#1b5e20]`;
    }
    if (option.id === selectedId && !option.correct) {
      return `${base} border-[#c62828] bg-[#ffebee] shadow-[0_4px_0_0_#b71c1c]`;
    }
    return `${base} border-[rgba(221,192,185,0.5)] bg-white/60 opacity-60 shadow-[0_4px_0_0_#e5e2dd]`;
  }

  function badgeClasses(option: QuizOption) {
    if (answerState !== "unanswered" && option.correct) {
      return "bg-[#2e7d32] text-white";
    }
    if (answerState !== "unanswered" && option.id === selectedId && !option.correct) {
      return "bg-[#c62828] text-white";
    }
    if (option.id === selectedId) {
      return "bg-[#9b3f25] text-white";
    }
    return "border-2 border-[#ddc0b9] text-[#66534d]";
  }

  function labelClasses(option: QuizOption) {
    if (answerState !== "unanswered" && option.correct) {
      return "font-black text-[#2e7d32]";
    }
    if (answerState !== "unanswered" && option.id === selectedId && !option.correct) {
      return "font-black text-[#c62828]";
    }
    if (option.id === selectedId) {
      return "font-black text-[#9b3f25]";
    }
    return "font-bold text-[#1f1b18]";
  }

  /* ---------- render ---------- */

  const hasAudio = currentPhrase.audio && currentPhrase.audio.length > 0;

  return (
    <div className="mx-auto grid max-w-[1320px] gap-8 xl:grid-cols-[1.08fr_0.92fr]">
      {/* ---------- Main quiz area ---------- */}
      <section className="space-y-6">
        {/* Progress bar */}
        <div className="heritage-panel p-5">
          <div className="flex items-center gap-5">
            <Link
              href="/dashboard"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#f6f3ee] text-[#66534d]"
            >
              <X className="h-5 w-5" />
            </Link>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#e5e2dd]">
              <div
                className="relative h-full rounded-full bg-[#9b3f25] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              >
                <div className="absolute inset-0 animate-pulse bg-white/15" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ffdea7] px-4 py-2 text-sm font-black text-[#7b5500]">
              <Flame className="h-4 w-4" />
              {score}
            </div>
          </div>
        </div>

        {/* Phrase prompt + options */}
        <div className="heritage-panel overflow-hidden bg-[#f6f3ee] p-10 sm:p-14">
          <div className="space-y-10 text-center">
            <div className="space-y-4">
              <p className="text-[12px] font-black uppercase tracking-[0.22em] text-[#9b3f25]">
                Translate this phrase
              </p>
              <h1 className="text-5xl font-black tracking-tight text-[#1f1b18] sm:text-6xl">
                {currentPhrase.transliteration}
              </h1>
              {currentPhrase.usage_note && (
                <p className="text-base font-medium text-[#66534d]">
                  {currentPhrase.usage_note}
                </p>
              )}
            </div>

            <div className="flex justify-center">
              <button
                onClick={handlePlayAudio}
                disabled={!hasAudio}
                className={`pressable-button grid h-24 w-24 place-items-center rounded-full ${
                  hasAudio
                    ? "bg-[#9b3f25] text-white"
                    : "cursor-not-allowed bg-[#ddc0b9] text-white/70"
                }`}
                aria-label="Play phrase audio"
              >
                <Play className="ml-1 h-10 w-10 fill-current" />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  disabled={answerState !== "unanswered"}
                  className={optionClasses(option)}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-[1rem] text-sm font-black ${badgeClasses(option)}`}
                    >
                      {answerState !== "unanswered" && option.correct ? (
                        <Check className="h-5 w-5" />
                      ) : answerState !== "unanswered" &&
                        option.id === selectedId &&
                        !option.correct ? (
                        <X className="h-5 w-5" />
                      ) : (
                        option.id
                      )}
                    </span>
                    <span className={`text-xl ${labelClasses(option)}`}>
                      {option.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Sidebar ---------- */}
      <aside className="space-y-6 xl:pt-20">
        {/* Cultural context */}
        <div className="heritage-panel overflow-hidden">
          <div className="h-52 bg-[linear-gradient(135deg,#9b3f25_0%,#c05a3e_50%,#efbf65_100%)]" />
          <div className="space-y-5 p-6">
            <h2 className="text-2xl font-black tracking-tight text-[#1f1b18]">
              {lesson.title}
            </h2>
            <p className="text-sm leading-7 text-[#66534d]">
              {lesson.description}
            </p>
            <div className="flex items-center gap-3 border-t border-[rgba(137,114,108,0.12)] pt-4 text-sm font-black uppercase tracking-[0.16em] text-[#7a645e]">
              <Volume2 className="h-4 w-4 text-[#9b3f25]" />
              {hasAudio ? "Audio available" : "Audio + context pairing"}
            </div>
          </div>
        </div>

        {/* Lesson progress dots */}
        <div className="heritage-panel p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[12px] font-black uppercase tracking-[0.18em] text-[#7a645e]">
              Lesson progress
            </h3>
            <span className="text-[12px] font-black uppercase tracking-[0.16em] text-[#9b3f25]">
              {totalPhrases > 0
                ? `${Math.round((currentIndex / totalPhrases) * 100)}%`
                : "0%"}
            </span>
          </div>
          <div className="mt-5 grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(totalPhrases, 10)}, 1fr)` }}>
            {phrases.map((_, idx) => {
              let dotClass = "h-11 rounded-full ";
              if (idx < currentIndex) {
                dotClass += "bg-[#efbf65]"; // completed
              } else if (idx === currentIndex) {
                dotClass +=
                  "bg-[#9b3f25] ring-2 ring-[#9b3f25]/30 ring-offset-2 ring-offset-white"; // active
              } else {
                dotClass += "bg-[#e5e2dd]"; // upcoming
              }
              return <div key={idx} className={dotClass} />;
            })}
          </div>
        </div>

        {/* Action bar */}
        <div className="heritage-panel flex items-center justify-between gap-4 p-5">
          <button
            onClick={handleSkip}
            className="rounded-full px-5 py-3 text-sm font-black text-[#66534d] transition hover:bg-[#f6f3ee]"
          >
            Skip for now
          </button>

          {answerState !== "unanswered" && (
            <div
              className={`rounded-full px-4 py-3 text-sm font-bold ${
                answerState === "correct"
                  ? "bg-[#e8f5e9] text-[#2e7d32]"
                  : "bg-[#ffebee] text-[#c62828]"
              }`}
            >
              {answerState === "correct" ? "Correct!" : "Not quite - try the next one"}
            </div>
          )}

          {answerState === "unanswered" ? (
            <button
              onClick={handleCheck}
              disabled={selectedId === null}
              className={`pressable-button rounded-full px-8 py-3 text-sm font-black text-white ${
                selectedId === null
                  ? "cursor-not-allowed bg-[#ddc0b9]"
                  : "bg-[#9b3f25]"
              }`}
            >
              Check answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="pressable-button inline-flex items-center gap-2 rounded-full bg-[#9b3f25] px-8 py-3 text-sm font-black text-white"
            >
              {currentIndex + 1 >= totalPhrases ? "Finish" : "Next"}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
