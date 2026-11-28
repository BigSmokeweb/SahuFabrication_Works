import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { categories, services } from "../../src/lib/services";
test("service mega menu supports categories, search, dismissal and mobile navigation", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", {
    name: "Products & Services",
    exact: true,
  });
  const panel = page.locator("#services-discovery");
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel.locator(".discovery-grid a")).toHaveCount(10);
  const accessibility = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  await panel
    .getByRole("button", {
      name: "Site Safety & Traffic Fittings",
      exact: true,
    })
    .click();
  await expect(panel.locator(".discovery-grid a")).toHaveCount(4);
  const search = page.getByRole("searchbox", {
    name: "Search products and services",
  });
  await search.fill("polycarbonate");
  await expect(panel.locator(".discovery-grid a")).toHaveCount(1);
  await expect(
    panel.getByRole("link", { name: /Polycarbonate rolling shutters/ }),
  ).toBeVisible();
  await search.fill("unavailable-service");
  await expect(
    panel.getByRole("heading", { name: "No matching services" }),
  ).toBeVisible();
  await search.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.locator("main").click({ position: { x: 1, y: 1 } });
  await expect(panel).toHaveCount(0);
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await trigger.click();
    await search.fill("polycarbonate");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    ).toBe(true);
    await panel
      .getByRole("link", { name: /Polycarbonate rolling shutters/ })
      .click();
    await expect(page).toHaveURL(/\/services\/polycarbonate-rolling-shutters$/);
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toBeVisible();
    await expect(panel).toHaveCount(0);
  }
});
test("detailed service guide supports navigation, keyboard FAQs and a selected enquiry", async ({
  page,
}) => {
  await page.goto("/services/motorised-rolling-shutters");
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Detailed guide", exact: true })
    .click();
  await expect(page).toHaveURL(/#guide$/);
  const topics = page.getByRole("tablist", { name: "Service guide topics" });
  const firstTopic = topics.getByRole("tab", {
    name: "How it works",
    exact: true,
  });
  await firstTopic.focus();
  await firstTopic.press("ArrowDown");
  await expect(
    topics.getByRole("tab", { name: "Site & installation", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("tabpanel", { name: "Site & installation", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("End");
  await expect(
    page.getByRole("tabpanel", {
      name: "Understanding your quote",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "FAQs", exact: true })
    .click();
  await expect(page).toHaveURL(/#faq$/);
  const question = page
    .locator(".landing-faq summary")
    .filter({ hasText: "Will the shutter work during a power cut?" });
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(question.locator("..")).toHaveAttribute("open", "");
  await expect(page.locator(".workflow-grid > li")).toHaveCount(6);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page
    .getByRole("link", {
      name: "Enquire About Motorised rolling shutters",
      exact: true,
    })
    .click();
  await expect(page.locator('select[name="service"]')).toHaveValue(
    "Motorised rolling shutters",
  );
});
test("main pages and all service detail routes load", async ({ page }) => {
  test.setTimeout(90000);
  for (const path of [
    "/",
    "/about",
    "/services",
    "/gallery",
    "/contact",
    "/privacy",
    ...new Set([
      ...categories.map((c) => "/services/" + c.slug),
      ...services.map((s) => "/services/" + s.slug),
    ]),
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".page-heading, .breadcrumb")).toHaveCount(0);
    if (path.startsWith("/services/")) {
      await expect(
        page.locator(".service-hero, .service-section-nav, #enquiry"),
      ).toHaveCount(0);
    }
    const images = path.startsWith("/services/")
      ? page.locator(".service-product-visual img")
      : page.locator("img:visible");
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty("complete", true);
      expect(
        await image.evaluate((i) => (i as HTMLImageElement).naturalWidth),
        path,
      ).toBeGreaterThan(0);
    }
  }
});
test("slider and gallery filter/lightbox work with keyboard", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Next service" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Make an entrance",
  );
  await page.goto("/gallery");
  await page
    .getByRole("button", { name: "Gates & Safety Doors", exact: true })
    .first()
    .click();
  await expect(page.locator(".gallery-item")).toHaveCount(1);
  await page.locator(".gallery-item").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator(".gallery-item")).toBeFocused();
});
test("photo collection supports browsing and restores focus after closing", async ({
  page,
}) => {
  await page.goto("/gallery");
  const firstPhoto = page.getByRole("button", {
    name: "Open Photo 01",
    exact: true,
  });
  await firstPhoto.click();
  const preview = page.getByRole("dialog", { name: "Photo 01", exact: true });
  await expect(preview).toBeVisible();
  await preview.getByRole("button", { name: "Next photo" }).click();
  await expect(
    page.getByRole("dialog", { name: "Photo 03", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(preview).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(preview).not.toBeVisible();
  await expect(firstPhoto).toBeFocused();
});
test("gallery name drafts survive reloads and export the correct photo mapping", async ({
  page,
}) => {
  await page.goto("/gallery");
  await page
    .getByRole("button", { name: "Edit photo names", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Photo 01 name", exact: true })
    .fill("Motorised steel shutter");
  await page.reload();
  await expect(
    page.getByRole("button", {
      name: "Open Motorised steel shutter",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Edit photo names", exact: true })
    .click();
  await expect(
    page.getByRole("textbox", { name: "Photo 01 name", exact: true }),
  ).toHaveValue("Motorised steel shutter");
  await page.getByRole("button", { name: "Done editing", exact: true }).click();
  await expect(
    page.getByRole("textbox", { name: "Photo 01 name", exact: true }),
  ).toHaveCount(0);
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export names", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("sahu-gallery-photo-names.json");
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  const payload = JSON.parse(Buffer.concat(chunks).toString());
  expect(
    payload.photos.find((photo: { id: string }) => photo.id === "01"),
  ).toMatchObject({
    name: "Motorised steel shutter",
    src: "/images/gallery/photo-01.webp",
  });
  await page
    .getByRole("button", { name: "Open Motorised steel shutter", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Motorised steel shutter", exact: true }),
  ).toBeVisible();
});
test("form validation and unavailable delivery are explicit", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send Enquiry", exact: true }).click();
  await expect(
    page.getByText("Enter your name (at least 2 characters)."),
  ).toBeVisible();
  await page.getByLabel("Your name *").fill("Asha Patil");
  await page.getByLabel("Phone number *").fill("9876543210");
  await page.getByLabel("Required service *").selectOption("Rolling Shutters");
  await page
    .getByLabel("About your requirement *")
    .fill("Need a shutter for my shop entrance.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send Enquiry", exact: true }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your enquiry has not been sent",
  );
  await expect(page.getByLabel("Your name *")).toHaveValue("Asha Patil");
});
test("hero swipes follow the pointer, reverse, and preserve vertical touch scrolling", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Featured services" });
  const bounds = await hero.boundingBox();
  expect(bounds).not.toBeNull();
  const y = bounds!.y + 200;
  await page.mouse.move(290, y);
  await page.mouse.down();
  await page.mouse.move(120, y, { steps: 8 });
  expect(
    await page
      .locator(".hero-stage")
      .evaluate((el) =>
        parseFloat((el as HTMLElement).style.getPropertyValue("--hero-drag")),
      ),
  ).toBeLessThan(0);
  await page.mouse.up();
  await expect(page.locator("h1")).toContainText("Make an entrance");
  // Re-grab during the spring's return; there is no input lockout.
  await page.mouse.move(110, y);
  await page.mouse.down();
  await page.mouse.move(290, y, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator("h1")).toContainText("Strength in every detail");
  if (browserName === "chromium") {
    const touch = await page.context().newCDPSession(page);
    await touch.send("Emulation.setTouchEmulationEnabled", { enabled: true });
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 290, y: 300 }],
    });
    for (let i = 1; i <= 8; i++)
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: 290 - 20 * i, y: 300 }],
      });
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect(page.locator("h1")).toContainText("Make an entrance");
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 370, y: 600 }],
    });
    for (let i = 1; i <= 10; i++)
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: 370, y: 600 - 25 * i }],
      });
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(20);
    await expect(page.locator("h1")).toContainText("Make an entrance");
    await touch.detach();
  }
});
test("responsive widths have no horizontal overflow and menu works", async ({
  page,
}) => {
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    ).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact Us", exact: true })
    .click();
  await expect(page).toHaveURL(/contact/);
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeVisible();
});
test("representative pages pass axe WCAG AA checks", async ({ page }) => {
  for (const path of [
    "/",
    "/services",
    "/services/motorised-rolling-shutters",
    "/services/site-safety-fittings",
    "/contact",
    "/gallery",
  ]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations, path).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const mobile = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(mobile.violations).toEqual([]);
});
test("production headers and endpoint integrity", async ({ request }) => {
  const page = await request.get("/");
  const h = page.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(
    h["content-security-policy"]
      .split(";")
      .find((p) => p.includes("script-src")),
  ).not.toContain("unsafe-inline");
  expect(h["content-security-policy"]).not.toContain("unsafe-eval");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["cross-origin-opener-policy"]).toBe("same-origin");
  expect(h["x-permitted-cross-domain-policies"]).toBe("none");
  expect(h["x-robots-tag"]).toContain("noindex");
  expect((await request.get("/api/enquiry")).status()).toBe(405);
  const cross = await request.post("/api/enquiry", {
    headers: { Origin: "https://evil.example" },
    data: { name: "test" },
  });
  expect(cross.status()).toBe(403);
  expect(cross.headers()["content-security-policy"]).toBe(
    "default-src 'none'; frame-ancestors 'none'",
  );
  expect((await request.get("/missing-page")).status()).toBe(404);
});
