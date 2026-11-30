import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("private enquiry desk has a branded setup state and no public data access", async ({
  page,
  request,
}) => {
  const response = await page.goto("/admin");
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(
    page.getByRole("heading", { name: /Your workshop/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Private desk awaiting setup" }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toHaveCount(0);
  const records = await request.get("/api/admin/enquiries");
  expect(records.status()).toBe(401);
  expect(records.headers()["cache-control"]).toContain("no-store");
  expect(await records.text()).not.toContain("phone");
  expect(
    (
      await request.patch("/api/admin/enquiries", {
        data: { status: "Completed", note: "Unauthorised" },
      })
    ).status(),
  ).toBe(401);
  await expect(page.locator("body")).not.toContainText("Aarav Shah");
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await Promise.all([
    page.waitForURL("/"),
    page.getByRole("link", { name: "Back to website" }).click(),
  ]);
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeVisible();
});

test("fictional admin preview is unavailable in the production build", async ({
  request,
}) => {
  expect((await request.get("/admin/preview")).status()).toBe(404);
});
