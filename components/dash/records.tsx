"use client";
/** Records of a menu: one layout per kind of work, plus the shared dialogs to view, add, edit and list records. */
import * as stylex from "@stylexjs/stylex";
import { ArrowRight, CalendarDays, Image as ImageIcon, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { ask } from "@/components/Confirm";
import { closeDialog, Dialog, FormDialog, openDialog, useDialogKey } from "@/components/Dialog";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { toast } from "@/components/Toast";
import { image, pictures } from "@/lib/dash/assets";
import { addRow, advance, editRow, num, removeRow, same, text, type Module, type Row, type Rows, type Value } from "@/lib/dash/types";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { l, money, type Lang } from "@/lib/i18n";
import type { SiteId } from "@/lib/sites";
import { Pill } from "./kit";
import { Tip } from "./widgets";

const R = {
  add: l("เพิ่มรายการ", "Add record", "新增记录"), edit: l("แก้ไข", "Edit", "编辑"), del: l("ลบ", "Delete", "删除"),
  delTitle: l("ยืนยันการลบ", "Confirm delete", "确认删除"), delNote: l("รายการนี้จะถูกลบออกจากข้อมูลตัวอย่าง กดรีเซ็ตเดโมเพื่อเริ่มใหม่ได้", "This removes the sample record. Reset demo restores the sample data.", "将删除该示例记录，可通过重置演示恢复。"),
  saved: l("บันทึกแล้ว (ข้อมูลตัวอย่างในเบราว์เซอร์นี้)", "Saved (sample data in this browser)", "已保存（仅本浏览器的示例数据）"),
  deleted: l("ลบแล้ว", "Deleted", "已删除"), moved: l("เปลี่ยนสถานะแล้ว", "Status changed", "状态已更新"), ran: l("ดำเนินการแล้ว", "Done", "已完成"),
  total: l("รวม", "Total", "合计"), search: l("ค้นหา", "Search", "搜索"), status: l("สถานะ", "Status", "状态"), all: l("ทุกสถานะ", "All statuses", "全部状态"),
  next: l("เปลี่ยนเป็น", "Move to", "改为"), empty: l("ไม่พบรายการ", "No records", "没有记录"), count: l("รายการ", "records", "条记录"),
  open: l("ดูรายละเอียด", "View details", "查看详情"), goMenu: l("ไปที่เมนู", "Open menu", "前往模块"), detail: l("รายละเอียด", "Details", "详情"),
};

export function show(value: Value | undefined, type: string, lang: Lang) {
  const raw = text(value, lang);
  if (type === "money") return money(num(value), lang);
  if (type === "date") return formatDateTime(raw, DEFAULT_FORMAT.date[lang]) || raw;
  return raw;
}

export const dated = (modules: Module[], rows: Rows, lang: Lang) => modules.flatMap((m) => {
  const key = m.fields.find((x) => x.type === "date")?.key;
  return key ? (rows[m.id] ?? []).map((r) => ({ id: r.id, date: text(r.v[key], lang), name: show(r.v[m.fields[0].key], m.fields[0].type, lang), module: m, status: m.statuses[r.s] })) : [];
});

/* ---------- which record or form a dialog shows ---------- */

type Target = {
  seq: number;
  record?: { module: string; id: string };
  form?: { module: string; id?: string; prefill?: Record<string, string> };
  list?: { title: string; module: string; ids: string[] };
};
const EVENT = "demo:target";
let target: Target = { seq: 0 };
const nothing: Target = { seq: 0 };
const subscribe = (cb: () => void) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); };
function aim(next: Omit<Target, "seq">, key: string) {
  target = { ...target, ...next, seq: target.seq + 1 };
  window.dispatchEvent(new Event(EVENT));
  openDialog(key);
}
export const openRecord = (module: string, id: string) => aim({ record: { module, id } }, "record");
export const openForm = (module: string, extra: { id?: string; prefill?: Record<string, string> } = {}) =>
  aim({ form: { module, ...extra } }, `${extra.id ? "edit" : "add"}-${module}`);
export const openList = (title: string, module: string, ids: string[]) => aim({ list: { title, module, ids } }, "list");

/* ---------- actions shared by every layout ---------- */

type SetRows = (fn: (r: Rows) => Rows) => void;
type Ctx = { lang: Lang; rows: Rows; setRows: SetRows };
const nameOf = (m: Module, r: Row, lang: Lang) => show(r.v[m.fields[0].key], m.fields[0].type, lang);

function askNext({ lang, setRows }: Ctx, m: Module, r: Row, back?: string) {
  const to = m.statuses[r.s + 1];
  ask({
    title: `${R.next[lang]} ${to.label[lang]}`, back, done: R.moved[lang], run: () => setRows((x) => advance(x, m, r.id)),
    body: <><strong>{nameOf(m, r, lang)}</strong><span {...stylex.props(s.flow)}><Pill tone={m.statuses[r.s].tone}>{m.statuses[r.s].label[lang]}</Pill><ArrowRight size={16} aria-hidden /><Pill tone={to.tone}>{to.label[lang]}</Pill></span></>,
  });
}
function askAction({ lang, setRows }: Ctx, m: Module, r: Row, a: NonNullable<Module["actions"]>[number], back?: string) {
  ask({ title: a.label[lang], back, done: R.ran[lang], run: () => setRows((x) => a.run(x, r)), body: <strong>{nameOf(m, r, lang)}</strong> });
}
function askDelete({ lang, setRows }: Ctx, m: Module, r: Row) {
  ask({
    title: R.delTitle[lang], ok: R.del[lang], danger: true, done: R.deleted[lang], run: () => setRows((x) => removeRow(x, m.id, r.id)),
    body: <><strong>{nameOf(m, r, lang)}</strong><span {...stylex.props(s.muted)}>{R.delNote[lang]}</span></>,
  });
}

/** Next status, extra actions, edit and delete of one record. */
function RowTools({ ctx, m, r, back, wide }: { ctx: Ctx; m: Module; r: Row; back?: string; wide?: boolean }) {
  const { lang } = ctx;
  const to = m.auto ? undefined : m.statuses[r.s + 1];
  const name = nameOf(m, r, lang);
  return (
    <div {...stylex.props(s.tools, wide && s.toolsWide)}>
      {to && <button type="button" data-next onClick={() => askNext(ctx, m, r, back)} {...stylex.props(s.btn)}>{wide && `${R.next[lang]} `}{to.label[lang]}<ArrowRight size={14} aria-hidden /></button>}
      {m.actions?.filter((a) => a.when?.(r) ?? true).map((a) => <button key={a.id} type="button" data-action={a.id} onClick={() => askAction(ctx, m, r, a, back)} {...stylex.props(s.btn)}>{a.label[lang]}</button>)}
      {wide ? (
        <>
          <button type="button" data-edit onClick={() => openForm(m.id, { id: r.id })} {...stylex.props(s.btn)}><Pencil size={15} aria-hidden />{R.edit[lang]}</button>
          <button type="button" data-delete onClick={() => askDelete(ctx, m, r)} {...stylex.props(s.btn)}><Trash2 size={15} aria-hidden />{R.del[lang]}</button>
        </>
      ) : (
        <>
          <Tip label={`${R.edit[lang]} ${name}`} onClick={() => openForm(m.id, { id: r.id })} data-edit><Pencil size={16} aria-hidden /></Tip>
          <Tip label={`${R.del[lang]} ${name}`} onClick={() => askDelete(ctx, m, r)} data-delete><Trash2 size={16} aria-hidden /></Tip>
        </>
      )}
    </div>
  );
}

/* ---------- dialogs ---------- */

/** Record, list and add/edit dialogs. Mounted once, so they open from any screen. */
export function RecordDialogs({ lang, modules, rows, setRows, go }: Ctx & { modules: Module[]; go: (screen: string) => void }) {
  const t = useSyncExternalStore(subscribe, () => target, () => nothing);
  const key = useDialogKey() ?? "";
  const [, kind, id] = /^(add|edit)-(.+)$/.exec(key) ?? [];
  // A link such as ?dialog=add-orders opens the form without a click.
  const form = t.form ?? (kind === "add" ? { module: id } : undefined);
  const ctx = { lang, rows, setRows };
  const found = (module?: string) => modules.find((m) => m.id === module);
  const recordModule = found(t.record?.module);
  const row = recordModule && rows[recordModule.id]?.find((r) => r.id === t.record!.id);
  const listModule = found(t.list?.module);
  const formModule = found(form?.module);
  return (
    <>
      <Dialog dialogKey="record" lang={lang} title={recordModule && row ? nameOf(recordModule, row, lang) : R.detail[lang]}>
        {recordModule && row && (
          <>
            <div {...stylex.props(s.flow)}><Pill tone={recordModule.statuses[row.s].tone}>{recordModule.statuses[row.s].label[lang]}</Pill><span {...stylex.props(s.muted)}>{recordModule.title[lang]}</span></div>
            <dl {...stylex.props(s.facts)}>
              {recordModule.fields.map((x) => <div key={x.key} {...stylex.props(s.fact)}><dt {...stylex.props(s.muted)}>{x.label[lang]}</dt><dd {...stylex.props(s.dd)}>{show(row.v[x.key], x.type, lang)}</dd></div>)}
              {recordModule.computed?.map((c) => <div key={c.label.en} {...stylex.props(s.fact)}><dt {...stylex.props(s.muted)}>{c.label[lang]}</dt><dd {...stylex.props(s.dd)}>{c.money ? money(c.value(row, rows), lang) : c.value(row, rows)}</dd></div>)}
            </dl>
            <RowTools ctx={ctx} m={recordModule} r={row} back="record" wide />
            <button type="button" data-goto onClick={() => { closeDialog(); go(recordModule.id); }} {...stylex.props(s.btn)}>{R.goMenu[lang]} {recordModule.title[lang]}<ArrowRight size={14} aria-hidden /></button>
          </>
        )}
      </Dialog>
      <Dialog dialogKey="list" lang={lang} title={t.list?.title ?? ""}>
        {listModule && (
          <>
            <ul {...stylex.props(s.list)}>
              {(rows[listModule.id] ?? []).filter((r) => t.list!.ids.includes(r.id)).map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => openRecord(listModule.id, r.id)} {...stylex.props(s.lineBtn)}>
                    <span {...stylex.props(s.stack)}><strong>{nameOf(listModule, r, lang)}</strong><span {...stylex.props(s.muted)}>{listModule.fields.slice(1, 3).map((x) => show(r.v[x.key], x.type, lang)).join(" · ")}</span></span>
                    <Pill tone={listModule.statuses[r.s].tone}>{listModule.statuses[r.s].label[lang]}</Pill>
                  </button>
                </li>
              ))}
            </ul>
            {!t.list!.ids.length && <p {...stylex.props(s.muted)}>{R.empty[lang]}</p>}
            <button type="button" data-goto onClick={() => { closeDialog(); go(listModule.id); }} {...stylex.props(s.btn)}>{R.goMenu[lang]} {listModule.title[lang]}<ArrowRight size={14} aria-hidden /></button>
          </>
        )}
      </Dialog>
      {form && formModule && <RecordForm key={`${t.seq}-${form.module}`} lang={lang} rows={rows} setRows={setRows} m={formModule} modules={modules} id={form.id} prefill={form.prefill} />}
    </>
  );
}

function RecordForm({ lang, rows, setRows, m, modules, id, prefill }: Ctx & { m: Module; modules: Module[]; id?: string; prefill?: Record<string, string> }) {
  /** Form text of a stored value. Choices are keyed by their English text. */
  const draftOf = (r: Row, x: Module["fields"][number]) => text(r.v[x.key], x.type === "select" || x.type === "ref" ? "en" : lang);
  const [editing] = useState(() => (id ? rows[m.id]?.find((r) => r.id === id) : undefined));
  const [draft, setDraft] = useState<Record<string, string>>(() => (editing ? Object.fromEntries(m.fields.map((x) => [x.key, draftOf(editing, x)])) : prefill ?? {}));
  const choices = (x: Module["fields"][number]): Value[] =>
    x.type === "select" ? x.options ?? [] : (rows[x.ref!] ?? []).map((r: Row) => r.v.name ?? r.v.no);
  const set = (k: string) => (v: string) => setDraft((d) => ({ ...d, [k]: v }));
  const bad = m.fields.some((x) => !draft[x.key]?.trim() || ((x.type === "number" || x.type === "money") && !(Number(draft[x.key]) >= 0)));
  const save = () => {
    const v = Object.fromEntries(m.fields.map((x) => [x.key,
      // An untouched value keeps all three languages of the sample data.
      editing && draft[x.key] === draftOf(editing, x) ? editing.v[x.key]
        : x.type === "select" || x.type === "ref" ? choices(x).find((c) => text(c, "en") === draft[x.key]) ?? draft[x.key] : draft[x.key].trim()]));
    if (editing) setRows((r) => editRow(r, modules, m.id, editing.id, v));
    else setRows((r) => addRow(r, m.id, v, m.auto?.(v) ?? 0));
    toast(R.saved[lang]);
  };
  return (
    <FormDialog dialogKey={`${id ? "edit" : "add"}-${m.id}`} lang={lang} title={`${id ? R.edit[lang] : R.add[lang]}: ${m.title[lang]}`} missing={bad} done={R.saved[lang]} onConfirm={save}
      summary={m.fields.map((x) => {
        const v = draft[x.key] ?? "";
        const picked = x.type === "select" || x.type === "ref" ? choices(x).find((c) => text(c, "en") === v) ?? v : v;
        return [x.label[lang], v ? show(picked, x.type, lang) : ""];
      })}>
      {m.fields.map((x) => x.type === "date" ? (
        <DateTimeField key={x.key} lang={lang} type="date" label={x.label[lang]} value={draft[x.key] ?? ""} onChange={set(x.key)} required />
      ) : x.type === "select" || x.type === "ref" ? (
        <Autocomplete key={x.key} lang={lang} label={x.label[lang]} value={draft[x.key] ?? ""} onChange={set(x.key)} required
          options={choices(x).filter((c, i, a) => a.findIndex((d) => same(c, d)) === i).map((c) => ({ value: text(c, "en"), label: text(c, lang) }))} />
      ) : (
        <TextField key={x.key} label={x.label[lang]} value={draft[x.key] ?? ""} onChange={set(x.key)} required inputMode={x.type === "text" ? "text" : "numeric"} />
      ))}
    </FormDialog>
  );
}

/* ---------- menu screens ---------- */

type Layout = "board" | "table" | "agenda" | "meter" | "gallery" | "people" | "feed" | "tiles" | "checks";
const LAYOUTS: Record<Layout, string> = {
  board: "quotes workorders purchasing salesorders orders deals leads kitchen projects claims queue housekeeping loans",
  table: "costs documents hr ledger pos df payables files portal glossary timesheet contracts profit folio direct commission matching referral payments reports shop",
  agenda: "calendar maintenance field planning appointments bookings arrivals dining viewings delivery monthly reservations",
  meter: "stock courses",
  gallery: "photos listings catalog menu recipes",
  people: "customers linguists riders partners staff crm loyalty",
  feed: "line",
  tiles: "rooms channels pricing keycards branches syndicate website qr",
  checks: "qc warranty records consent review nightaudit esign proof labels",
};
export function layoutOf(m: Module): Layout {
  const found = (Object.keys(LAYOUTS) as Layout[]).find((k) => LAYOUTS[k].split(" ").includes(m.id)) ?? "table";
  if (found === "board" && (m.auto || m.statuses.length < 2)) return "table";
  if (found === "agenda" && !m.fields.some((x) => x.type === "date")) return "table";
  if (found === "meter" && !m.fields.some((x) => x.type === "number")) return "table";
  return found;
}

type ViewProps = { ctx: Ctx; m: Module; list: Row[]; site: SiteId };

/** Name that opens the record. */
function Title({ ctx, m, r }: { ctx: Ctx; m: Module; r: Row }) {
  return <button type="button" data-open title={R.open[ctx.lang]} onClick={() => openRecord(m.id, r.id)} {...stylex.props(s.title)}>{nameOf(m, r, ctx.lang)}</button>;
}
const facts = (m: Module, r: Row, lang: Lang, skip: string[] = [], max = 3) =>
  m.fields.slice(1).filter((x) => !skip.includes(x.key)).slice(0, max).map((x) => ({ key: x.key, label: x.label[lang], value: show(r.v[x.key], x.type, lang) }));
const Facts = ({ items }: { items: ReturnType<typeof facts> }) => (
  <dl {...stylex.props(s.facts)}>{items.map((f) => <div key={f.key} {...stylex.props(s.fact)}><dt {...stylex.props(s.muted)}>{f.label}</dt><dd {...stylex.props(s.dd)}>{f.value}</dd></div>)}</dl>
);
const Status = ({ m, r, lang }: { m: Module; r: Row; lang: Lang }) => <Pill tone={m.statuses[r.s].tone}>{m.statuses[r.s].label[lang]}</Pill>;
const enter = (i: number) => s.enter(`${Math.min(i, 12) * 60}ms`);

function Board({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  return (
    <div {...stylex.props(s.board(m.statuses.length))}>
      {m.statuses.map((st, n) => {
        const mine = list.filter((r) => r.s === n);
        return (
          <section key={st.label.en} aria-label={st.label[lang]} {...stylex.props(s.lane)}>
            <h3 {...stylex.props(s.laneHead, tone[st.tone])}>{st.label[lang]}<span {...stylex.props(s.laneCount)}>{mine.length}</span></h3>
            {mine.map((r, i) => (
              <article key={r.id} {...stylex.props(s.box, s.travel(r.id), enter(i))}>
                <Title ctx={ctx} m={m} r={r} />
                <Facts items={facts(m, r, lang)} />
                <RowTools ctx={ctx} m={m} r={r} />
              </article>
            ))}
          </section>
        );
      })}
    </div>
  );
}

function Table({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  const cols = m.fields.slice(1, 4);
  return (
    <ul {...stylex.props(s.rows)}>
      <li aria-hidden {...stylex.props(s.row, s.rowHead, s.cols(cols.length))}><span>{m.fields[0].label[lang]}</span>{cols.map((x) => <span key={x.key} {...stylex.props(x.type === "money" && s.end)}>{x.label[lang]}</span>)}<span>{R.status[lang]}</span></li>
      {list.map((r, i) => (
        <li key={r.id} {...stylex.props(s.row, s.cols(cols.length), enter(i))}>
          <Title ctx={ctx} m={m} r={r} />
          {cols.map((x) => <span key={x.key} {...stylex.props(s.cellText, x.type === "money" && s.end)}><span {...stylex.props(s.cellLabel)}>{x.label[lang]}</span>{show(r.v[x.key], x.type, lang)}</span>)}
          <span><Status m={m} r={r} lang={lang} /></span>
          <div {...stylex.props(s.span)}><RowTools ctx={ctx} m={m} r={r} /></div>
        </li>
      ))}
    </ul>
  );
}

function Agenda({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  const key = m.fields.find((x) => x.type === "date")!.key;
  const days = [...new Set(list.map((r) => text(r.v[key], "en")))].sort();
  return (
    <ol {...stylex.props(s.agenda)}>
      {days.map((d, n) => (
        <li key={d} {...stylex.props(s.day, enter(n))}>
          <h3 {...stylex.props(s.date)}><CalendarDays size={16} aria-hidden />{show(d, "date", lang)}</h3>
          <div {...stylex.props(s.stack)}>
            {list.filter((r) => text(r.v[key], "en") === d).map((r) => (
              <article key={r.id} {...stylex.props(s.box, s.entry, tone[m.statuses[r.s].tone], s.bar)}>
                <div {...stylex.props(s.head)}><Title ctx={ctx} m={m} r={r} /><Status m={m} r={r} lang={lang} /></div>
                <p {...stylex.props(s.muted)}>{facts(m, r, lang, [key], 4).map((f) => f.value).join(" · ")}</p>
                <RowTools ctx={ctx} m={m} r={r} />
              </article>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Meters({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  const field = m.fields.find((x) => x.type === "number")!;
  const top = Math.max(1, ...list.map((r) => num(r.v[field.key])));
  return (
    <ul {...stylex.props(s.rows)}>
      {list.map((r, i) => {
        const value = num(r.v[field.key]);
        const min = num(r.v.min);
        const max = min ? Math.max(min * 3, value) : top;
        return (
          <li key={r.id} {...stylex.props(s.box, enter(i))}>
            <div {...stylex.props(s.head)}><Title ctx={ctx} m={m} r={r} /><Status m={m} r={r} lang={lang} /></div>
            <div {...stylex.props(s.meter)}><span {...stylex.props(s.track)}><span {...stylex.props(s.fill(`${Math.min(100, (value / max) * 100)}%`), fills[m.statuses[r.s].tone])} /></span><strong>{value}</strong></div>
            <p {...stylex.props(s.muted)}>{field.label[lang]}{facts(m, r, lang, [field.key]).map((f) => ` · ${f.label} ${f.value}`).join("")}</p>
            <RowTools ctx={ctx} m={m} r={r} />
          </li>
        );
      })}
    </ul>
  );
}

function Gallery({ ctx, m, list, site }: ViewProps) {
  const { lang } = ctx;
  const shots = pictures(site).filter((x) => !/\/hero\./.test(x));
  return (
    <div {...stylex.props(s.grid(240))}>
      {list.map((r, i) => {
        const shot = shots[(Number(r.id.split("-").pop()) - 1) % (shots.length || 1)];
        return (
          <article key={r.id} {...stylex.props(s.box, s.flush, s.lift, enter(i))}>
            <button type="button" aria-label={`${R.open[lang]} ${nameOf(m, r, lang)}`} onClick={() => openRecord(m.id, r.id)} {...stylex.props(s.shot)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {shot ? <img src={shot} alt="" loading="lazy" {...stylex.props(s.img)} /> : <ImageIcon size={36} aria-hidden />}
              <span {...stylex.props(s.over)}><Status m={m} r={r} lang={lang} /></span>
            </button>
            <div {...stylex.props(s.pad)}><Title ctx={ctx} m={m} r={r} /><Facts items={facts(m, r, lang)} /><RowTools ctx={ctx} m={m} r={r} /></div>
          </article>
        );
      })}
    </div>
  );
}

function People({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  return (
    <div {...stylex.props(s.grid(280))}>
      {list.map((r, i) => (
        <article key={r.id} {...stylex.props(s.box, s.lift, enter(i))}>
          <div {...stylex.props(s.person)}>
            <span aria-hidden {...stylex.props(s.avatar)}>{[...nameOf(m, r, lang).replace(/^คุณ\s*/, "")][0]}</span>
            <span {...stylex.props(s.stack, s.grow)}><Title ctx={ctx} m={m} r={r} /><span {...stylex.props(s.muted)}>{facts(m, r, lang, [], 2).map((f) => f.value).join(" · ")}</span></span>
            <Status m={m} r={r} lang={lang} />
          </div>
          <RowTools ctx={ctx} m={m} r={r} />
        </article>
      ))}
    </div>
  );
}

function Feed({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  const body = m.fields.find((x) => x.key === "message") ?? m.fields[1];
  return (
    <ul {...stylex.props(s.rows, s.narrow)}>
      {list.map((r, i) => (
        <li key={r.id} {...stylex.props(s.stack, enter(i))}>
          <div {...stylex.props(s.head)}><Title ctx={ctx} m={m} r={r} /><Status m={m} r={r} lang={lang} /></div>
          <p {...stylex.props(s.bubble)}>{show(r.v[body.key], body.type, lang)}</p>
          <span {...stylex.props(s.muted)}>{facts(m, r, lang, [body.key]).map((f) => f.value).join(" · ")}</span>
          <RowTools ctx={ctx} m={m} r={r} />
        </li>
      ))}
    </ul>
  );
}

function Tiles({ ctx, m, list, site }: ViewProps) {
  const { lang } = ctx;
  const shots = m.id === "rooms" ? ["room-river-veranda", "room-mist-canopy", "room-ridge-loft", "room-cedar-pavilion"].map((x) => image(site, x)).filter(Boolean) : [];
  return (
    <div {...stylex.props(s.grid(170))}>
      {list.map((r, i) => (
        <article key={r.id} {...stylex.props(s.box, s.tile, tone[m.statuses[r.s].tone], s.lift, s.travel(r.id), enter(i))}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {shots.length > 0 && <img src={shots[(Number(r.id.split("-").pop()) - 1) % shots.length]!} alt="" loading="lazy" {...stylex.props(s.tileImg)} />}
          <Title ctx={ctx} m={m} r={r} />
          <Status m={m} r={r} lang={lang} />
          <p {...stylex.props(s.muted)}>{facts(m, r, lang, [], 2).map((f) => f.value).join(" · ")}</p>
          <RowTools ctx={ctx} m={m} r={r} />
        </article>
      ))}
    </div>
  );
}

function Checks({ ctx, m, list }: ViewProps) {
  const { lang } = ctx;
  return (
    <ul {...stylex.props(s.rows)}>
      {list.map((r, i) => (
        <li key={r.id} {...stylex.props(s.box, s.check, enter(i))}>
          <span aria-hidden {...stylex.props(s.dot, tone[m.statuses[r.s].tone], r.s === m.statuses.length - 1 && s.dotDone)}>{r.s + 1}</span>
          <span {...stylex.props(s.stack, s.grow)}><Title ctx={ctx} m={m} r={r} /><span {...stylex.props(s.muted)}>{facts(m, r, lang).map((f) => f.value).join(" · ")}</span></span>
          <Status m={m} r={r} lang={lang} />
          <RowTools ctx={ctx} m={m} r={r} />
        </li>
      ))}
    </ul>
  );
}

const VIEWS: Record<Layout, (p: ViewProps) => React.ReactNode> = { board: Board, table: Table, agenda: Agenda, meter: Meters, gallery: Gallery, people: People, feed: Feed, tiles: Tiles, checks: Checks };

export function Records({ site, lang, m, rows, setRows }: Ctx & { site: SiteId; m: Module }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const all = rows[m.id] ?? [];
  const sum = m.fields.find((x) => x.type === "money");
  const list = all.filter((r) => (status === "all" || String(r.s) === status)
    && m.fields.map((x) => show(r.v[x.key], x.type, lang)).join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const layout = layoutOf(m);
  const View = VIEWS[layout];
  const addButton = <button type="button" data-add onClick={() => { setQuery(""); setStatus("all"); openForm(m.id); }} {...stylex.props(s.btn, s.on)}><Plus size={16} aria-hidden />{R.add[lang]}</button>;
  return (
    <>
      <div {...stylex.props(s.bartools)}>
        <div {...stylex.props(s.searchBox)}>
          <Search size={16} aria-hidden {...stylex.props(s.searchIcon)} />
          <input type="search" aria-label={R.search[lang]} placeholder={R.search[lang]} value={query} onChange={(e) => setQuery(e.target.value)} {...stylex.props(s.search)} />
        </div>
        <div {...stylex.props(s.filter)}>
          <Autocomplete floating lang={lang} label={R.status[lang]} value={status} onChange={setStatus} options={[{ value: "all", label: R.all[lang] }, ...m.statuses.map((x, i) => ({ value: String(i), label: x.label[lang] }))]} />
        </div>
        {addButton}
      </div>
      <div {...stylex.props(s.tools)}>
        {m.statuses.map((x, i) => (
          <button key={x.label.en} type="button" aria-pressed={status === String(i)} onClick={() => setStatus(status === String(i) ? "all" : String(i))} {...stylex.props(s.btn, status === String(i) && s.on)}>{x.label[lang]} {all.filter((r) => r.s === i).length}</button>
        ))}
      </div>
      <p {...stylex.props(s.muted)} role="status">{list.length} {R.count[lang]}{sum && ` · ${R.total[lang]}${sum.label[lang]} ${money(list.reduce((n, r) => n + num(r.v[sum.key]), 0), lang)}`}</p>
      <div data-layout={layout} key={status} {...stylex.props(s.view)}><View ctx={{ lang, rows, setRows }} m={m} list={list} site={site} /></div>
      {!list.length && (
        <div {...stylex.props(s.empty)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {image(site, "dashboard-empty") && <img src={image(site, "dashboard-empty")!} alt="" width={240} height={180} {...stylex.props(s.emptyImg)} />}
          <strong>{R.empty[lang]}</strong>
          {addButton}
        </div>
      )}
    </>
  );
}

const wide = "@media (min-width: 1100px)";
const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } });
const grow = stylex.keyframes({ from: { transform: "scaleX(0)" } });
const tone = stylex.create({ good: { borderColor: "var(--ok)" }, warn: { borderColor: "var(--warn)" }, bad: { borderColor: "var(--bad)" }, info: { borderColor: "var(--brand)" }, plain: { borderColor: "var(--line)" } });
const fills = stylex.create({ good: { backgroundColor: "var(--ok)" }, warn: { backgroundColor: "var(--warn)" }, bad: { backgroundColor: "var(--bad)" }, info: { backgroundColor: "var(--brand)" }, plain: { backgroundColor: "var(--muted)" } });
const s = stylex.create({
  view: { minWidth: 0 },
  enter: (delay: string) => ({ animationName: rise, animationDuration: "420ms", animationDelay: delay, animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)", animationFillMode: "backwards" }),
  travel: (id: string) => ({ viewTransitionName: `row-${id}` }),
  muted: { fontSize: 13, color: "var(--muted)", overflowWrap: "anywhere" },
  stack: { display: "grid", gap: 6, minWidth: 0, alignContent: "start" },
  grow: { flex: "1 1 160px" },
  flow: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 },
  head: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  title: { padding: 0, minHeight: 32, minWidth: 0, textAlign: "start", justifySelf: "start", borderWidth: 0, backgroundColor: "transparent", color: "inherit", fontSize: 15, fontWeight: 700, overflowWrap: "anywhere", textDecorationLine: { default: "none", ":hover": "underline" } },
  facts: { margin: 0, display: "grid", gap: 4 },
  fact: { display: "flex", justifyContent: "space-between", gap: 12 },
  dd: { margin: 0, fontSize: 14, textAlign: "end", minWidth: 0, overflowWrap: "anywhere" },
  tools: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 },
  toolsWide: { paddingTop: 4 },
  btn: { display: "inline-flex", alignItems: "center", justifyContent: "center", justifySelf: "start", gap: 6, minHeight: 40, paddingInline: 12, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", fontSize: 14, fontWeight: 600, transform: { default: "none", ":hover": "translateY(-1px)", ":active": "scale(0.96)" }, transition: "transform 150ms, background-color 200ms" },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  box: { display: "grid", gap: 8, alignContent: "start", padding: 14, minWidth: 0, borderRadius: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)" },
  lift: { boxShadow: { default: "none", ":hover": "0 10px 26px rgba(0,0,0,0.12)" }, translate: { default: "none", ":hover": "0 -3px" }, transition: "translate 200ms, box-shadow 200ms, border-color 250ms" },
  flush: { padding: 0, overflow: "hidden", gap: 0 },
  pad: { display: "grid", gap: 8, padding: 14 },
  board: (n: number) => ({ display: "grid", gridAutoFlow: "column", gridAutoColumns: `minmax(min(78vw, 240px), ${n > 4 ? "240px" : "1fr"})`, gap: 12, overflowX: "auto", scrollSnapType: "x mandatory", paddingBottom: 8, alignItems: "start" }),
  lane: { display: "grid", gap: 8, alignContent: "start", minWidth: 0, scrollSnapAlign: "start", padding: 8, borderRadius: 18, backgroundColor: "color-mix(in srgb, var(--muted) 10%, transparent)" },
  laneHead: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: 6, fontSize: 14, borderBottomWidth: 3, borderBottomStyle: "solid" },
  laneCount: { minWidth: 24, textAlign: "center", borderRadius: 99, backgroundColor: "var(--surface)", fontSize: 13 },
  rows: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 },
  narrow: { maxWidth: 640, gap: 16 },
  row: { display: "grid", gap: 8, alignItems: "center", padding: 12, borderRadius: 14, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: { default: "var(--surface)", ":hover": "color-mix(in srgb, var(--brand) 6%, var(--surface))" }, transition: "background-color 200ms" },
  cols: (n: number) => ({ gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: `minmax(0, 1.4fr) repeat(${n}, minmax(0, 1fr)) 110px` } }),
  rowHead: { display: { default: "none", [wide]: "grid" }, fontSize: 12, color: "var(--muted)", paddingBlock: 6, backgroundColor: "transparent", borderColor: "transparent" },
  span: { gridColumn: "1 / -1" },
  cellText: { display: "flex", justifyContent: { default: "space-between", [wide]: "flex-start" }, gap: 10, fontSize: 14, minWidth: 0, overflowWrap: "anywhere" },
  cellLabel: { display: { default: "inline", [wide]: "none" }, color: "var(--muted)" },
  end: { justifyContent: { default: "space-between", [wide]: "flex-end" }, textAlign: { default: null, [wide]: "end" } },
  agenda: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 16 },
  day: { display: "grid", gap: 10, gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "170px minmax(0, 1fr)" } },
  date: { display: "flex", alignItems: "center", gap: 8, alignSelf: "start", fontSize: 14, paddingTop: 6 },
  entry: { borderColor: "var(--line)" },
  bar: { borderInlineStartWidth: 5 },
  meter: { display: "flex", alignItems: "center", gap: 10 },
  track: { flexGrow: 1, height: 12, borderRadius: 99, overflow: "hidden", backgroundColor: "color-mix(in srgb, var(--muted) 20%, transparent)" },
  fill: (width: string) => ({ display: "block", width, height: "100%", borderRadius: 99, transformOrigin: "left", animationName: grow, animationDuration: "1100ms", animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)", transition: "width 600ms" }),
  grid: (min: number) => ({ display: "grid", gap: 12, gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}px), 1fr))`, alignItems: "start" }),
  shot: { position: "relative", display: "grid", placeItems: "center", width: "100%", aspectRatio: "4 / 3", padding: 0, borderWidth: 0, color: "var(--muted)", backgroundColor: "color-mix(in srgb, var(--brand) 14%, var(--surface))" },
  img: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" },
  over: { position: "absolute", top: 8, insetInlineStart: 8 },
  person: { display: "flex", alignItems: "center", gap: 10 },
  avatar: { display: "grid", placeItems: "center", flexShrink: 0, width: 44, height: 44, borderRadius: 99, fontWeight: 700, backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  bubble: { padding: 12, borderRadius: "4px 16px 16px 16px", backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", overflowWrap: "anywhere" },
  tile: { borderTopWidth: 5, justifyItems: "start" },
  tileImg: { width: "100%", aspectRatio: "16 / 10", objectFit: "cover", borderRadius: 10 },
  check: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 },
  dot: { display: "grid", placeItems: "center", flexShrink: 0, width: 34, height: 34, borderRadius: 99, borderWidth: 3, borderStyle: "solid", fontSize: 13, fontWeight: 700 },
  dotDone: { backgroundColor: "color-mix(in srgb, var(--ok) 25%, transparent)" },
  bartools: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end" },
  searchBox: { position: "relative", flexGrow: 1, flexBasis: 220, minWidth: 0 },
  searchIcon: { position: "absolute", insetInlineStart: 14, top: 15, color: "var(--muted)", pointerEvents: "none" },
  search: { width: "100%", minHeight: 46, paddingInlineStart: 40, paddingInlineEnd: 12, fontSize: 16, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" },
  filter: { flexBasis: 200, flexGrow: { default: 1, "@media (min-width: 861px)": 0 } },
  list: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6 },
  lineBtn: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: 10, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", textAlign: "start" },
  empty: { display: "grid", justifyItems: "center", gap: 10, padding: 24, textAlign: "center" },
  emptyImg: { width: 240, height: "auto", borderRadius: "var(--radius)" },
});
