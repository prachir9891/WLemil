import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const origin = process.env.INTERACTION_ORIGIN || "http://127.0.0.1:5188";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
});
const page = await context.newPage(),
  errors = [],
  checks = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.route("**/*", (route) =>
  route.request().url().startsWith(origin) ? route.continue() : route.abort(),
);
try {
  for (const width of [320, 390, 640, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(origin + "/", { waitUntil: "domcontentloaded" });
    await page.locator("#main-content").waitFor();
    // The callback action is also present in the company menu for small screens.
    if (width < 1200) {
      await page.locator("[aria-controls=moreoption]").first().click();
      await page.locator("#moreoption").waitFor({ state: "visible" });
      await page.keyboard.press("Tab");
      assert.ok(
        await page.evaluate(() =>
          document
            .getElementById("moreoption")
            .contains(document.activeElement),
        ),
      );
      await page.keyboard.press("Escape");
    }
    await page.evaluate(() =>
      document.querySelector('a[href="#leadModal"]').click(),
    );
    await page.locator("#exampleModal").waitFor({ state: "visible" });
    const sizes = await page
      .locator("#exampleModal .modal-content")
      .evaluate((element) => ({
        client: element.clientWidth,
        scroll: element.scrollWidth,
        right: element.getBoundingClientRect().right,
      }));
    assert.ok(
      sizes.scroll <= sizes.client + 2,
      `Modal overflow at ${width}: ${JSON.stringify(sizes)}`,
    );
    assert.ok(sizes.right <= width, `Modal outside viewport at ${width}`);
    await page.keyboard.press("Shift+Tab");
    assert.ok(
      await page.evaluate(() =>
        document
          .getElementById("exampleModal")
          .contains(document.activeElement),
      ),
    );
    const button = page.locator("#exampleModal button[type=submit]");
    await button.focus();
    await page.keyboard.press("Tab");
    assert.ok(
      await page.evaluate(() =>
        document
          .getElementById("exampleModal")
          .contains(document.activeElement),
      ),
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#exampleModal").count(), 0);
    checks.push(`Navigation, callback sizing, focus, and Escape at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/blog", { waitUntil: "domcontentloaded" });
  await page
    .locator(".blog-page-grid .blogz-card")
    .last()
    .waitFor({ state: "attached" });
  assert.equal(await page.locator(".blog-page-grid .blogz-card").count(), 71);
  assert.equal(
    await page.locator(".collection-toolbar,.collection-pagination").count(),
    0,
  );
  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    const fits = await page
      .locator(".blog-page-grid .blogz-card")
      .evaluateAll((cards) =>
        cards.every((card) => {
          const rect = card.getBoundingClientRect();
          return rect.left >= 0 && rect.right <= innerWidth;
        }),
      );
    assert.ok(fits, `Blog cards fit at ${width}px`);
  }
  checks.push(
    "All 71 Blog cards fit mobile and tablet viewports without extra controls",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".blogz-btn").first().click();
  await page.locator(".blog-detail-article").waitFor();
  const articleLayout = await page
    .locator(".blog-detail-container")
    .evaluate((element) => ({
      direction: getComputedStyle(element).flexDirection,
      width: element.getBoundingClientRect().width,
    }));
  assert.equal(articleLayout.direction, "column");
  assert.ok(articleLayout.width <= 390);
  checks.push("Blog article opens with a stacked mobile layout");
  await page.goto(origin + "/business-case-studies", {
    waitUntil: "domcontentloaded",
  });
  await page.locator(".cs-card").last().waitFor({ state: "attached" });
  assert.equal(await page.locator(".cs-card").count(), 33);
  const caseStudyUrl = page.url();
  await page.locator(".cs-card").first().click();
  await page.locator(".cs-btn").first().click();
  assert.equal(page.url(), caseStudyUrl);
  assert.equal(await page.getByRole("dialog").count(), 0);
  assert.equal(await page.locator("a.cs-btn,button.cs-btn").count(), 0);
  checks.push("Case-study cards and labels do not open pages or dialogs");
  await page.goto(origin + "/");
  await page
    .getByRole("button", { name: "Open contact form", exact: true })
    .click();
  await page.getByRole("dialog", { name: "Contact Us", exact: true }).waitFor();
  await page.keyboard.press("Escape");
  checks.push("Mobile contact action opens its form");
  await page.goto(origin + "/acceptable-use-policy#reporting", {
    waitUntil: "domcontentloaded",
  });
  await page.locator("#reporting").waitFor();
  await page.waitForTimeout(100);
  assert.ok(
    await page
      .locator("#reporting")
      .evaluate(
        (element) => Math.abs(element.getBoundingClientRect().top) < 200,
      ),
  );
  checks.push("Direct policy-section links scroll after lazy loading");
  await page.goto(origin + "/why-choose-us", { waitUntil: "domcontentloaded" });
  assert.equal(
    await page
      .locator(".wcu-head")
      .evaluate((element) => getComputedStyle(element).opacity),
    "1",
  );
  assert.equal(await page.locator(".wcu-stat:visible").count(), 6);
  checks.push("All six performance statistics remain visible on mobile");
  checks.push("Reduced-motion content remains visible");
  assert.deepEqual(errors, []);
  await fs.writeFile(
    "reference/responsive-interactions.json",
    JSON.stringify({ passed: true, checks, errors }, null, 2),
  );
  console.log(checks.join("\n"));
} finally {
  await browser.close();
}
