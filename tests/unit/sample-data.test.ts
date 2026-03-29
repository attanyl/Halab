import { describe, expect, it } from "vitest";
import {
  sampleCategories,
  sampleDashboard,
  sampleLessons,
  samplePhrases,
  sampleSubmissions,
} from "@/lib/sample-data";

describe("sample-data integrity", () => {
  it("provides at least 2 approved phrases", () => {
    const approved = samplePhrases.filter((p) => p.status === "approved");
    expect(approved.length).toBeGreaterThanOrEqual(2);
  });

  it("provides at least 1 approved lesson", () => {
    const approved = sampleLessons.filter((l) => l.status === "approved");
    expect(approved.length).toBeGreaterThanOrEqual(1);
  });

  it("every lesson has a slug", () => {
    for (const lesson of sampleLessons) {
      expect(lesson.slug).toBeTruthy();
    }
  });

  it("every phrase has arabic_text, transliteration, and english_translation", () => {
    for (const phrase of samplePhrases) {
      expect(phrase.arabic_text).toBeTruthy();
      expect(phrase.transliteration).toBeTruthy();
      expect(phrase.english_translation).toBeTruthy();
    }
  });

  it("dashboard has a profile", () => {
    expect(sampleDashboard.profile).toBeTruthy();
    expect(sampleDashboard.profile?.role).toBe("learner");
  });

  it("categories has at least 3 entries", () => {
    expect(sampleCategories.length).toBeGreaterThanOrEqual(3);
  });

  it("submissions has at least 1 entry", () => {
    expect(sampleSubmissions.length).toBeGreaterThanOrEqual(1);
  });

  it("lesson phrases reference existing sample phrases", () => {
    const phraseIds = new Set(samplePhrases.map((p) => p.id));
    for (const lesson of sampleLessons) {
      for (const phrase of lesson.phrases ?? []) {
        expect(phraseIds.has(phrase.id)).toBe(true);
      }
    }
  });
});
