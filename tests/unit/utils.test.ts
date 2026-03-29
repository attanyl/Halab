import { describe, expect, it } from "vitest";
import { formatRelativeDate, slugify } from "@/lib/utils";

describe("utils", () => {
  it("slugifies mixed text", () => {
    expect(slugify("First Hellos From Aleppo")).toBe("first-hellos-from-aleppo");
  });

  it("formats null dates safely", () => {
    expect(formatRelativeDate(null)).toBe("Not yet");
  });
});
