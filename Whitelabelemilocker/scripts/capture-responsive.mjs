import { chromium } from "playwright";
import fs from "node:fs/promises";
const origin = process.env.CAPTURE_ORIGIN || "http://127.0.0.1:5188";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({ reducedMotion: "reduce" });
await page.route("**/*", (route) =>
  route.request().url().startsWith(origin) ? route.continue() : route.abort(),
);
await fs.mkdir("reference/responsive-screenshots", { recursive: true });
for (const [path, width, height, name] of [
  ["/blog", 390, 844, "blog-mobile"],
  ["/business-case-studies", 768, 1024, "case-studies-tablet"],
  ["/blog/finance-locker-app-for-nbfcs", 768, 1024, "article-tablet"],
  ["/contact-us", 320, 844, "contact-small-phone"],
  ["/acceptable-use-policy", 320, 844, "policy-small-phone"],
]) {
  await page.setViewportSize({ width, height });
  await page.goto(origin + path, { waitUntil: "domcontentloaded" });
  await page.locator("#main-content").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: `reference/responsive-screenshots/${name}.png`,
    timeout: 60000,
  });
  console.log("Captured", name);
}
await page.goto(origin + "/");
await page.evaluate(() =>
  document.querySelector('a[href="#leadModal"]').click(),
);
await page.locator("#exampleModal").waitFor();
await page.screenshot({
  path: "reference/responsive-screenshots/callback-small-phone.png",
  timeout: 60000,
});
console.log("Captured callback");
await browser.close();
