import { captureViewport } from "./browser-capture.mjs";
import { chromium } from "playwright";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const manifest = JSON.parse(
  await fs.readFile("reference/manifest.json", "utf8"),
);
const routes = [
  ...new Set(
    manifest.pages
      .filter((p) => p.file)
      .map((p) => p.route.replace(/\/$/, "") || "/"),
  ),
];
let next = 0;
const results = [];
async function lane() {
  const page = await browser.newPage();
  for (;;) {
    const index = next++;
    if (index >= routes.length) break;
    const route = routes[index],
      slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "__");
    for (const viewport of route.startsWith("/blog/")
      ? [{ width: 1440, height: 1000 }]
      : [
          { width: 1440, height: 1000 },
          { width: 390, height: 844 },
        ]) {
      await page.setViewportSize(viewport);
      await page.goto("http://127.0.0.1:5188" + route, {
        waitUntil: "domcontentloaded",
      });
      await page.locator("#main-content").waitFor({ state: "attached" });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() =>
        document.querySelectorAll("img").forEach((img) => {
          if (img.getBoundingClientRect().top < innerHeight)
            img.loading = "eager";
        }),
      );
      await page.waitForTimeout(350);
      await captureViewport(
        page,
        `reference/comparisons/${slug}-${viewport.width}-local.png`,
      );
      results.push({ route, viewport, title: await page.title() });
    }
    if ((index + 1) % 10 === 0)
      console.log("Final captures", index + 1, "/", routes.length);
  }
  await page.close();
}
await lane();
await fs.writeFile(
  "reference/final-local-capture-report.json",
  JSON.stringify(results, null, 2),
);
await browser.close();
console.log("Final local captures complete", results.length);
