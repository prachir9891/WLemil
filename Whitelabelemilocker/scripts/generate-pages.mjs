import fs from "node:fs/promises";
import { htmlToDOM, attributesToProps } from "html-react-parser";
const overwrite = process.argv.includes("--overwrite");
async function writeGeneratedFile(path, content) {
  if (!overwrite) {
    try {
      await fs.access(path);
      return;
    } catch {}
  }
  await fs.writeFile(path, content);
}
const voidTags = new Set(
  "area base br col embed hr img input link meta param source track wbr".split(
    " ",
  ),
);
function jsx(node) {
  if (node.type === "text")
    return node.data ? `{${JSON.stringify(node.data)}}` : "";
  if (node.type !== "tag") return "";
  const attrs = attributesToProps(node.attribs || {});
  delete attrs["data-discover"];
  delete attrs.onclick;
  delete attrs.onload;
  if (attrs.href === "#privacy") attrs.href = "/privacy-policy";
  if (attrs.href === "#terms") attrs.href = "/terms-and-conditions";
  if (attrs.selected !== undefined) delete attrs.selected;
  if (
    attrs.value !== undefined &&
    ["input", "textarea", "select"].includes(node.name)
  ) {
    attrs.defaultValue = attrs.value;
    delete attrs.value;
  }
  if (attrs.href?.startsWith("https://whitelabelemilocker.com"))
    attrs.href =
      attrs.href.replace("https://whitelabelemilocker.com", "") || "/";
  const escape = (value) =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;");
  const props = Object.entries(attrs)
    .map(([key, value]) =>
      typeof value === "string"
        ? ` ${key}="${escape(value)}"`
        : value === true
          ? ` ${key}`
          : ` ${key}={${JSON.stringify(value)}}`,
    )
    .join("");
  return voidTags.has(node.name)
    ? `<${node.name}${props}/>`
    : `<${node.name}${props}>${(node.children || []).map(jsx).join("")}</${node.name}>`;
}
function find(nodes, predicate) {
  for (const n of nodes) {
    if (predicate(n)) return n;
    const r = find(n.children || [], predicate);
    if (r) return r;
  }
}
const files = await fs.readdir("reference/pages");
const records = [];
for (const file of files) {
  const html = await fs.readFile("reference/pages/" + file, "utf8");
  const nodes = htmlToDOM(html);
  const main = find(
    nodes,
    (n) => n.name === "main" && n.attribs.id === "main-content",
  );
  if (!main) continue;
  const key = file.replace(/\.html$/, "");
  const route = key === "home" ? "/" : "/" + key.replaceAll("__", "/");
  if (route !== "/" && route.endsWith("/")) continue;
  const name =
    key === "home"
      ? "Home"
      : key
          .split(/[-_]+/)
          .map((x) => x[0]?.toUpperCase() + x.slice(1))
          .join("");
  const title =
    html.match(/<title>(.*?)<\/title>/s)?.[1] || "White Label EMI Locker";
  await writeGeneratedFile(
    `src/components/${name}.jsx`,
    `// Recreated from the publicly accessible reference page: ${route}\nexport default function ${name}(){return (${jsx(main)});}\n`,
  );
  records.push({ route, name, title });
  if (key === "home") {
    const app = find(nodes, (n) => n.attribs?.class === "app-root");
    const before = [];
    const after = [];
    let passed = false;
    for (const child of app.children) {
      if (child === main) {
        passed = true;
        continue;
      }
      (passed ? after : before).push(child);
    }
    await writeGeneratedFile(
      "src/components/SiteHeader.jsx",
      `export default function SiteHeader(){return <>${before.map(jsx).join("")}</>;}\n`,
    );
    await writeGeneratedFile(
      "src/components/SiteFooter.jsx",
      `export default function SiteFooter(){return <>${after.map(jsx).join("")}</>;}\n`,
    );
  }
}
await writeGeneratedFile(
  "src/data/routes.js",
  `import {lazy} from 'react';\nexport const pages=[\n${records.map((r) => `{path:${JSON.stringify(r.route)},title:${JSON.stringify(r.title)},Component:lazy(()=>import('../components/${r.name}.jsx'))}`).join(",\n")}\n];\n`,
);
console.log(
  "Registered",
  records.length,
  "separate JSX pages; existing files are preserved unless --overwrite is supplied.",
);

const modal = htmlToDOM(await fs.readFile("reference/call-modal.html", "utf8"));
const dialog = find(modal, (node) => node.attribs?.id === "exampleModal");
Object.assign(dialog.attribs, {
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Get a Call",
});
await writeGeneratedFile(
  "src/components/CallModal.jsx",
  `import {useEffect,useRef} from 'react';\nexport default function CallModal({onClose}){const panel=useRef(null);useEffect(()=>{const previous=document.activeElement;panel.current?.querySelector('input')?.focus();return()=>previous?.focus();},[]);return <div ref={panel} onClick={event=>{if(event.target.closest('.lead-modal-close')||event.target.id==='exampleModal')onClose();}}>${modal.map(jsx).join("")}<div className="modal-backdrop fade show" style={{zIndex:1050}} onClick={onClose}/></div>;}\n`,
);
