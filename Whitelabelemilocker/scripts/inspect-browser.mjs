import { chromium } from "playwright";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});
await page.goto("https://whitelabelemilocker.com/", {
  waitUntil: "networkidle",
});
await page.screenshot({ path: "reference/home-desktop.png", fullPage: true });
await page.getByText("Get a Call", { exact: true }).click();
await page.waitForTimeout(400);
await fs.writeFile(
  "reference/call-modal.html",
  await page.locator("#exampleModal").evaluate((x) => x.outerHTML),
);
await page.screenshot({ path: "reference/call-modal.png" });
console.log(await page.title());
await browser.close();
