import { chromium } from "playwright";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const { pages: manifest } = JSON.parse(
  await fs.readFile("reference/manifest.json", "utf8"),
);
const routes = [
  ...new Set(
    manifest
      .filter((p) => p.file)
      .map((p) => p.route.replace(/\/$/, "") || "/"),
  ),
];
const results = [];
for (const route of routes) {
  try {
    await page.goto("http://127.0.0.1:5188" + route, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("main#main-content").waitFor();
    results.push({ route, title: await page.title(), ok: true });
  } catch (error) {
    results.push({ route, ok: false, error: error.message });
  }
  if (results.length % 10 === 0)
    console.log("Checked", results.length, "/", routes.length);
}
await fs.writeFile(
  "reference/route-test-report.json",
  JSON.stringify({ results, errors }, null, 2),
);
console.log(
  "Routes",
  results.length,
  "failed",
  results.filter((r) => !r.ok).length,
  "runtime errors",
  errors.length,
);
await browser.close();
