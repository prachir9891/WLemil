import fs from "node:fs/promises";
const files = (await fs.readdir("public/assets")).filter(
  (x) => x.endsWith(".css") || x === "css2",
);
for (const file of files) {
  let css = await fs.readFile("public/assets/" + file, "utf8");
  for (const match of [
    ...css.matchAll(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g),
  ]) {
    const url = match[0];
    const name = url.split("/").at(-1);
    try {
      const response = await fetch(url);
      if (response.ok) {
        await fs.mkdir("public/assets/fonts", { recursive: true });
        await fs.writeFile(
          "public/assets/fonts/" + name,
          Buffer.from(await response.arrayBuffer()),
        );
        css = css.replaceAll(url, "/assets/fonts/" + name);
      }
    } catch {}
  }
  await fs.writeFile("public/assets/" + file, css);
}
const modal = await fs.readFile("reference/call-modal.html", "utf8");
for (const match of modal.matchAll(/src="(\/assets\/[^" ]+)"/g)) {
  const path = match[1];
  const response = await fetch("https://whitelabelemilocker.com" + path);
  if (response.ok)
    await fs.writeFile(
      "public" + path,
      Buffer.from(await response.arrayBuffer()),
    );
}
console.log("Fonts and modal assets localized");

await fs.copyFile("public/assets/css2", "public/assets/fonts.css");
