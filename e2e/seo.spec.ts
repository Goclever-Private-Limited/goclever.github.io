import { expect, test } from "@playwright/test";

const SUFFIX = "| GoClever · AI Integration Partner for Enterprises";

test("home page has enterprise AI title and share preview metadata", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("GoClever — AI Integration Partner for Enterprises");

  const meta = (sel: string) => page.locator(sel).getAttribute("content");
  expect(await meta('meta[property="og:title"]')).toContain("AI Integration Partner for Enterprises");
  expect(await meta('meta[property="og:image"]')).toBe("https://goclever.in/favicon-512.png");
  expect(await meta('meta[name="description"]')).toBeTruthy();
  await expect(page.locator('link[rel="icon"]').first()).toHaveAttribute("href", /favicon/);
});

test("share image and favicons are served", async ({ request }) => {
  for (const path of ["/favicon-512.png", "/favicon.ico", "/favicon.svg", "/site.webmanifest"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});

test("sub-pages use the branded title suffix", async ({ page }) => {
  await page.goto("/ai-integration/ontology");
  await expect(page).toHaveTitle(new RegExp(`${SUFFIX.replace(/[|·]/g, "\\$&")}$`));
});

test("checkout is excluded from search engines", async ({ page }) => {
  await page.goto("/book/checkout");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("meta descriptions never repeat the page title or brand tagline", async ({ request }) => {
  const home = await (await request.get("/")).text();
  const routes = new Set<string>(["/"]);
  for (const [, href] of home.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (!/\.(png|ico|svg|webp|webmanifest|css|js|xml|woff2?)$/.test(href)) routes.add(href.replace(/\/$/, "") || "/");
  }
  for (const extra of ["/book/checkout", "/book/payment-success", "/book/payment-failed"]) routes.add(extra);
  expect(routes.size).toBeGreaterThan(40);

  const problems: string[] = [];
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "").toLowerCase();
    const pageTitle = title.split(" | ")[0].toLowerCase();
    if (!desc) problems.push(`${route}: missing description`);
    if (desc.includes("ai integration partner")) problems.push(`${route}: description repeats brand tagline`);
    if (pageTitle.length > 3 && desc.includes(pageTitle)) problems.push(`${route}: description repeats title "${pageTitle}"`);
  }
  expect(problems).toEqual([]);
});
