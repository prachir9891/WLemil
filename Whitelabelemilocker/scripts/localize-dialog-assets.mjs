import fs from "node:fs/promises";
const file = "public/assets/style.css";
let css = await fs.readFile(file, "utf8");
const sources = [];
for (const match of [
  ...css.matchAll(/url\((['"]?)(\/\/appinventiv\.com\/[^)'"\s]+)\1\)/g),
]) {
  const url = "https:" + match[2];
  const name = new URL(url).pathname.split("/").at(-1);
  const local = "/assets/vendor/" + name;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (
      response.ok &&
      response.headers.get("content-type")?.startsWith("image/")
    ) {
      await fs.mkdir("public/assets/vendor", { recursive: true });
      await fs.writeFile(
        "public" + local,
        Buffer.from(await response.arrayBuffer()),
      );
      css = css.replaceAll(match[2], local);
      sources.push({ url, local });
    } else css = css.replaceAll(match[2], url);
  } catch {
    css = css.replaceAll(match[2], url);
  }
}
await fs.writeFile(file, css);
await fs.writeFile(
  "reference/dialog-asset-sources.json",
  JSON.stringify(sources, null, 2),
);
console.log("Localized", sources.length, "dialog images");
