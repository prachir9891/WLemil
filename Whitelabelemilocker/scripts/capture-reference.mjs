import fs from "node:fs/promises";
const origin = "https://whitelabelemilocker.com";
const queue = ["/"];
const seen = new Set();
const assets = new Set();
const report = [];
while (queue.length) {
  const route = queue.shift();
  if (seen.has(route)) continue;
  seen.add(route);
  try {
    const r = await fetch(origin + route);
    if (!r.ok) throw Error(r.status);
    const html = await r.text();
    if (!html.includes("main-content")) {
      report.push({ route, status: "No public page content" });
      continue;
    }
    const filename =
      route === "/" ? "home" : route.slice(1).replaceAll("/", "__");
    await fs.writeFile(`reference/pages/${filename}.html`, html);
    report.push({
      route,
      file: filename,
      title: html.match(/<title>(.*?)<\/title>/s)?.[1],
    });
    for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const value = m[1];
      if (value.startsWith("/assets/") || value.startsWith("/cms-media/")) {
        if (!/index-.*\.js$/.test(value)) assets.add(value);
      } else if (
        value.startsWith("/") &&
        !value.includes(".") &&
        !seen.has(value)
      )
        queue.push(value);
    }
    const decoded = html.replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
    for (const match of decoded.matchAll(/url\(['"]?(\/[^)'"\s]+)['"]?\)/g))
      assets.add(match[1]);
    for (const m of html.matchAll(/(?:srcSet|srcset)="([^"]+)"/g))
      for (const part of m[1].split(",")) assets.add(part.trim().split(" ")[0]);
    console.log("Page", route);
  } catch (e) {
    report.push({ route, error: e.message });
  }
}
for (const path of [...assets]) {
  try {
    const r = await fetch(origin + path);
    if (!r.ok) throw Error(r.status);
    if (r.headers.get("content-type")?.includes("text/html"))
      throw new Error("Reference returned an HTML fallback for this asset");
    let body = Buffer.from(await r.arrayBuffer());
    if (path.endsWith(".css") || path === "/assets/css2") {
      const css = body.toString();
      for (const m of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)) {
        const ref = m[1];
        if (!ref.startsWith("data:")) {
          const url = new URL(ref, origin + path);
          if (url.origin === origin) assets.add(url.pathname);
        }
      }
    }
    await fs.mkdir("public" + path.substring(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await fs.writeFile("public" + path, body);
  } catch (e) {
    console.log("Asset failed", path, e.message);
  }
}
// Second pass picks up CSS fonts and dependent media.
for (const path of assets) {
  try {
    await fs.access("public" + path);
  } catch {
    try {
      const r = await fetch(origin + path);
      if (r.ok && !r.headers.get("content-type")?.includes("text/html")) {
        await fs.mkdir("public" + path.substring(0, path.lastIndexOf("/")), {
          recursive: true,
        });
        await fs.writeFile("public" + path, Buffer.from(await r.arrayBuffer()));
      }
    } catch {}
  }
}
await fs.writeFile(
  "reference/manifest.json",
  JSON.stringify(
    {
      origin,
      capturedAt: new Date().toISOString(),
      pages: report,
      assets: [...assets],
    },
    null,
    2,
  ),
);
console.log("Captured", report.length, "pages,", assets.size, "assets");
