// Small, slightly blurred copies of each hero picture for the hero backgrounds. Needs ffmpeg and cwebp.
// Usage: bun scripts/make-backdrops.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

export function makeBackdrops(images) {
  for (const [site, list] of Object.entries(images)) {
    if (!list.includes("hero.webp")) continue;
    const png = `${tmpdir()}/backdrop-${site}.png`;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `public/dash/${site}/hero.webp`, "-vf", "scale=960:-2,gblur=sigma=1.6", png]);
    execFileSync("cwebp", ["-quiet", "-q", "55", png, "-o", `public/dash/${site}/backdrop.webp`]);
    rmSync(png);
    if (!list.includes("backdrop.webp")) list.push("backdrop.webp");
    list.sort();
  }
  return images;
}

if (import.meta.main && existsSync("lib/dash/assets.json")) {
  const manifest = JSON.parse(readFileSync("lib/dash/assets.json", "utf8"));
  makeBackdrops(manifest.images);
  writeFileSync("lib/dash/assets.json", JSON.stringify(manifest, null, 1) + "\n");
}
