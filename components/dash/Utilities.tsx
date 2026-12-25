"use client";
import * as stylex from "@stylexjs/stylex";
import { Bell, Calculator, Download, FileDown, FileUp, ListChecks, Moon, Printer, QrCode, Search, Trash2, Upload } from "lucide-react";
import qrcode from "qrcode-generator";
import { useState } from "react";
import { ask } from "@/components/Confirm";
import { Dialog, openDialog } from "@/components/Dialog";
import { toast } from "@/components/Toast";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { readImport, toCsv } from "@/lib/dash/csv";
import { BIZ_TOOLS, TAX, type Tool } from "@/lib/dash/tools";
import { addRow, t, type Module, type Rows } from "@/lib/dash/types";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { money, type Lang } from "@/lib/i18n";
import type { SiteId } from "@/lib/sites";

export type Note = { id: string; text: string; done: boolean };

function download(name: string, content: string) {
  const url = URL.createObjectURL(new Blob(["\uFEFF" + content], { type: "text/plain;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ToolCard({ tool, lang, today }: { tool: Tool; lang: Lang; today: string }) {
  const [v, setV] = useState<Record<string, string>>(() => Object.fromEntries(tool.inputs.map((x) => [x.key, x.def])));
  const set = (k: string) => (value: string) => setV((d) => ({ ...d, [k]: value }));
  const result = tool.run(v, today);
  const show = (line: NonNullable<typeof result>[number]) => {
    const x = line.value;
    if (typeof x === "number") return line.money ? money(x, lang) : x.toLocaleString("en-US");
    if (typeof x !== "string") return x[lang];
    return /^\d{4}-\d\d-\d\d$/.test(x) ? formatDateTime(x, DEFAULT_FORMAT.date[lang]) : x;
  };
  return (
    <div data-tool={tool.id} {...stylex.props(s.form)}>
        {tool.note && <p {...stylex.props(s.small)}>{tool.note[lang]}</p>}
        {tool.inputs.map((x) => x.type === "select" ? (
          <Autocomplete key={x.key} lang={lang} label={x.label[lang]} value={v[x.key]} onChange={set(x.key)} options={x.options!.map((o) => ({ value: o.value, label: o.label[lang] }))} />
        ) : x.type === "date" ? (
          <DateTimeField key={x.key} lang={lang} type="date" label={x.label[lang]} value={v[x.key]} onChange={set(x.key)} />
        ) : x.type === "textarea" ? (
          <label key={x.key} {...stylex.props(s.field)}>{x.label[lang]}<textarea rows={4} value={v[x.key]} onChange={(e) => set(x.key)(e.target.value)} {...stylex.props(s.input, s.area)} /></label>
        ) : (
          <TextField key={x.key} label={x.label[lang]} value={v[x.key]} onChange={set(x.key)} inputMode={x.type === "number" ? "numeric" : "text"} />
        ))}
        <dl role="status" {...stylex.props(s.result)}>
          {result ? result.map((line) => (
            <div key={line.label.en} {...stylex.props(s.row)}><dt {...stylex.props(s.small)}>{line.label[lang]}</dt><dd {...stylex.props(s.dd, line.tone && tones[line.tone])}>{show(line)}</dd></div>
          )) : <div {...stylex.props(s.small)}>{t("กรอกตัวเลขให้ครบและไม่ติดลบ|Enter every value, none negative|请填写全部数值且不得为负")[lang]}</div>}
        </dl>
        {tool.id === "tm6" && result && <button type="button" onClick={() => { download("foreign-guest-sample.csv", `passport,nationality,arrival\r\n${result[0].value}`); toast(t("ดาวน์โหลดแล้ว|Downloaded|已下载")[lang]); }} {...stylex.props(s.btn)}><Download size={16} aria-hidden />{t("ดาวน์โหลดไฟล์ตัวอย่าง|Download sample file|下载示例文件")[lang]}</button>}
    </div>
  );
}

export function Utilities({ lang, site, today, modules, rows, notes, setNotes, setRows, dark, toggleDark, onSearch, onNotify }: {
  lang: Lang; site: SiteId; today: string; modules: Module[]; rows: Rows; notes: Note[]; setNotes: (n: Note[]) => void;
  setRows: (fn: (r: Rows) => Rows) => void; dark: boolean; toggleDark: () => void; onSearch: () => void; onNotify: () => void;
}) {
  const [target, setTarget] = useState(modules[0]?.id ?? "");
  const [csv, setCsv] = useState("");
  const [imported, setImported] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [qr, setQr] = useState("https://example.com");
  const tx = (x: string) => t(x)[lang];
  const m = modules.find((x) => x.id === target) ?? modules[0];
  const check = m && csv.trim() ? readImport(m, csv) : null;
  let code: { size: number; path: string } | null = null;
  if (qr.trim()) {
    try {
      const q = qrcode(0, "M");
      // The library reads one byte per character, so pass UTF-8 bytes.
      q.addData(String.fromCharCode(...new TextEncoder().encode(qr)), "Byte");
      q.make();
      const size = q.getModuleCount();
      let path = "";
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (q.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
      code = { size, path };
    } catch { code = null; }
  }
  const addNote = () => { if (note.trim()) { setNotes([{ id: String(Date.now()), text: note.trim(), done: false }, ...notes]); setNote(""); toast(tx("เพิ่มโน้ตแล้ว|Note added|已添加便签")); } };
  const removeNote = (n: Note) => ask({ title: tx("ลบโน้ต|Delete note|删除便签"), body: <strong>{n.text}</strong>, ok: tx("ลบ|Delete|删除"), danger: true, back: "notes", done: tx("ลบแล้ว|Deleted|已删除"), run: () => setNotes(notes.filter((x) => x.id !== n.id)) });
  const tools = [...BIZ_TOOLS[site], TAX];
  const exportTitle = tx("ส่งออกและพิมพ์|Export and print|导出与打印");
  const importTitle = tx("นำเข้า CSV|Import CSV|导入CSV");
  const notesTitle = tx("โน้ตและรายการต้องทำ|Notes and to-dos|便签与待办");
  const qrTitle = tx("สร้าง QR|QR code|生成二维码");
  const picker = m && <Autocomplete lang={lang} label={tx("เมนูข้อมูล|Data menu|数据模块")} value={m.id} onChange={(v) => { setTarget(v); setCsv(""); setImported(null); }} options={modules.map((x) => ({ value: x.id, label: x.title[lang] }))} />;
  const tile = (key: string, icon: React.ReactNode, label: string, note: string | undefined, run: () => void, i: number, pressed?: boolean) => (
    <button key={key} type="button" data-util={key} aria-pressed={pressed} onClick={run} {...stylex.props(s.tile, s.enter(`${i * 45}ms`), pressed && s.on)}>
      <span aria-hidden {...stylex.props(s.icon)}>{icon}</span><strong>{label}</strong>{note && <span {...stylex.props(s.tileNote)}>{note}</span>}
    </button>
  );

  return (
    <>
      <h2 {...stylex.props(s.h2)}>{tx("เครื่องมือเฉพาะธุรกิจ|Trade tools|行业工具")}</h2>
      <div {...stylex.props(s.grid)}>{tools.map((tool, i) => tile(`tool-${tool.id}`, <Calculator size={22} />, tool.title[lang], tool.note?.[lang], () => openDialog(`tool-${tool.id}`), i))}</div>
      <h2 {...stylex.props(s.h2)}>{tx("เครื่องมือกลาง|Shared tools|通用工具")}</h2>
      <div {...stylex.props(s.grid)}>
        {tile("search", <Search size={22} />, tx("ค้นหาทั้งระบบ|Search everything|全局搜索"), "Cmd/Ctrl + K", onSearch, 0)}
        {tile("notify", <Bell size={22} />, tx("ศูนย์แจ้งเตือน|Notification centre|通知中心"), undefined, onNotify, 1)}
        {tile("theme", <Moon size={22} />, tx("สลับโหมดสี|Switch light/dark|切换深浅色"), undefined, toggleDark, 2, dark)}
        {tile("export", <FileDown size={22} />, exportTitle, "CSV · PDF", () => openDialog("export"), 3)}
        {tile("import", <FileUp size={22} />, importTitle, undefined, () => { setImported(null); openDialog("import"); }, 4)}
        {tile("notes", <ListChecks size={22} />, notesTitle, `${notes.filter((n) => !n.done).length}`, () => openDialog("notes"), 5)}
        {tile("qr", <QrCode size={22} />, qrTitle, undefined, () => openDialog("qr"), 6)}
      </div>

      {tools.map((tool) => <Dialog key={tool.id} dialogKey={`tool-${tool.id}`} lang={lang} title={tool.title[lang]}><ToolCard tool={tool} lang={lang} today={today} /></Dialog>)}
      {m && (
        <>
          <Dialog dialogKey="export" lang={lang} title={exportTitle}>
            {picker}
            <div {...stylex.props(s.buttons)}>
              <button type="button" data-export onClick={() => { download(`${m.id}.csv`, toCsv(m, rows[m.id] ?? [], lang)); toast(tx("ดาวน์โหลดแล้ว|Downloaded|已下载")); }} {...stylex.props(s.btn, s.on)}><Download size={16} aria-hidden />CSV</button>
              <button type="button" onClick={() => window.print()} {...stylex.props(s.btn)}><Printer size={16} aria-hidden />{tx("พิมพ์ / PDF|Print / PDF|打印 / PDF")}</button>
            </div>
          </Dialog>
          <Dialog dialogKey="import" lang={lang} title={importTitle}>
            {picker}
            <label {...stylex.props(s.btn)}><Upload size={16} aria-hidden />{tx("เลือกไฟล์ CSV|Choose CSV file|选择CSV文件")}
              <input type="file" accept=".csv,text/csv" onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) void file.text().then((x) => { setCsv(x); setImported(null); }); }} {...stylex.props(s.file)} />
            </label>
            <label {...stylex.props(s.field)}>{tx("หรือวางข้อความ CSV (แถวแรกเป็นหัวตาราง)|Or paste CSV (first row is the header)|或粘贴CSV（首行为表头）")}
              <textarea rows={4} value={csv} placeholder={m.fields.map((x) => x.label[lang]).join(",")} onChange={(e) => { setCsv(e.target.value); setImported(null); }} {...stylex.props(s.input, s.area)} />
            </label>
            {check && (
              <>
                <p role="status" {...stylex.props(s.small)}>{tx("พร้อมนำเข้า|Ready to import|可导入")} {check.values.length} · {tx("ช่องที่ผิด|Bad cells|错误单元格")} {check.errors.length}</p>
                {check.errors.slice(0, 5).map((e) => <p key={`${e.line}-${e.field}`} {...stylex.props(s.small, tones.bad)}>{tx("บรรทัด|Line|行")} {e.line}: {m.fields.find((x) => x.key === e.field)?.label[lang]}</p>)}
                <button type="button" disabled={!check.values.length || check.errors.length > 0} onClick={() => { setRows((r) => check.values.reduce((acc, v) => addRow(acc, m.id, v, m.auto?.(v) ?? 0), r)); setImported(check.values.length); setCsv(""); toast(`${tx("นำเข้าแล้ว|Imported|已导入")} ${check.values.length}`); }} {...stylex.props(s.btn, s.on)}>{tx("บันทึกเข้าระบบ|Save records|保存记录")}</button>
              </>
            )}
            {imported !== null && <p role="status" {...stylex.props(s.small, tones.good)}>{tx("นำเข้าแล้ว|Imported|已导入")} {imported}</p>}
          </Dialog>
        </>
      )}
      <Dialog dialogKey="notes" lang={lang} title={notesTitle}>
        <form onSubmit={(e) => { e.preventDefault(); addNote(); }} {...stylex.props(s.buttons)}>
          <input aria-label={tx("ข้อความใหม่|New note|新便签")} value={note} onChange={(e) => setNote(e.target.value)} {...stylex.props(s.input, s.grow)} />
          <button type="submit" {...stylex.props(s.btn, s.on)}>{tx("เพิ่ม|Add|添加")}</button>
        </form>
        {notes.map((n) => (
          <div key={n.id} {...stylex.props(s.row, s.enter("0ms"))}>
            <button type="button" aria-pressed={n.done} onClick={() => setNotes(notes.map((x) => (x.id === n.id ? { ...x, done: !x.done } : x)))} {...stylex.props(s.noteText, n.done && s.done)}>{n.text}</button>
            <button type="button" aria-label={`${tx("ลบ|Delete|删除")} ${n.text}`} onClick={() => removeNote(n)} {...stylex.props(s.btn)}><Trash2 size={15} aria-hidden /></button>
          </div>
        ))}
      </Dialog>
      <Dialog dialogKey="qr" lang={lang} title={qrTitle}>
        <TextField label={tx("ข้อความหรือลิงก์|Text or link|文本或链接")} value={qr} onChange={setQr} />
        {code ? <svg role="img" aria-label={qr} viewBox={`-2 -2 ${code.size + 4} ${code.size + 4}`} {...stylex.props(s.qr)}><rect x={-2} y={-2} width={code.size + 4} height={code.size + 4} fill="#fff" /><path d={code.path} fill="#000" /></svg>
          : <p {...stylex.props(s.small)}>{tx("ใส่ข้อความเพื่อสร้าง QR|Enter text to make a QR code|请输入内容")}</p>}
      </Dialog>
    </>
  );
}

const tones = stylex.create({ good: { color: "var(--ok)" }, warn: { color: "var(--warn)" }, bad: { color: "var(--bad)" } });
const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } });
const s = stylex.create({
  enter: (delay: string) => ({ animationName: rise, animationDuration: "420ms", animationDelay: delay, animationFillMode: "backwards" }),
  form: { display: "grid", gap: 12, minWidth: 0 },
  tile: { display: "grid", justifyItems: "start", alignContent: "start", gap: 8, padding: 14, minHeight: 112, minWidth: 0, textAlign: "start", borderRadius: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "inherit", translate: { default: "none", ":hover": "0 -3px" }, boxShadow: { default: "none", ":hover": "0 10px 26px rgba(0,0,0,0.12)" }, transform: { default: "none", ":active": "scale(0.96)" }, transition: "translate 200ms, box-shadow 200ms, transform 150ms" },
  icon: { display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 12, backgroundColor: "color-mix(in srgb, var(--brand) 16%, transparent)" },
  tileNote: { fontSize: 12, opacity: 0.7 },
  h2: { fontSize: 17 },
  grid: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(min(46%, 200px), 1fr))" },
  field: { display: "grid", gap: 4, fontSize: 14 },
  input: { width: "100%", minHeight: 46, paddingInline: 12, fontSize: 16, borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" },
  area: { paddingBlock: 10, resize: "vertical" },
  grow: { flex: "1 1 160px", width: "auto" },
  result: { margin: 0, display: "grid", gap: 6, padding: 12, borderRadius: "var(--radius-sm)", backgroundColor: "color-mix(in srgb, var(--brand) 10%, transparent)" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 },
  small: { fontSize: 13, color: "var(--muted)" },
  dd: { margin: 0, fontWeight: 700, textAlign: "end", overflowWrap: "anywhere" },
  buttons: { display: "flex", flexWrap: "wrap", gap: 8 },
  btn: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 44, paddingInline: 14, cursor: "pointer", borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", fontSize: 14, fontWeight: 600, position: "relative", opacity: { default: 1, ":disabled": 0.45 } },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  file: { position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "pointer", fontSize: 16 },
  noteText: { flexGrow: 1, minWidth: 0, padding: 8, textAlign: "start", overflowWrap: "anywhere", color: "inherit", backgroundColor: "transparent", borderWidth: 0 },
  done: { textDecoration: "line-through", opacity: 0.6 },
  qr: { width: 200, height: 200, justifySelf: "center" },
});
