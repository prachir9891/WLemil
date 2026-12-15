import fs from "node:fs/promises";
import { htmlToDOM } from "html-react-parser";
const walk = (nodes, predicate) =>
  nodes.flatMap((node) => [
    ...(predicate(node) ? [node] : []),
    ...walk(node.children || [], predicate),
  ]);
const text = (node) =>
  node?.type === "text" ? node.data : (node?.children || []).map(text).join("");
const hasClass = (node, cls) => node.attribs?.class?.split(/\s+/).includes(cls);
const first = (node, cls) =>
  walk(node.children || [], (n) => hasClass(n, cls))[0];
for (const [source, name, cls] of [
  ["blog", "articles", "blogz-card"],
  ["business-case-studies", "caseStudies", "cs-card"],
]) {
  const nodes = htmlToDOM(
    await fs.readFile(`reference/pages/${source}.html`, "utf8"),
  );
  const items = walk(nodes, (n) => hasClass(n, cls)).map((node, index) => {
    const img = walk([node], (n) => n.name === "img")[0];
    if (name === "articles") {
      const href = first(node, "blogz-btn").attribs.href;
      return {
        id: href.split("/").at(-1),
        href,
        title: text(first(node, "blogz-h")),
        description: text(first(node, "blogz-d")),
        category: text(first(node, "blogz-tag")),
        date: text(first(node, "blogz-date")),
        image: img.attribs.src,
      };
    }
    return {
      id: node.attribs.id || `case-${index + 1}`,
      title: text(first(node, "cs-name")),
      description: text(first(node, "cs-desc")),
      image: img?.attribs.src,
    };
  });
  await fs.writeFile(
    `src/data/${name}.json`,
    JSON.stringify(items, null, 2) + "\n",
  );
  console.log(name, items.length);
}
