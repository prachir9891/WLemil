import fs from "node:fs/promises";
const paths = new Set();
for (const file of await fs.readdir("reference/pages")) {
  const html = (await fs.readFile("reference/pages/" + file, "utf8"))
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"');
  for (const match of html.matchAll(/url\(['"]?(\/[^)'"\s]+)['"]?\)/g))
    paths.add(match[1]);
}
for (const path of paths) {
  try {
    await fs.access("public" + path);
    continue;
  } catch {}
  const response = await fetch("https://whitelabelemilocker.com" + path);
  if (
    response.ok &&
    !response.headers.get("content-type")?.includes("text/html")
  ) {
    await fs.mkdir("public" + path.slice(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await fs.writeFile(
      "public" + path,
      Buffer.from(await response.arrayBuffer()),
    );
    console.log("Captured inline background", path);
  } else console.log("Unavailable inline asset", path);
}
