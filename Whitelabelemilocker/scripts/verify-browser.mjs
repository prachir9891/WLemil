import { captureViewport } from "./browser-capture.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  permissions: ["clipboard-read", "clipboard-write"],
});
const page = await context.newPage(),
  errors = [],
  checks = [];
page.on("pageerror", (error) => errors.push(error.message));
try {
  await page.goto("http://127.0.0.1:5188/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.locator("main#main-content").count());
  checks.push("Homepage renders with local fonts");
  await page.getByText("Get a Call", { exact: true }).click();
  await page
    .locator("#exampleModal input[name=footer_name1]")
    .fill("Test Customer");
  await page
    .locator("#exampleModal input[name=footer_mail1]")
    .fill("test@example.com");
  await page
    .locator("#exampleModal input[name=footer_phonenumber1]")
    .fill("9999999999");
  await page.locator("#captcha").fill("5");
  await page.locator("#exampleModal button[type=submit]").click();
  await page.getByText("Please check the captcha answer.").waitFor();
  checks.push("Incorrect captcha is rejected");
  await page.locator("#captcha").fill("9");
  await page.locator("#exampleModal button[type=submit]").click();
  await page.getByText("Thank you! Your request has been saved.").waitFor();
  checks.push("Callback request saves through the API");
  await captureViewport(page, "reference/final-call-modal.png");
  await page.locator(".lead-modal-close").click();
  assert.equal(await page.locator("#exampleModal").count(), 0);
  await page.locator("details summary").first().click();
  assert.notEqual(
    await page.locator("details").first().getAttribute("open"),
    null,
  );
  checks.push("FAQ expands");
  const caseStudyUrl = page.url();
  await page.locator(".cs-card").first().click();
  await page.locator(".cs-btn").first().click();
  assert.equal(page.url(), caseStudyUrl);
  assert.equal(await page.getByRole("dialog").count(), 0);
  assert.equal(await page.locator("a.cs-btn,button.cs-btn").count(), 0);
  checks.push("Case-study cards and labels do not open pages or dialogs");
  await page.goto("http://127.0.0.1:5188/contact-us", {
    waitUntil: "networkidle",
  });
  await page.locator("[data-copy]").first().click();
  await page.locator("#toastx.show").waitFor();
  checks.push("Contact details copy to clipboard");
  await page.goto("http://127.0.0.1:5188/", { waitUntil: "networkidle" });
  await captureViewport(page, "reference/final-home-desktop.png");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  checks.push("Mobile page has no horizontal overflow");
  await page.locator("a[aria-controls=moreoption]").click();
  assert.equal(
    await page
      .locator("#moreoption")
      .evaluate((element) => element.classList.contains("show")),
    true,
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page
      .locator("#moreoption")
      .evaluate((element) => element.classList.contains("show")),
    false,
  );
  checks.push("Mobile menu opens and Escape closes it");
  await captureViewport(page, "reference/final-home-mobile.png");
  assert.deepEqual(errors, []);
  checks.push("No browser runtime errors");
  await fs.writeFile(
    "reference/workflow-test-report.json",
    JSON.stringify({ checks, errors, passed: true }, null, 2),
  );
  console.log(checks.join("\n"));
} finally {
  await browser.close();
}
