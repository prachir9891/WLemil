import { chromium } from "playwright";
import fs from "node:fs/promises";
const origin = process.env.AUDIT_ORIGIN || "http://127.0.0.1:5188";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({ reducedMotion: "reduce" });
// External embeds are independent services and do not need to load for layout checks.
await page.route("**/*", (route) =>
  route.request().url().startsWith(origin) ||
  route.request().url().startsWith("data:")
    ? route.continue()
    : route.abort(),
);
const manifest = JSON.parse(
  await fs.readFile("reference/manifest.json", "utf8"),
);
const paths = [
  ...new Set(
    manifest.pages
      .filter((p) => p.file)
      .map((p) => p.route.replace(/\/$/, "") || "/"),
  ),
];
if (process.env.AUDIT_PATHS) {
  const selected = new Set(process.env.AUDIT_PATHS.split(","));
  paths.splice(0, paths.length, ...paths.filter((path) => selected.has(path)));
}
if (process.env.AUDIT_LIMIT) paths.splice(Number(process.env.AUDIT_LIMIT));
const widths = process.env.AUDIT_WIDTHS?.split(",").map(Number) || [
  320, 390, 640, 768, 1024, 1440,
];
const results = [],
  errors = [];
page.on("pageerror", (error) => errors.push(error.message));
for (const path of paths) {
  try {
    await page.goto(origin + path, { waitUntil: "domcontentloaded" });
    await page.locator("#main-content").waitFor({ state: "attached" });
    await page.evaluate(() => document.fonts.ready);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const state = await page.evaluate(() => {
        const visible = (el) => {
          const s = getComputedStyle(el),
            r = el.getBoundingClientRect();
          return (
            s.display !== "none" &&
            s.visibility !== "hidden" &&
            r.width > 0 &&
            r.height > 0
          );
        };
        const content = document.querySelector("#main-content");
        const overflowing = [...content.querySelectorAll("*")]
          .filter((el) => {
            if (
              !visible(el) ||
              el.closest(
                ".launch-orbs,.wcu-orbs,.clients-track,.cta-bg,.blogz-media,.mel-orbs,.noise,.ring,.blob",
              )
            )
              return false;
            const r = el.getBoundingClientRect();
            return (
              (r.right > innerWidth + 2 || r.left < -2) &&
              !["absolute", "fixed"].includes(getComputedStyle(el).position)
            );
          })
          .slice(0, 8)
          .map((el) => ({
            tag: el.tagName,
            class: el.className,
            width: Math.round(el.getBoundingClientRect().width),
            text: el.textContent.trim().slice(0, 55),
          }));
        const headings = [...content.querySelectorAll("h1,h2,h3")]
          .filter(visible)
          .filter((el) => el.scrollWidth > el.clientWidth + 2)
          .slice(0, 3)
          .map((el) => ({
            text: el.textContent.slice(0, 70),
            width: el.clientWidth,
            scrollWidth: el.scrollWidth,
          }));
        const navVisible = [...document.querySelectorAll(".menu-links")].filter(
          visible,
        ).length;
        const mobileToggle = [
          ...document.querySelectorAll("[aria-controls=moreoption]"),
        ].some(visible);
        return {
          pageWidth: document.documentElement.scrollWidth,
          overflowing,
          headings,
          navVisible,
          mobileToggle,
        };
      });
      results.push({ path, width, ...state });
    }
  } catch (error) {
    errors.push(path + ": " + error.message);
  }
  if (results.length % (widths.length * 10) === 0)
    console.log("Audited", results.length / widths.length, "/", paths.length);
}
const issues = results.filter(
  (r) =>
    r.overflowing.length ||
    r.headings.length ||
    r.pageWidth > r.width + 2 ||
    (!r.navVisible && !r.mobileToggle),
);
await fs.writeFile(
  process.env.AUDIT_REPORT || "reference/responsive-report.json",
  JSON.stringify(
    {
      widths,
      pageCount: paths.length,
      checks: results.length,
      errors,
      issues,
      results,
    },
    null,
    2,
  ),
);
console.log(
  "Checks",
  results.length,
  "issues",
  issues.length,
  "runtime errors",
  errors.length,
);
console.log(
  JSON.stringify(
    issues.filter((r) => !r.path.startsWith("/blog/")).slice(0, 15),
    null,
    2,
  ),
);
await browser.close();
