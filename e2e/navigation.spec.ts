import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/ai-integration",
  "/ai-integration/knowledge-book",
  "/ai-integration/agent-teams",
  "/ai-integration/departments",
  "/ai-integration/ontology",
  "/consumer-experience",
  "/consumer-experience/ux-audit",
  "/product-consulting",
  "/product-consulting/sample-report",
  "/industries",
  "/industries/bfsi",
  "/blog",
  "/book",
  "/why-goclever",
  "/engagement-models",
  "/faq",
  "/about",
  "/contact",
];

for (const route of routes) {
  test(`renders ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("ontology page lists ontology products", async ({ page }) => {
  await page.goto("/ai-integration/ontology");
  const table = page.locator("#products table, table#products, #products").first();
  await expect(table).toContainText("Palantir");
  await expect(table).toContainText("Neo4j");
});

test("header exposes the three service verticals and booking menu", async ({ page }) => {
  await page.goto("/");
  const nav = page.locator("#navbar");
  for (const href of ["/ai-integration", "/consumer-experience", "/product-consulting"]) {
    await expect(nav.locator(`a[href="${href}"]`).first()).toBeAttached();
  }
  for (const href of ["/book/ai-integration", "/book/consumer-experience", "/book/product-consulting"]) {
    await expect(nav.locator(`a[href="${href}"]`).first()).toBeAttached();
  }
});

test("shared footer links to both GoClever tool catalogs", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("#footer");
  await expect(footer.locator('a[href="https://devtools.goclever.in/"]')).toHaveText("Developer tools — devtools.goclever.in");
  await expect(footer.locator('a[href="https://tools.goclever.in/"]')).toHaveText("Everyday tools — tools.goclever.in");
});

test("mobile menu opens and shows links @mobile", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator(".mobile-nav-toggle");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator("#navbar")).toHaveClass(/navbar-mobile/);
  await expect(page.locator('#navbar a[href="/ai-integration"]').first()).toBeVisible();
});

test("about page shows one expert per practice", async ({ page }) => {
  await page.goto("/about");
  const team = page.locator("#team");
  for (const role of ["AI Business Strategy Expert", "AI Systems Engineering Expert", "Quality Assurance Expert"]) {
    await expect(team.getByText(role, { exact: true })).toBeVisible();
  }
  for (const href of ["/ai-integration", "/consumer-experience", "/product-consulting"]) {
    await expect(team.locator(`a.team-practice[href="${href}"]`)).toHaveCount(1);
  }
});

for (const route of ["/", "/ai-integration", "/portfolio", "/book/ai-integration"]) {
  test(`top bar has email, call and WhatsApp links on ${route}`, async ({ page }) => {
    await page.goto(route);
    const bar = page.locator("#topbar");
    await expect(bar.locator('a[href="mailto:office@goclever.in"]')).toHaveCount(1);
    await expect(bar.locator('a[href^="tel:+91"]')).toHaveCount(1);
    const wa = bar.locator('a[href^="https://wa.me/917000872216"]');
    await expect(wa).toBeVisible();
    await expect(wa).toHaveAttribute("rel", /noopener/);
  });
}

test("WhatsApp link is visible in the top bar on mobile @mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('#topbar a[href^="https://wa.me/917000872216"]')).toBeVisible();
  await expect(page.locator('#topbar a[href^="tel:"]')).toBeVisible();
});
