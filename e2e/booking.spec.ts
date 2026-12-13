import { expect, type Page, test } from "@playwright/test";

const bookingDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1); // no Sunday sessions
  return d.toISOString().slice(0, 10);
};

const fillValidForm = async (page: Page, problem: string) => {
  const form = page.locator("form[data-booking-form]");
  await form.locator('[name="name"]').fill("Test User");
  await form.locator('[name="email"]').fill("test@example.com");
  await form.locator('[name="phone"]').fill("+91 98765 43210");
  await form.locator('[name="company"]').fill("Acme Pvt Ltd");
  await form.locator('[name="topic"]').selectOption({ index: 1 });
  const url = form.locator('[name="productUrl"]');
  if (await url.count()) await url.fill("https://example.com");
  await form.locator('[name="problem"]').fill(problem);
  await form.locator('[name="date"]').fill(bookingDate());
  // Slot radios are visually hidden; pick the slot by its label like a user would.
  await form.locator(".gc-slots label", { hasText: "15:00" }).click();
  await expect(form.locator('input[name="time"][value="15:00"]')).toBeChecked();
  await form.locator('[name="consent"]').check();
};

test("empty submission shows validation errors and stays on the form", async ({ page }) => {
  await page.goto("/book/ai-integration");
  await page.locator('form[data-booking-form] button[type="submit"]').click();
  const errors = page.locator("[data-form-error]");
  await expect(errors).toContainText("valid email");
  await expect(errors).toContainText("privacy consent");
  await expect(page).toHaveURL(/\/book\/ai-integration$/);
});

test("checkout without a booking shows the empty state", async ({ page }) => {
  await page.goto("/book/checkout");
  await expect(page.locator("[data-checkout-empty]")).toBeVisible();
  await expect(page.locator("[data-checkout-content]")).toBeHidden();
});

for (const service of ["ai-integration", "consumer-experience", "product-consulting"]) {
  test(`books a ${service} session through demo PayU checkout`, async ({ page }) => {
    await page.goto(`/book/${service}`);
    const injected = "<img src=x onerror=alert(1)>";
    await fillValidForm(page, `Our checkout drops users on Android after the UPI hand-off. ${injected}`);
    await page.locator('form[data-booking-form] button[type="submit"]').click();

    await expect(page).toHaveURL(/\/book\/checkout$/);
    const ref = await page.locator("[data-field=ref]").textContent();
    expect(ref).toMatch(/^GC(AI|CX|QA)\d{6}[A-Z0-9]{4}$/);
    await expect(page.locator("[data-field=fee]")).toContainText("₹");
    // User text must render as text, never as markup.
    await expect(page.locator("[data-field=problem]")).toContainText(injected);
    await expect(page.locator("[data-field=problem] img")).toHaveCount(0);

    await page.locator("[data-pay]").click();
    await expect(page).toHaveURL(new RegExp(`/book/payment-success\\?ref=${ref}`));
    await expect(page.locator("main")).toContainText(ref ?? "");
    expect(await page.evaluate(() => sessionStorage.getItem("gc_booking"))).toBeNull();
  });
}

test("payment-failed page shows a sanitized reason", async ({ page }) => {
  await page.goto("/book/payment-failed?ref=GCAI261214ABCD&reason=%3Cscript%3Ealert(1)%3C%2Fscript%3E");
  await expect(page.locator("main")).toContainText("GCAI261214ABCD");
  await expect(page.locator("main script:not([type])")).toHaveCount(0);
});
