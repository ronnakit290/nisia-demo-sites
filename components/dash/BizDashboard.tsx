"use client";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Bed, BookOpen, Boxes, Briefcase, Building2, Calculator, CalendarDays, ChartColumn, ChefHat, CircleCheck,
  Clock, ClipboardList, CreditCard, DoorOpen, Factory, FileText, Flower2, Folder, Gift, Globe, Handshake, Image as ImageIcon,
  Languages, LayoutDashboard, LayoutGrid, Menu as MenuIcon, MessageCircle, Pencil, Percent, Phone, Plus, Printer, Puzzle, Receipt, RotateCcw,
  Search, ShieldCheck, ShoppingCart, Signature, Sparkles, Target, Ticket, Trash2, Truck, Users, Utensils, Wallet, Wrench, type LucideIcon,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Calendar } from "@/components/Calendar";
import { closeDialog, Dialog, FormDialog, openDialog } from "@/components/Dialog";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { BUSINESSES } from "@/lib/dash";
import { addRow, advance, editRow, num, removeRow, same, seedRows, t, text, type Module, type Row, type Rows, type Value } from "@/lib/dash/types";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { LANGS, LANG_LABEL, l, money, type Lang } from "@/lib/i18n";
import { pathOf } from "@/lib/seo";
import { getSite, type SiteId } from "@/lib/sites";
import { Embedded } from "./DashFrame";
import { Panel, Pill, Stat, Stats } from "./kit";

const ICONS: Record<string, LucideIcon> = {
  users: Users, receipt: Receipt, calendar: CalendarDays, factory: Factory, quote: FileText, calculator: Calculator, boxes: Boxes,
  cart: ShoppingCart, wrench: Wrench, phone: Phone, check: CircleCheck, shield: ShieldCheck, clipboard: ClipboardList, clock: Clock,
  ticket: Ticket, card: CreditCard, percent: Percent, message: MessageCircle, image: ImageIcon, gift: Gift, signature: Signature,
  briefcase: Briefcase, languages: Languages, wallet: Wallet, folder: Folder, globe: Globe, book: BookOpen, bed: Bed, door: DoorOpen,
  sparkles: Sparkles, utensils: Utensils, target: Target, building: Building2, handshake: Handshake, flower: Flower2, truck: Truck,
  printer: Printer, chef: ChefHat, chart: ChartColumn,
};

const T = {
  title: l("ระบบจัดการธุรกิจ (เดโม)", "Business system (demo)", "业务管理系统（演示）"),
  demo: l("เดโม: ข้อมูลสมมติทั้งหมด บันทึกไว้ในเบราว์เซอร์นี้เท่านั้น ไม่ได้ส่งข้อมูลออกไปไหน", "Demo: all data is fictional, stays in this browser and is never sent.", "演示：数据均为虚构，仅保存在本浏览器，不会发送。"),
  back: l("หน้าเว็บ", "Website", "返回网站"), reset: l("รีเซ็ตเดโม", "Reset demo", "重置演示"),
  menu: l("เมนู", "Menu", "菜单"), shortcuts: l("เมนูลัด", "Shortcuts", "快捷菜单"),
  overview: l("ภาพรวม", "Overview", "总览"), board: l("กระดานงาน", "Workboard", "工作看板"),
  boardNote: l("กระดานสรุปงานเฉพาะธุรกิจ ใช้ข้อมูลตัวอย่างชุดของตัวเอง แยกจากเมนูอื่น", "A trade-specific workboard with its own sample data, separate from the other menus.", "行业专属看板，使用独立的示例数据。"),
  core: l("ระบบหลัก", "Core system", "核心系统"), addon: l("ระบบเสริม", "Add-ons", "扩展功能"), settings: l("ตั้งค่า", "Settings", "设置"),
  manage: l("เปิด/ปิดระบบเสริม", "Manage add-ons", "启用扩展功能"), roles: l("สิทธิ์ตามบทบาท", "Role permissions", "角色权限"),
  role: l("ดูในบทบาท", "View as", "以角色查看"), off: l("ปิดอยู่", "Off", "未启用"), turnOn: l("เปิดใช้งาน", "Turn on", "启用"), turnOff: l("ปิดใช้งาน", "Turn off", "停用"),
  offNote: l("ระบบเสริมนี้ยังปิดอยู่ เปิดเพื่อดูหน้าตัวอย่าง", "This add-on is off. Turn it on to see the sample screen.", "该扩展未启用，启用后可查看示例页面。"),
  noAccess: l("บทบาทนี้ไม่มีสิทธิ์เปิดเมนูนี้", "This role cannot open this menu.", "当前角色无权访问此菜单。"),
  rolesNote: l("ตัวอย่างการกำหนดว่าแต่ละบทบาทเห็นเมนูใด ระบบจริงต้องตรวจสิทธิ์ที่เซิร์ฟเวอร์ด้วย", "Sample of which menus each role sees. A real system must also enforce this on the server.", "演示各角色可见菜单；正式系统还需在服务器端校验权限。"),
  add: l("เพิ่มรายการ", "Add record", "新增记录"), search: l("ค้นหา", "Search", "搜索"), status: l("สถานะ", "Status", "状态"), all: l("ทุกสถานะ", "All statuses", "全部状态"),
  next: l("เปลี่ยนเป็น", "Move to", "改为"), empty: l("ไม่พบรายการ", "No records", "没有记录"), count: l("รายการ", "records", "条记录"),
  open: l("งานค้าง", "Open", "待处理"), upcoming: l("กำหนดการถัดไป", "Coming up", "近期日程"), nothing: l("ไม่มีกำหนดการ", "Nothing scheduled", "暂无日程"),
  dayItems: l("รายการวันที่", "Items on", "当日事项"), pickDay: l("เลือกวันที่มีตัวเลขเพื่อดูรายการ", "Pick a numbered day to see its items", "选择带数字的日期查看事项"),
  loading: l("กำลังโหลดข้อมูลตัวอย่าง", "Loading sample data", "正在加载示例数据"),
};

const R = {
  edit: l("แก้ไข", "Edit", "编辑"), del: l("ลบ", "Delete", "删除"), cancel: l("ยกเลิก", "Cancel", "取消"),
  delTitle: l("ยืนยันการลบ", "Confirm delete", "确认删除"), delNote: l("รายการนี้จะถูกลบออกจากข้อมูลตัวอย่าง กดรีเซ็ตเดโมเพื่อเริ่มใหม่ได้", "This removes the sample record. Reset demo restores the sample data.", "将删除该示例记录，可通过重置演示恢复。"),
  saved: l("บันทึกแล้ว (ข้อมูลตัวอย่างในเบราว์เซอร์นี้)", "Saved (sample data in this browser)", "已保存（仅本浏览器的示例数据）"),
  total: l("รวม", "Total", "合计"),
};

/** Phone footer labels for menus whose full name does not fit. */
const SHORT: Record<string, ReturnType<typeof l>> = {
  workorders: l("ใบสั่งงาน", "Jobs", "工单"), stock: l("คลัง", "Stock", "库存"), appointments: l("นัดหมาย", "Visits", "预约"),
  records: l("เวชระเบียน", "Records", "病历"), projects: l("งาน", "Jobs", "项目"), linguists: l("ผู้แปล", "Linguists", "译员"),
  bookings: l("การจอง", "Bookings", "预订"), rooms: l("ห้องพัก", "Rooms", "房态"), leads: l("ลีด", "Leads", "线索"),
  listings: l("ทรัพย์", "Listings", "房源"), orders: l("ออเดอร์", "Orders", "订单"), delivery: l("จัดส่ง", "Delivery", "配送"),
  kitchen: l("ครัว", "Kitchen", "后厨"), overview: l("ภาพรวม", "Home", "总览"), calendar: l("ปฏิทิน", "Calendar", "日历"),
};

const EVENT = "demo:screen";
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => { window.removeEventListener("popstate", cb); window.removeEventListener(EVENT, cb); };
};
const readScreen = () => new URLSearchParams(window.location.search).get("m") ?? "overview";
function go(screen: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("m", screen);
  window.history.pushState(window.history.state, "", url);
  window.dispatchEvent(new Event(EVENT));
  window.scrollTo({ top: 0 });
}

type Item = { id: string; label: string; icon: LucideIcon; off?: boolean };
type State = { rows: Rows; on: string[]; role: string; perms: Record<string, string[]> };

export function BizDashboard({ lang, site, board }: { lang: Lang; site: SiteId; board: React.ReactNode }) {
  const biz = BUSINESSES[site];
  const s = getSite(site);
  const screen = useSyncExternalStore(subscribe, readScreen, () => "overview");
  const { state, today, update, reset } = useDemoState<State>(`biz-${site}`, (day) => ({
    rows: seedRows(biz.modules, day), on: biz.modules.filter((m) => m.group === "addon").slice(0, 2).map((m) => m.id), role: "owner", perms: {},
  }));

  const role = biz.roles.find((r) => r.id === state?.role) ?? biz.roles[0];
  const allowedOf = (id: string) => {
    const r = biz.roles.find((x) => x.id === id)!;
    return r.modules === "*" ? "*" as const : state?.perms[id] ?? r.modules;
  };
  const allowed = allowedOf(role.id);
  const can = (id: string) => allowed === "*" || allowed.includes(id) || id === "overview" || id === "board";

  const item = (m: Module): Item => ({ id: m.id, label: m.title[lang], icon: ICONS[m.icon] ?? Puzzle, off: m.group === "addon" && !state?.on.includes(m.id) });
  const fixed: Record<string, Item> = {
    overview: { id: "overview", label: T.overview[lang], icon: LayoutDashboard },
    board: { id: "board", label: T.board[lang], icon: LayoutGrid },
    addons: { id: "addons", label: T.manage[lang], icon: Puzzle },
    roles: { id: "roles", label: T.roles[lang], icon: ShieldCheck },
  };
  const groups: { title: string; items: Item[] }[] = [
    { title: T.core[lang], items: [fixed.overview, fixed.board, ...biz.modules.filter((m) => m.group === "core" && can(m.id)).map(item)] },
    { title: T.addon[lang], items: biz.modules.filter((m) => m.group === "addon" && can(m.id)).map(item) },
    { title: T.settings[lang], items: role.id === "owner" ? [fixed.addons, fixed.roles] : [] },
  ].filter((g) => g.items.length);

  const current = biz.modules.find((m) => m.id === screen);
  const permitted = current ? can(current.id) : !["addons", "roles"].includes(screen) || role.id === "owner";
  const visible = biz.modules.filter((m) => can(m.id) && (m.group === "core" || state?.on.includes(m.id)));
  const toggle = (id: string) => update((d) => ({ ...d, on: d.on.includes(id) ? d.on.filter((x) => x !== id) : [...d.on, id] }));
  const setRows = (fn: (r: Rows) => Rows) => update((d) => ({ ...d, rows: fn(d.rows) }));

  const view = () => {
    if (!state) return <p role="status">{T.loading[lang]}</p>;
    if (!permitted) return <Panel title={T.noAccess[lang]}><span /></Panel>;
    if (screen === "board") return <><p {...stylex.props(st.note)}>{T.boardNote[lang]}</p><Embedded.Provider value>{board}</Embedded.Provider></>;
    if (screen === "addons") return (
      <div {...stylex.props(st.grid)}>
        {biz.modules.filter((m) => m.group === "addon").map((m) => {
          const on = state.on.includes(m.id);
          return (
            <article key={m.id} {...stylex.props(st.card)}>
              <div {...stylex.props(st.cardHead)}><strong>{m.title[lang]}</strong><button type="button" role="switch" aria-checked={on} aria-label={`${on ? T.turnOff[lang] : T.turnOn[lang]} ${m.title[lang]}`} onClick={() => toggle(m.id)} {...stylex.props(st.switch, on && st.switchOn)}><span {...stylex.props(st.knob, on && st.knobOn)} /></button></div>
              <p {...stylex.props(st.muted)}>{m.desc[lang]}</p>
              <button type="button" onClick={() => go(m.id)} {...stylex.props(st.btn)}>{m.title[lang]}<ArrowRight size={15} aria-hidden /></button>
            </article>
          );
        })}
      </div>
    );
    if (screen === "roles") return (
      <>
        <p {...stylex.props(st.note)}>{T.rolesNote[lang]}</p>
        {biz.roles.filter((r) => r.modules !== "*").map((r) => {
          const list = allowedOf(r.id) as string[];
          return (
            <Panel key={r.id} title={r.label[lang]}>
              <div {...stylex.props(st.checks)}>
                {biz.modules.map((m) => {
                  const on = list.includes(m.id);
                  return <button key={m.id} type="button" aria-pressed={on} onClick={() => update((d) => ({ ...d, perms: { ...d.perms, [r.id]: on ? list.filter((x) => x !== m.id) : [...list, m.id] } }))} {...stylex.props(st.btn, on && st.on)}>{on && <CircleCheck size={14} aria-hidden />}{m.title[lang]}</button>;
                })}
              </div>
            </Panel>
          );
        })}
      </>
    );
    if (!current) return <Overview lang={lang} modules={visible} rows={state.rows} today={today} />;
    if (current.group === "addon" && !state.on.includes(current.id)) return (
      <Panel title={current.title[lang]} note={current.desc[lang]}>
        <p {...stylex.props(st.muted)}>{T.offNote[lang]}</p>
        <button type="button" onClick={() => toggle(current.id)} {...stylex.props(st.btn, st.on)}>{T.turnOn[lang]}</button>
      </Panel>
    );
    return (
      <>
        {current.id === "calendar" && <CalendarView lang={lang} modules={visible} rows={state.rows} today={today} />}
        <Records key={current.id} lang={lang} m={current} modules={biz.modules} rows={state.rows} setRows={setRows} today={today} />
      </>
    );
  };

  const footer = biz.footer.filter(can).map((id) => {
    const found = fixed[id] ?? item(biz.modules.find((m) => m.id === id)!);
    return { ...found, label: SHORT[id]?.[lang] ?? found.label };
  });
  const title = current?.title[lang] ?? fixed[screen]?.label ?? T.overview[lang];

  return (
    <div {...stylex.props(st.root)}>
      <style>{`:root{${Object.entries(s.colors).map(([k, v]) => `--${k}:${v}`).join(";")}}`}</style>
      <header {...stylex.props(st.head)}>
        <Link href={pathOf(lang, site)} {...stylex.props(st.chip)}><ArrowLeft size={16} aria-hidden />{T.back[lang]}</Link>
        <div {...stylex.props(st.titles)}>
          <strong {...stylex.props(st.brand)}>{s.name[lang]}</strong>
          <span {...stylex.props(st.muted)}>{T.title[lang]}</span>
        </div>
        <div {...stylex.props(st.role)}>
          <Autocomplete inline lang={lang} label={T.role[lang]} value={role.id} onChange={(id) => update((d) => ({ ...d, role: id }))} options={biz.roles.map((r) => ({ value: r.id, label: r.label[lang] }))} />
        </div>
        <button type="button" onClick={reset} {...stylex.props(st.chip)}><RotateCcw size={16} aria-hidden />{T.reset[lang]}</button>
        <div {...stylex.props(st.langs)}>
          {LANGS.map((x) => <Link key={x} href={`${pathOf(x, site, "dashboard")}${screen === "overview" ? "" : `?m=${screen}`}`} aria-current={x === lang ? "true" : undefined} {...stylex.props(st.lang, x === lang && st.on)}>{LANG_LABEL[x]}</Link>)}
        </div>
      </header>
      <p {...stylex.props(st.demo)}>{T.demo[lang]}</p>
      <div {...stylex.props(st.body)}>
        <Rail label={T.menu[lang]} groups={groups} screen={screen} off={T.off[lang]} />
        <main key={screen} {...stylex.props(st.main)}>
          <div>
            <h1 {...stylex.props(st.h1)}>{title}</h1>
            {current && <p {...stylex.props(st.muted)}>{current.group === "core" ? T.core[lang] : T.addon[lang]} · {current.desc[lang]}</p>}
          </div>
          {view()}
        </main>
      </div>
      <FooterBar label={T.shortcuts[lang]} items={[...footer, { id: "menu", label: T.menu[lang], icon: MenuIcon }]} screen={screen} />
      <Dialog dialogKey="menu" lang={lang} title={T.menu[lang]}>
        <Groups groups={groups} screen={screen} off={T.off[lang]} onPick={(id) => { closeDialog(); go(id); }} />
      </Dialog>
    </div>
  );
}

type Groups = { title: string; items: Item[] }[];

function Groups({ groups, screen, off, onPick }: { groups: Groups; screen: string; off: string; onPick: (id: string) => void }) {
  return (
    <>
      {groups.map((g) => (
        <div key={g.title} {...stylex.props(st.group)}>
          <h2 {...stylex.props(st.groupTitle)}>{g.title}</h2>
          {g.items.map((i) => (
            <button key={i.id} type="button" data-screen={i.id} aria-current={i.id === screen ? "page" : undefined} onClick={() => onPick(i.id)} {...stylex.props(st.navItem, i.id === screen && st.navActive, i.off && st.dim)}>
              <i.icon size={17} aria-hidden /><span {...stylex.props(st.navLabel)}>{i.label}</span>{i.off && <span {...stylex.props(st.offTag)}>{off}</span>}
            </button>
          ))}
        </div>
      ))}
    </>
  );
}

/** Desktop side menu with a pill that slides to the active item. */
function Rail({ label, groups, screen, off }: { label: string; groups: Groups; screen: string; off: string }) {
  const ref = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ y: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-screen="${screen}"]`);
    setPill((p) => (el ? (p?.y === el.offsetTop && p.h === el.offsetHeight ? p : { y: el.offsetTop, h: el.offsetHeight }) : null));
  });
  return (
    <nav ref={ref} aria-label={label} {...stylex.props(st.rail)}>
      {pill && <span aria-hidden {...stylex.props(st.pill(`translateY(${pill.y}px)`, pill.h))} />}
      <Groups groups={groups} screen={screen} off={off} onPick={go} />
    </nav>
  );
}

/** Floating phone footer menu: hides while scrolling down, returns on scroll up. */
function FooterBar({ label, items, screen }: { label: string; items: Item[]; screen: string }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 80); last = y; }
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const found = items.findIndex((i) => i.id === screen);
  const at = found < 0 ? items.length - 1 : found;
  return (
    <nav aria-label={label} {...stylex.props(st.bar, hidden && st.barHidden)}>
      <span aria-hidden {...stylex.props(st.barPill(`calc(${at} * 100%)`, `calc((100% - 8px) / ${items.length})`))} />
      {items.map((i, n) => (
        <button key={i.id} type="button" aria-current={n === at ? "page" : undefined} onClick={() => (i.id === "menu" ? openDialog("menu") : go(i.id))} {...stylex.props(st.barItem, n === at && st.barOn)}>
          <i.icon size={19} aria-hidden /><span {...stylex.props(st.barLabel)}>{i.label}</span>
        </button>
      ))}
    </nav>
  );
}

function show(value: Value | undefined, type: string, lang: Lang) {
  const raw = text(value, lang);
  if (type === "money") return money(num(value), lang);
  if (type === "date") return formatDateTime(raw, DEFAULT_FORMAT.date[lang]) || raw;
  return raw;
}

const dated = (modules: Module[], rows: Rows, lang: Lang) => modules.flatMap((m) => {
  const key = m.fields.find((x) => x.type === "date")?.key;
  return key ? (rows[m.id] ?? []).map((r) => ({ id: r.id, date: text(r.v[key], lang), name: text(r.v[m.fields[0].key], lang), module: m, status: m.statuses[r.s] })) : [];
});

function DayList({ lang, items, empty }: { lang: Lang; items: ReturnType<typeof dated>; empty: string }) {
  if (!items.length) return <p {...stylex.props(st.muted)}>{empty}</p>;
  return (
    <ul {...stylex.props(st.list)}>
      {items.map((i) => (
        <li key={i.id}>
          <button type="button" onClick={() => go(i.module.id)} {...stylex.props(st.line)}>
            <span {...stylex.props(st.lineText)}><strong>{i.name}</strong><span {...stylex.props(st.muted)}>{i.module.title[lang]} · {show(i.date, "date", lang)}</span></span>
            <Pill tone={i.status.tone}>{i.status.label[lang]}</Pill>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Overview({ lang, modules, rows, today }: { lang: Lang; modules: Module[]; rows: Rows; today: string }) {
  const counted = modules.filter((m) => !["customers", "calendar"].includes(m.id));
  const soon = dated(modules, rows, lang).filter((i) => i.date >= today && i.status.tone !== "good").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 7);
  return (
    <>
      <Stats>
        {counted.slice(0, 8).map((m) => {
          const open = (rows[m.id] ?? []).filter((r) => m.statuses[r.s].tone !== "good" && m.statuses[r.s].tone !== "plain" || (r.s === 0 && m.statuses.length > 2)).length;
          return (
            <button key={m.id} type="button" onClick={() => go(m.id)} {...stylex.props(st.statBtn)}>
              <Stat label={m.title[lang]} value={open} note={`${T.open[lang]} / ${(rows[m.id] ?? []).length} ${T.count[lang]}`} />
            </button>
          );
        })}
      </Stats>
      <Panel title={T.upcoming[lang]}><DayList lang={lang} items={soon} empty={T.nothing[lang]} /></Panel>
    </>
  );
}

function CalendarView({ lang, modules, rows, today }: { lang: Lang; modules: Module[]; rows: Rows; today: string }) {
  const [day, setDay] = useState(today);
  const items = dated(modules, rows, lang);
  const marks: Record<string, string> = {};
  for (const i of items) marks[i.date] = String(Number(marks[i.date] ?? 0) + 1);
  return (
    <div {...stylex.props(st.split)}>
      <Panel title={T.pickDay[lang]}><Calendar lang={lang} value={day} onSelect={setDay} marks={marks} /></Panel>
      <Panel title={`${T.dayItems[lang]} ${show(day, "date", lang)}`}><DayList lang={lang} items={items.filter((i) => i.date === day)} empty={T.nothing[lang]} /></Panel>
    </div>
  );
}

function Records({ lang, m, modules, rows, setRows, today }: { lang: Lang; m: Module; modules: Module[]; rows: Rows; setRows: (fn: (r: Rows) => Rows) => void; today: string }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Row | null>(null);
  const [doomed, setDoomed] = useState<Row | null>(null);
  const key = `${editing ? "edit" : "add"}-${m.id}`;
  const delKey = `delete-${m.id}`;
  const all = rows[m.id] ?? [];
  const sum = m.fields.find((x) => x.type === "money");
  const nameOf = (r: Row) => show(r.v[m.fields[0].key], m.fields[0].type, lang);
  /** Form text of a stored value. Choices are keyed by their English text. */
  const draftOf = (r: Row, x: Module["fields"][number]) => text(r.v[x.key], x.type === "select" || x.type === "ref" ? "en" : lang);
  const openAdd = () => { setEditing(null); setDraft({}); openDialog(`add-${m.id}`); };
  const openEdit = (r: Row) => { setEditing(r); setDraft(Object.fromEntries(m.fields.map((x) => [x.key, draftOf(r, x)]))); openDialog(`edit-${m.id}`); };
  const list = (rows[m.id] ?? []).filter((r) => (status === "all" || String(r.s) === status)
    && m.fields.map((x) => show(r.v[x.key], x.type, lang)).join(" ").toLowerCase().includes(query.trim().toLowerCase()));

  /** Choices of a select or ref field. Value keys are the English text. */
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
    else { setRows((r) => addRow(r, m.id, v, m.auto?.(v) ?? 0)); setQuery(""); setStatus("all"); }
  };

  return (
    <>
      <div {...stylex.props(st.tools)}>
        <div {...stylex.props(st.searchBox)}>
          <Search size={16} aria-hidden {...stylex.props(st.searchIcon)} />
          <input type="search" aria-label={T.search[lang]} placeholder={T.search[lang]} value={query} onChange={(e) => setQuery(e.target.value)} {...stylex.props(st.search)} />
        </div>
        <div {...stylex.props(st.filter)}>
          <Autocomplete lang={lang} label={T.status[lang]} value={status} onChange={setStatus} options={[{ value: "all", label: T.all[lang] }, ...m.statuses.map((x, i) => ({ value: String(i), label: x.label[lang] }))]} />
        </div>
        <button type="button" onClick={openAdd} {...stylex.props(st.btn, st.on, st.addBtn)}><Plus size={16} aria-hidden />{T.add[lang]}</button>
      </div>
      <div {...stylex.props(st.checks)}>
        {m.statuses.map((x, i) => (
          <button key={x.label.en} type="button" aria-pressed={status === String(i)} onClick={() => setStatus(status === String(i) ? "all" : String(i))} {...stylex.props(st.btn, status === String(i) && st.on)}>{x.label[lang]} {all.filter((r) => r.s === i).length}</button>
        ))}
      </div>
      <p {...stylex.props(st.muted)} role="status">{list.length} {T.count[lang]}{sum && ` · ${R.total[lang]}${sum.label[lang]} ${money(list.reduce((n, r) => n + num(r.v[sum.key]), 0), lang)}`}</p>
      <div {...stylex.props(st.grid)}>
        {list.map((r) => {
          const flow = m.statuses[r.s];
          const to = m.auto ? undefined : m.statuses[r.s + 1];
          return (
            <article key={r.id} {...stylex.props(st.card)}>
              <div {...stylex.props(st.cardHead)}>
                <strong {...stylex.props(st.wrap)}>{show(r.v[m.fields[0].key], m.fields[0].type, lang)}</strong>
                <Pill tone={flow.tone}>{flow.label[lang]}</Pill>
              </div>
              <dl {...stylex.props(st.facts)}>
                {m.fields.slice(1).map((x) => (
                  <div key={x.key} {...stylex.props(st.fact)}><dt {...stylex.props(st.muted)}>{x.label[lang]}</dt><dd {...stylex.props(st.dd)}>{show(r.v[x.key], x.type, lang)}</dd></div>
                ))}
                {m.computed?.map((c) => (
                  <div key={c.label.en} {...stylex.props(st.fact)}><dt {...stylex.props(st.muted)}>{c.label[lang]}</dt><dd {...stylex.props(st.dd)}>{c.money ? money(c.value(r, rows), lang) : c.value(r, rows)}</dd></div>
                ))}
              </dl>
              <div {...stylex.props(st.checks)}>
                {to && <button type="button" data-next onClick={() => setRows((x) => advance(x, m, r.id))} {...stylex.props(st.btn)}>{T.next[lang]} {to.label[lang]}<ArrowRight size={15} aria-hidden /></button>}
                {m.actions?.filter((a) => a.when?.(r) ?? true).map((a) => <button key={a.id} type="button" data-action={a.id} onClick={() => setRows((x) => a.run(x, r))} {...stylex.props(st.btn)}>{a.label[lang]}</button>)}
                <button type="button" data-edit aria-label={`${R.edit[lang]} ${nameOf(r)}`} onClick={() => openEdit(r)} {...stylex.props(st.btn)}><Pencil size={15} aria-hidden />{R.edit[lang]}</button>
                <button type="button" data-delete aria-label={`${R.del[lang]} ${nameOf(r)}`} onClick={() => { setDoomed(r); openDialog(delKey); }} {...stylex.props(st.btn)}><Trash2 size={15} aria-hidden />{R.del[lang]}</button>
              </div>
            </article>
          );
        })}
      </div>
      {!list.length && <p {...stylex.props(st.muted)}>{T.empty[lang]}</p>}
      <FormDialog dialogKey={key} lang={lang} title={`${editing ? R.edit[lang] : T.add[lang]}: ${m.title[lang]}`} missing={bad} done={R.saved[lang]} onConfirm={save}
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
      <Dialog dialogKey={delKey} lang={lang} title={R.delTitle[lang]}>
        {doomed && (
          <>
            <p {...stylex.props(st.wrap)}><strong>{nameOf(doomed)}</strong></p>
            <p {...stylex.props(st.muted)}>{R.delNote[lang]}</p>
            <div {...stylex.props(st.checks)}>
              <button type="button" onClick={closeDialog} {...stylex.props(st.btn)}>{R.cancel[lang]}</button>
              <button type="button" data-confirm-delete onClick={() => { setRows((r) => removeRow(r, m.id, doomed.id)); setDoomed(null); closeDialog(); }} {...stylex.props(st.btn, st.danger)}><Trash2 size={15} aria-hidden />{R.del[lang]}</button>
            </div>
          </>
        )}
      </Dialog>
    </>
  );
}

const wide = "@media (min-width: 900px)";
const st = stylex.create({
  root: { backgroundColor: "var(--bg)", color: "var(--ink)", minHeight: "100dvh", paddingBottom: { default: 90, [wide]: 0 } },
  head: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, paddingBlock: 10, paddingInline: 16, backgroundColor: "var(--surface)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  titles: { display: "flex", flexDirection: "column", marginInlineEnd: "auto", minWidth: 0 },
  brand: { fontSize: 17 },
  role: { width: { default: "100%", [wide]: 290 }, order: { default: 5, [wide]: 0 } },
  chip: { display: "inline-flex", alignItems: "center", gap: 6, minHeight: 40, paddingInline: 12, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", fontSize: 13 },
  langs: { display: "flex", alignItems: "center", gap: 2 },
  lang: { display: "inline-flex", alignItems: "center", minHeight: 40, whiteSpace: "nowrap", fontSize: 13, paddingInline: 10, borderRadius: 999 },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  demo: { fontSize: 12, textAlign: "center", paddingBlock: 4, paddingInline: 16, backgroundColor: "var(--accent)", color: "#111" },
  body: { maxWidth: 1360, marginInline: "auto", padding: { default: 12, [wide]: 20 }, display: "grid", gap: 20, gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "240px minmax(0, 1fr)" }, alignItems: "start" },
  rail: { display: { default: "none", [wide]: "block" }, position: "sticky", top: 12, maxHeight: "calc(100dvh - 24px)", overflowY: "auto" },
  pill: (transform: string, height: number) => ({ position: "absolute", top: 0, insetInline: 0, height, transform, borderRadius: 10, backgroundColor: "var(--brand)", transition: "transform 280ms, height 280ms" }),
  group: { display: "flex", flexDirection: "column", gap: 2, marginBottom: 14 },
  groupTitle: { fontSize: 12, letterSpacing: "0.04em", color: "var(--muted)", paddingInline: 12, paddingBlock: 4 },
  navItem: { position: "relative", display: "flex", alignItems: "center", gap: 10, minHeight: 40, paddingInline: 12, borderWidth: 0, borderRadius: 10, backgroundColor: "transparent", color: "inherit", fontSize: 14, textAlign: "start", transition: "color 200ms" },
  navActive: { color: "var(--brandInk)", fontWeight: 700, backgroundColor: { default: "var(--brand)", [wide]: "transparent" } },
  navLabel: { minWidth: 0, flexGrow: 1 },
  offTag: { fontSize: 11, paddingInline: 6, borderRadius: 99, borderWidth: 1, borderStyle: "solid", borderColor: "currentColor" },
  dim: { opacity: 0.65 },
  main: { minWidth: 0, display: "grid", gap: 14, gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", animation: "rise 320ms both" },
  h1: { fontSize: 22 },
  muted: { fontSize: 13, color: "var(--muted)" },
  note: { fontSize: 13, padding: 10, borderRadius: 12, borderWidth: 1, borderStyle: "dashed", borderColor: "var(--line)" },
  grid: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", alignItems: "start" },
  split: { display: "grid", gap: 12, gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "360px minmax(0, 1fr)" }, alignItems: "start" },
  card: { display: "grid", gap: 10, padding: 14, minWidth: 0, borderRadius: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", animation: "rise 260ms both" },
  cardHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  wrap: { minWidth: 0, overflowWrap: "anywhere" },
  facts: { margin: 0, display: "grid", gap: 4 },
  fact: { display: "flex", justifyContent: "space-between", gap: 12 },
  dd: { margin: 0, fontSize: 14, textAlign: "end", minWidth: 0, overflowWrap: "anywhere" },
  checks: { display: "flex", flexWrap: "wrap", gap: 8 },
  btn: { display: "inline-flex", alignItems: "center", justifyContent: "center", justifySelf: "start", gap: 6, minHeight: 40, paddingInline: 14, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", fontSize: 14, fontWeight: 600, transform: { default: "none", ":active": "scale(0.96)" }, transition: "transform 150ms, background-color 200ms" },
  danger: { backgroundColor: "#c62828", borderColor: "#c62828", color: "#fff" },
  addBtn: { minHeight: 46, backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  tools: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end" },
  searchBox: { position: "relative", flexGrow: 1, flexBasis: 220, minWidth: 0 },
  searchIcon: { position: "absolute", insetInlineStart: 14, top: 15, color: "var(--muted)", pointerEvents: "none" },
  search: { width: "100%", minHeight: 46, paddingInlineStart: 40, paddingInlineEnd: 12, fontSize: 16, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" },
  filter: { flexBasis: 200, flexGrow: { default: 1, [wide]: 0 } },
  list: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6 },
  line: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: 10, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", textAlign: "start" },
  lineText: { display: "grid", minWidth: 0, overflowWrap: "anywhere" },
  statBtn: { display: "grid", padding: 0, borderWidth: 0, backgroundColor: "transparent", color: "inherit", textAlign: "start", minWidth: 0 },
  switch: { position: "relative", flexShrink: 0, width: 46, height: 26, borderRadius: 99, borderWidth: 0, backgroundColor: "var(--line)", transition: "background-color 200ms" },
  switchOn: { backgroundColor: "var(--brand)" },
  knob: { position: "absolute", top: 3, left: 3, width: 20, height: 20, borderRadius: 99, backgroundColor: "#fff", transition: "transform 200ms" },
  knobOn: { transform: "translateX(20px)" },
  bar: { display: { default: "flex", [wide]: "none" }, position: "fixed", zIndex: 30, left: 5, right: 5, bottom: "calc(env(safe-area-inset-bottom, 0px) + 5px)", padding: 4, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "color-mix(in srgb, var(--surface) 86%, transparent)", backdropFilter: "blur(14px)", boxShadow: "0 8px 28px rgba(0,0,0,0.18)", transition: "transform 280ms" },
  barHidden: { transform: "translateY(calc(100% + 12px))" },
  barPill: (x: string, width: string) => ({ position: "absolute", top: 4, bottom: 4, left: 4, width, transform: `translateX(${x})`, borderRadius: 999, backgroundColor: "var(--brand)", transition: "transform 300ms" }),
  barItem: { position: "relative", flex: "1 1 0", minWidth: 0, padding: 0, minHeight: 52, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, borderWidth: 0, backgroundColor: "transparent", color: "inherit" },
  barOn: { color: "var(--brandInk)" },
  barLabel: { fontSize: 11, lineHeight: 1.45, maxWidth: "100%", paddingInline: 2, textAlign: "center", overflow: "hidden", display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, overflowWrap: "anywhere" },
});
