// Copies generated images and logos into public/ and records which ones exist.
// Usage: bun scripts/sync-assets.mjs <design-folder>   (folder holding generated/ and logos/)
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const source = process.argv[2];
if (!source) throw new Error("usage: bun scripts/sync-assets.mjs <design-folder>");
const BIZ = ["industrial", "clinic", "services", "hotel", "property", "florist", "restaurant"];
const IMAGE = /\.(webp|png|svg|jpe?g)$/i;
const files = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => IMAGE.test(f) && statSync(path.join(dir, f)).isFile()).sort() : []);

function copy(from, to) {
  const list = files(from);
  if (list.length) mkdirSync(to, { recursive: true });
  for (const f of list) copyFileSync(path.join(from, f), path.join(to, f));
  return list;
}

const images = Object.fromEntries(BIZ.map((b) => [b, copy(path.join(source, "generated", b), path.join("public", "dash", b))]));
const logos = copy(path.join(source, "logos"), path.join("public", "logos"));
writeFileSync("lib/dash/assets.json", JSON.stringify({ images, logos }, null, 1) + "\n");
console.log(Object.entries(images).map(([b, f]) => `${b}: ${f.length}`).join(", "), `| logos: ${logos.length}`);
