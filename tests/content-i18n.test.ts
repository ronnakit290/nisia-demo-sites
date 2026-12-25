import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITES_DIR = path.resolve(import.meta.dir, "../sites");

function isExactLObject(value: Record<string, unknown>): boolean {
  const keys = Object.keys(value).sort();
  return keys.length === 3 && keys[0] === "en" && keys[1] === "th" && keys[2] === "zh";
}

function collectLViolations(
  value: unknown,
  loc: string,
  seen: WeakSet<object>,
  stats: { count: number },
  errors: string[],
) {
  if (!value || typeof value !== "object") return;
  if (seen.has(value)) return;
  seen.add(value);

  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectLViolations(item, `${loc}[${idx}]`, seen, stats, errors));
    return;
  }

  const record = value as Record<string, unknown>;
  if (isExactLObject(record)) {
    stats.count += 1;
    for (const lang of ["th", "en", "zh"] as const) {
      const v = record[lang];
      if (typeof v !== "string" || v.trim().length === 0) {
        errors.push(`${loc}.${lang} is missing, non-string, or empty`);
      }
    }
    return;
  }

  for (const [k, v] of Object.entries(record)) {
    if (typeof v === "function") continue;
    collectLViolations(v, `${loc}.${k}`, seen, stats, errors);
  }
}

function discoverContentFiles(): string[] {
  if (!existsSync(SITES_DIR)) return [];
  return readdirSync(SITES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(SITES_DIR, entry.name, "content.ts"))
    .filter((filePath) => existsSync(filePath))
    .sort();
}

describe("sites/*/content.ts i18n completeness", () => {
  const files = discoverContentFiles();

  test("discovers florist and restaurant content modules", () => {
    const names = files.map((f) => path.basename(path.dirname(f)));
    expect(names).toContain("florist");
    expect(names).toContain("restaurant");
  });

  test("every exported L object in sites/*/content.ts has non-empty th, en, and zh", async () => {
    const allErrors: string[] = [];
    const seen = new WeakSet<object>();

    for (const file of files) {
      const rel = path.relative(path.resolve(import.meta.dir, ".."), file);
      const mod = (await import(pathToFileURL(file).href)) as Record<string, unknown>;
      const stats = { count: 0 };
      for (const [exportName, exportVal] of Object.entries(mod)) {
        if (typeof exportVal === "function") continue;
        collectLViolations(exportVal, `${rel} -> ${exportName}`, seen, stats, allErrors);
      }
      expect(stats.count).toBeGreaterThan(0);
    }

    expect(allErrors).toEqual([]);
  });
});
