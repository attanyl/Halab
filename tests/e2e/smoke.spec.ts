import { expect, test } from "@playwright/test";

test("home page renders marketing copy", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /learn how people from aleppo actually speak/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /browse lessons/i })).toBeVisible();
});

test("phrases page renders sample content", async ({ page }) => {
  await page.goto("/phrases");
  await expect(page.getByRole("heading", { name: /phrase library/i })).toBeVisible();
});
