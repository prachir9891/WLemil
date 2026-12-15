import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const origin = "http://127.0.0.1:5188",
  checks = [];
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
});
await page.route("**/*", (route) =>
  route.request().url().startsWith(origin) ? route.continue() : route.abort(),
);
try {
  await page.goto(origin + "/", { waitUntil: "domcontentloaded" });
  await page.locator("#main-content").waitFor();
  await page.evaluate(() =>
    document.querySelector('a[href="#leadModal"]').click(),
  );
  const callback = page.locator("#exampleModal form");
  await callback.locator("[name=footer_name1]").fill("Responsive QA");
  await callback
    .locator("[name=footer_mail1]")
    .fill("responsive-qa@example.invalid");
  await callback.locator("[name=footer_phonenumber1]").fill("9999999999");
  await callback.locator("[name=capt]").fill("9");
  await callback.locator("[type=submit]").click();
  await callback
    .getByRole("status")
    .filter({ hasText: "Your request has been saved" })
    .waitFor();
  assert.equal(await callback.getAttribute("aria-busy"), "false");
  checks.push("Callback form validates and saves to the local API");
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Open contact form", exact: true })
    .click();
  const contact = page.locator("#contactForm");
  await contact.locator("[name=name]").fill("Responsive QA");
  await contact.locator("[name=email]").fill("responsive-qa@example.invalid");
  await contact.locator("[name=number]").fill("9999999999");
  await contact.locator("[name=requirement]").selectOption({ label: "Others" });
  await contact.locator("[name=budget]").selectOption({ index: 1 });
  await contact.locator("[name=message]").fill("Responsive form verification.");
  await contact.locator("[type=submit]").click();
  await contact
    .getByRole("status")
    .filter({ hasText: "Your request has been saved" })
    .waitFor();
  assert.equal(await contact.getAttribute("aria-busy"), "false");
  checks.push("Mobile contact form saves its selected requirements and budget");
  await fs.writeFile(
    "reference/responsive-inquiry-workflows.json",
    JSON.stringify({ passed: true, checks }, null, 2),
  );
  console.log(checks.join("\n"));
} finally {
  await browser.close();
}
