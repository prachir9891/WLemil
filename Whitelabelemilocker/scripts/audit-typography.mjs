import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
for (const origin of [
  "https://whitelabelemilocker.com",
  "http://127.0.0.1:5188",
]) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  await page.goto(origin + "/business-case-studies", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForTimeout(1500);
  console.log(
    origin,
    await page.evaluate(() => ({
      fonts: [...document.fonts].map((f) => ({
        family: f.family,
        status: f.status,
      })),
      styles: ["body", ".cs-sub", ".cs-title"].map((sel) => {
        const e = document.querySelector(sel);
        if (!e) return { sel };
        const c = getComputedStyle(e);
        return {
          sel,
          font: c.font,
          family: c.fontFamily,
          lineHeight: c.lineHeight,
          width: e.getBoundingClientRect().width,
          height: e.getBoundingClientRect().height,
        };
      }),
    })),
  );
  await page.close();
}
await browser.close();
