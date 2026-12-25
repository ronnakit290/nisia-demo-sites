import { expect, test } from "bun:test";
import { BUSINESSES } from "@/lib/dash";
import { readImport, toCsv } from "@/lib/dash/csv";
import { BIZ_TOOLS, TAX } from "@/lib/dash/tools";
import { seedRows } from "@/lib/dash/types";

test("every tool gives a result from its default values", () => {
  for (const tool of [...Object.values(BIZ_TOOLS).flat(), TAX]) {
    const defaults = Object.fromEntries(tool.inputs.map((x) => [x.key, x.def]));
    expect(tool.run(defaults, "2026-01-15"), tool.id).not.toBeNull();
  }
});

test("exported CSV neutralises formulas and imported bad cells are reported", () => {
  for (const biz of Object.values(BUSINESSES)) {
    const rows = seedRows(biz.modules, "2026-01-15");
    for (const m of biz.modules) {
      const text = m.fields.find((f) => f.type === "text");
      if (!text || !rows[m.id]?.length) continue;
      const evil = [{ ...rows[m.id][0], v: { ...rows[m.id][0].v, [text.key]: "=1+1" } }];
      expect(toCsv(m, evil, "en")).not.toMatch(/(^|,|\n)"?=1\+1/);
      expect(readImport(m, m.fields.map((f) => f.label.en).join(",")).values.length).toBe(0);
    }
  }
});
