import { expect, test } from "@playwright/test";

test("portfolio lists AI projects and new apps, not removed ones", async ({ page }) => {
  await page.goto("/portfolio");
  const titles = page.locator(".portfolio-item h4");
  for (const name of [
    "Office Head Count AI",
    "MediScan Entry",
    "Mandi Bhav AI",
    "API Deployer",
    "GoClever Academy App",
    "Life Checker App",
    "Card Circle App",
    "Dine In Me",
  ]) {
    await expect(titles.filter({ hasText: name })).toHaveCount(1);
  }
  await expect(titles.filter({ hasText: "Library Management System" })).toHaveCount(0);
  await expect(page.locator('.portfolio-item img[src*="lmsips"]')).toHaveCount(0);
  await expect(page.locator(".portfolio-item.filter-ai")).toHaveCount(3);
});

test("portfolio images load", async ({ page, request }) => {
  await page.goto("/portfolio");
  const srcs = await page.locator(".portfolio-item img").evaluateAll((imgs) => imgs.map((i) => i.getAttribute("src")));
  for (const src of srcs) expect((await request.get(src ?? "")).status(), src ?? "").toBe(200);
});

test("AI Projects filter shows only AI work", async ({ page }) => {
  await page.goto("/portfolio");
  await page.locator('#portfolio-flters li[data-filter=".filter-ai"]').click();
  await expect(page.locator(".portfolio-item.filter-ai").first()).toBeVisible();
  await expect(page.locator(".portfolio-item.filter-app").first()).toBeHidden();
});
