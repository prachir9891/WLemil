import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
});
await page.goto("http://127.0.0.1:5188/");
await page
  .getByRole("button", { name: "Open contact form", exact: true })
  .click();
await page.waitForTimeout(300);
console.log(
  await page
    .locator("#contactForm input")
    .first()
    .evaluate((input) => {
      let element = input,
        parents = [];
      while (element && parents.length < 8) {
        const c = getComputedStyle(element);
        parents.push({
          tag: element.tagName,
          id: element.id,
          classes: element.className,
          display: c.display,
          visibility: c.visibility,
          height: c.height,
          rect: element.getBoundingClientRect().toJSON(),
        });
        element = element.parentElement;
      }
      return parents;
    }),
);
await page.screenshot({
  path: "reference/responsive-screenshots/contact-drawer.png",
});
await browser.close();
