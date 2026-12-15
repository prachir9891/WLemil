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
let routes = [
  ...new Set(
    manifest.pages
      .filter((p) => p.file)
      .map((p) => p.route.replace(/\/$/, "") || "/"),
  ),
];
let previous = [];
if (process.argv.includes("--retry")) {
  previous = JSON.parse(
    await fs.readFile("reference/comparison-report.json", "utf8"),
  );
  const failed = new Set(
    previous.filter((row) => row.error).map((row) => row.route),
  );
  routes = routes.filter((route) => failed.has(route));
}
await fs.mkdir("reference/comparisons", { recursive: true });
let next = 0;
const results = [];
async function lane() {
  const reference = await browser.newPage(),
    local = await browser.newPage();
  for (;;) {
    const index = next++;
    if (index >= routes.length) break;
    const route = routes[index];
    const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "__");
    try {
      const sizes = route.startsWith("/blog/")
        ? [{ width: 1440, height: 1000 }]
        : [
            { width: 1440, height: 1000 },
            { width: 390, height: 844 },
          ];
      for (const viewport of sizes) {
        const captures = await Promise.all(
          [
            ["reference", reference, "https://whitelabelemilocker.com"],
            ["local", local, "http://127.0.0.1:5188"],
          ].map(async ([label, page, origin]) => {
            await page.setViewportSize(viewport);
            await page.goto(origin + route, {
              waitUntil: "domcontentloaded",
              timeout: 45000,
            });
            await page
              .locator("#main-content")
              .waitFor({ state: "attached", timeout: 45000 });
            await page.evaluate(() =>
              Promise.race([
                document.fonts.ready,
                new Promise((r) => setTimeout(r, 2500)),
              ]),
            );
            await page.evaluate(() => {
              document
                .querySelectorAll("img")
                .forEach((img) => (img.loading = "eager"));
            });
            await page.waitForTimeout(250);
            const file = `reference/comparisons/${slug}-${viewport.width}-${label}.png`;
            await page.screenshot({
              path: file,
              animations: "disabled",
              timeout: 60000,
            });
            return {
              label,
              file,
              ...(await page.evaluate(() => ({
                title: document.title,
                width: document.documentElement.scrollWidth,
                heading: document.querySelector("main h1,main h2")?.textContent,
                images: [...document.querySelectorAll("img")]
                  .filter(
                    (x) =>
                      x.getBoundingClientRect().top < innerHeight &&
                      (!x.complete || x.naturalWidth === 0),
                  )
                  .map((x) => x.getAttribute("src")),
              }))),
            };
          }),
        );
        results.push({ route, viewport, captures });
      }
      console.log("Compared", index + 1, "/", routes.length, route);
    } catch (error) {
      results.push({ route, error: error.message });
      console.log("Failed", route, error.message.slice(0, 100));
    }
  }
  await reference.close();
  await local.close();
}
await Promise.all([lane(), lane()]);
await fs.writeFile(
  "reference/comparison-report.json",
  JSON.stringify(
    [...previous.filter((row) => !routes.includes(row.route)), ...results],
    null,
    2,
  ),
);
console.log(
  "Screenshot comparison complete:",
  results.length,
  "viewport comparisons",
);
await browser.close();
