import { describe, expect, test } from "bun:test";
import { BUSINESSES } from "../lib/dash";
import { addRow, advance, seedRows, t } from "../lib/dash/types";
import { LANGS } from "../lib/i18n";
import { SITES } from "../lib/sites";

describe("business dashboards", () => {
  test("every business has a config with core and add-on modules", () => {
    for (const s of SITES) {
      const b = BUSINESSES[s.id];
      expect(b.modules.filter((m) => m.group === "core").length).toBeGreaterThanOrEqual(5);
      expect(b.modules.filter((m) => m.group === "addon").length).toBeGreaterThanOrEqual(4);
      for (const id of ["customers", "calendar", "documents"]) expect(b.modules.some((m) => m.id === id)).toBe(true);
    }
  });

  test("labels are complete in three languages, ids are unique and references resolve", () => {
    for (const s of SITES) {
      const b = BUSINESSES[s.id];
      const ids = b.modules.map((m) => m.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of [...b.footer, ...b.roles.flatMap((r) => (r.modules === "*" ? [] : r.modules))]) expect([...ids, "overview", "board"]).toContain(id);
      const rows = seedRows(b.modules, "2026-01-15");
      for (const m of b.modules) {
        const labels = [m.title, m.desc, ...m.fields.map((f) => f.label), ...m.statuses.map((x) => x.label), ...m.fields.flatMap((f) => f.options ?? [])];
        for (const label of labels) for (const lang of LANGS) expect(`${s.id}/${m.id}: ${label[lang] ?? ""}`).not.toEndWith(": ");
        for (const r of rows[m.id]) {
          expect(r.s).toBeLessThan(m.statuses.length);
          for (const f of m.fields) {
            const v = r.v[f.key];
            expect(v).toBeDefined();
            if (f.type === "ref") expect(rows[f.ref!].map((x) => x.v.name ?? x.v.no)).toContainEqual(v);
            if (f.type === "date") expect(v).toMatch(/^\d{4}-\d{2}-\d{2}$/);
            if (f.type === "money" || f.type === "number") expect(Number(v)).toBeGreaterThanOrEqual(0);
          }
        }
      }
    }
  });

  test("factory flow: approved quote opens one work order, receiving goods adds stock", () => {
    const { modules } = BUSINESSES.industrial;
    let rows = seedRows(modules, "2026-01-15");
    const quotes = modules.find((m) => m.id === "quotes")!;
    const approved = rows.quotes.find((r) => r.s === 2)!;
    const open = quotes.actions![0];
    const before = rows.workorders.length;
    rows = open.run(open.run(rows, approved), approved);
    expect(rows.workorders.length).toBe(before + 1);

    const purchasing = modules.find((m) => m.id === "purchasing")!;
    const po = rows.purchasing.find((r) => r.s === 2)!;
    const item = () => rows.stock.find((r) => (r.v.name as ReturnType<typeof t>).en === (po.v.item as ReturnType<typeof t>).en)!;
    const had = Number(item().v.qty);
    rows = advance(rows, purchasing, po.id);
    expect(Number(item().v.qty)).toBe(had + Number(po.v.qty));
    expect(advance(rows, purchasing, po.id)).toBe(rows);
  });

  test("adding a record keeps ids unique", () => {
    let rows = seedRows(BUSINESSES.clinic.modules, "2026-01-15");
    rows = addRow(addRow(rows, "pos", {}), "pos", {});
    expect(new Set(rows.pos.map((r) => r.id)).size).toBe(rows.pos.length);
  });
});
