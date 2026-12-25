"use client";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import {
  Lock, ArrowLeft, ArrowRight, Bed, Bell, BookOpen, Boxes, Briefcase, Building2, Calculator, CalendarDays, ChartColumn, ChefHat, CircleCheck,
  Clock, ClipboardList, CreditCard, DoorOpen, Factory, FileText, Flower2, Folder, Gift, Globe, Handshake, Image as ImageIcon,
  Languages, LayoutDashboard, LayoutGrid, Menu as MenuIcon, MessageCircle, Pencil, Percent, Phone, Plus, Printer, Puzzle, Receipt, RotateCcw,
  Search, ShieldCheck, ShoppingCart, Signature, Sparkles, Target, Ticket, Trash2, Truck, Users, Utensils, Wallet, Wrench, TriangleAlert, type LucideIcon,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Calendar } from "@/components/Calendar";
import { closeDialog, Dialog, FormDialog, openDialog, useDialogKey } from "@/components/Dialog";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { BUSINESSES } from "@/lib/dash";
import { image, logo } from "@/lib/dash/assets";
import { fontVariables } from "@/lib/dash/fonts";
import { THEMES, themeCss } from "@/lib/dash/theme";
import { addRow, advance, editRow, num, removeRow, same, seedRows, t, text, type Module, type Row, type Rows, type Value } from "@/lib/dash/types";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { LANGS, LANG_LABEL, l, money, type Lang } from "@/lib/i18n";
import { pathOf } from "@/lib/seo";
import { getSite, type SiteId } from "@/lib/sites";
import { HOMES } from "./homes";
import { Embedded } from "./DashFrame";
import { Panel, Pill } from "./kit";
import { Utilities, type Note } from "./Utilities";
import { Tip } from "./widgets";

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
  utils: l("เครื่องมือ", "Utilities", "实用工具"), notify: l("แจ้งเตือน", "Notifications", "通知"), find: l("ค้นหาทั้งระบบ", "Search everything", "全局搜索"),
  more: l("เพิ่มเติม", "More", "更多"), due: l("ครบกำหนดหรือเลยกำหนด", "Due or overdue", "到期或逾期"),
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
type State = { rows: Rows; on: string[]; role: string; perms: Record<string, string[]>; notes?: Note[]; switched?: boolean };

export function BizDashboard({ lang, site, board }: { lang: Lang; site: SiteId; board: React.ReactNode }) {
  const biz = BUSINESSES[site];
  const s = getSite(site);
  const screen = useSyncExternalStore(subscribe, readScreen, () => "overview");
  const { state, today, update, reset } = useDemoState<State>(`biz2-${site}`, (day) => ({
    rows: seedRows(biz.modules, day), on: biz.modules.filter((m) => m.group === "addon").slice(0, 2).map((m) => m.id), role: "owner", perms: {},
  }));

  const role = biz.roles.find((r) => r.id === state?.role) ?? biz.roles[0];
  const allowedOf = (id: string) => {
    const r = biz.roles.find((x) => x.id === id)!;
    return r.modules === "*" ? "*" as const : state?.perms[id] ?? r.modules;
  };
  const allowed = allowedOf(role.id);
  const can = (id: string) => allowed === "*" || allowed.includes(id) || id === "overview" || id === "board" || id === "utils";

  const item = (m: Module): Item => ({ id: m.id, label: m.title[lang], icon: ICONS[m.icon] ?? Puzzle, off: m.group === "addon" && !state?.on.includes(m.id) });
  const fixed: Record<string, Item> = {
    overview: { id: "overview", label: T.overview[lang], icon: LayoutDashboard },
    board: { id: "board", label: T.board[lang], icon: LayoutGrid },
    addons: { id: "addons", label: T.manage[lang], icon: Puzzle },
    roles: { id: "roles", label: T.roles[lang], icon: ShieldCheck },
    utils: { id: "utils", label: T.utils[lang], icon: Wrench },
  };
  const groups: { title: string; items: Item[] }[] = [
    { title: T.core[lang], items: [fixed.overview, fixed.board, ...biz.modules.filter((m) => m.group === "core" && can(m.id)).map(item)] },
    { title: T.addon[lang], items: biz.modules.filter((m) => m.group === "addon" && can(m.id)).map(item) },
    { title: T.settings[lang], items: role.id === "owner" ? [fixed.utils, fixed.addons, fixed.roles] : [fixed.utils] },
  ].filter((g) => g.items.length);

  const current = biz.modules.find((m) => m.id === screen);
  const permitted = current ? can(current.id) : !["addons", "roles"].includes(screen) || role.id === "owner";
  const visible = biz.modules.filter((m) => can(m.id) && (m.group === "core" || state?.on.includes(m.id)));
  const toggle = (id: string) => update((d) => ({ ...d, on: d.on.includes(id) ? d.on.filter((x) => x !== id) : [...d.on, id] }));
  const setRows = (fn: (r: Rows) => Rows) => update((d) => ({ ...d, rows: fn(d.rows) }));

  const add = (id: string) => { go(id); openDialog(`add-${id}`); };
  const everything = state ? dated(visible, state.rows, lang) : [];
  const due = everything.filter((i) => i.date <= today && i.status.tone !== "good").sort((a, b) => a.date.localeCompare(b.date));
  const marks: Record<string, string> = {};
  for (const i of everything) marks[i.date] = String(Number(marks[i.date] ?? 0) + 1);
  const theme = THEMES[site];
  // Theme variables live on :root and portals sit in <body>, so the font variables must be on <html> too.
  useLayoutEffect(() => {
    const names = fontVariables.split(" ").filter(Boolean);
    document.documentElement.classList.add(...names);
    return () => document.documentElement.classList.remove(...names);
  }, []);
  const mark = logo(site);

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
    if (screen === "utils") return <Utilities lang={lang} site={site} today={today} modules={visible} rows={state.rows} notes={state.notes ?? []} setNotes={(notes) => update((d) => ({ ...d, notes }))} setRows={setRows}
      dark={theme.dark !== Boolean(state.switched)} toggleDark={() => update((d) => ({ ...d, switched: !d.switched }))} onSearch={() => openDialog("search")} onNotify={() => openDialog("notify")} />;
    if (!current) {
      const Home = HOMES[site];
      const soon = everything.filter((i) => i.date >= today && i.status.tone !== "good").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 7);
      return <Home lang={lang} site={site} name={s.name[lang]} today={today} rows={state.rows} modules={biz.modules} visible={visible} on={state.on} go={go} add={add} can={(id) => can(id) && biz.modules.some((m) => m.id === id)} toggle={toggle} marks={marks}
        upcoming={<DayList lang={lang} items={soon} empty={T.nothing[lang]} />} dayList={(day) => <DayList lang={lang} items={everything.filter((i) => i.date === day)} empty={T.nothing[lang]} />} />;
    }
    if (current.group === "addon" && !state.on.includes(current.id)) return (
      <Panel title={current.title[lang]} note={current.desc[lang]}>
        <p {...stylex.props(st.muted)}>{T.offNote[lang]}</p>
        <button type="button" onClick={() => toggle(current.id)} {...stylex.props(st.btn, st.on)}>{T.turnOn[lang]}</button>
      </Panel>
    );
    return (
      <>
        {current.id === "calendar" && <CalendarView lang={lang} modules={visible} rows={state.rows} today={today} />}
        <Records key={current.id} site={site} lang={lang} m={current} modules={biz.modules} rows={state.rows} setRows={setRows} today={today} />
      </>
    );
  };

  const footer = biz.footer.filter(can).map((id) => {
    const found = fixed[id] ?? item(biz.modules.find((m) => m.id === id)!);
    return { ...found, label: SHORT[id]?.[lang] ?? found.label };
  });
  const title = current?.title[lang] ?? fixed[screen]?.label ?? T.overview[lang];

  const brand = (
    <Link href={pathOf(lang, site)} {...stylex.props(st.logo)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {mark ? <img src={mark} alt="" width={36} height={36} {...stylex.props(st.logoImg)} /> : <span aria-hidden {...stylex.props(st.monogram, site === "industrial" && st.notch)}>{s.name.en.slice(0, 1)}</span>}
      <strong {...stylex.props(st.logoName, theme.nav === "rail" && st.srOnly)}>{s.name[lang]}</strong>
    </Link>
  );
  const top = theme.nav === "top";

  return (
    <div className={fontVariables} {...stylex.props(st.root)}>
      <style>{themeCss(site, Boolean(state?.switched))}</style>
      {top && <TopNav label={T.menu[lang]} brand={brand} groups={groups} screen={screen} more={T.more[lang]} />}
      <div {...stylex.props(st.frame, theme.nav === "side" && st.frameSide, theme.nav === "rail" && st.frameRail)}>
        {!top && <Rail label={T.menu[lang]} brand={brand} groups={groups} screen={screen} off={T.off[lang]} icons={theme.nav === "rail"} />}
        <div {...stylex.props(st.column)}>
          <header {...stylex.props(st.head, top && st.headUnder)}>
            {mark && <div {...stylex.props(st.mobileBrand)}><img src={mark} alt="" width={32} height={32} {...stylex.props(st.logoImg)} /></div>}
            <div {...stylex.props(st.titles)}>
              <h1 {...stylex.props(st.h1)}>{title}</h1>
              <span {...stylex.props(st.muted)}>{today ? formatDateTime(today, DEFAULT_FORMAT.date[lang]) : ""} · {s.name[lang]}</span>
            </div>
            <div {...stylex.props(st.role)}>
              <Autocomplete inline lang={lang} label={T.role[lang]} value={role.id} onChange={(id) => update((d) => ({ ...d, role: id }))} options={biz.roles.map((r) => ({ value: r.id, label: r.label[lang] }))} />
            </div>
            <div {...stylex.props(st.langs)}>
              {LANGS.map((x) => <Link key={x} href={`${pathOf(x, site, "dashboard")}${screen === "overview" ? "" : `?m=${screen}`}`} aria-current={x === lang ? "true" : undefined} {...stylex.props(st.lang, x === lang && st.on)}>{LANG_LABEL[x]}</Link>)}
            </div>
            <span {...stylex.props(st.headTools)}>
            <Tip label={T.utils[lang]} onClick={() => go("utils")} data-utils><Wrench size={18} aria-hidden /></Tip>
            <Tip label={`${T.notify[lang]} ${due.length}`} onClick={() => openDialog("notify")} data-notify><Bell size={18} aria-hidden />{due.length > 0 && <span {...stylex.props(st.badge)}>{due.length}</span>}</Tip>
            </span>
            <span {...stylex.props(st.deskOnly)}>
            <Tip label={T.back[lang]} onClick={() => window.location.assign(`${process.env.PAGES_BASE_PATH_PUBLIC ?? ""}${pathOf(lang, site)}`)}><ArrowLeft size={18} aria-hidden /></Tip>
            <Tip label={T.reset[lang]} onClick={reset} data-reset><RotateCcw size={18} aria-hidden /></Tip>
            </span>
          </header>
          <p {...stylex.props(st.demo)}>{T.demo[lang]}</p>
          <main key={screen} {...stylex.props(st.main)}>
            {current && <p {...stylex.props(st.muted)}>{current.group === "core" ? T.core[lang] : T.addon[lang]} · {current.desc[lang]}</p>}
            {view()}
          </main>
        </div>
      </div>
      <FooterBar label={T.shortcuts[lang]} items={[...footer, { id: "menu", label: T.menu[lang], icon: MenuIcon }]} screen={screen} />
      <Drawer title={T.menu[lang]} close={R.cancel[lang]}>
        <Groups groups={groups} screen={screen} off={T.off[lang]} onPick={(id) => { closeDialog(); go(id); }} />
        <Link href={pathOf(lang, site)} {...stylex.props(st.btn)}><ArrowLeft size={16} aria-hidden />{T.back[lang]}</Link>
        <button type="button" data-reset-menu onClick={() => { closeDialog(); reset(); }} {...stylex.props(st.btn)}><RotateCcw size={16} aria-hidden />{T.reset[lang]}</button>
      </Drawer>
      <Dialog dialogKey="notify" lang={lang} title={`${T.notify[lang]} · ${T.due[lang]}`}>
        <DayList lang={lang} items={due} empty={T.nothing[lang]} />
      </Dialog>
      <SearchDialog lang={lang} modules={visible} rows={state?.rows ?? {}} />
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
              <i.icon size={17} aria-hidden /><span {...stylex.props(st.navLabel)}>{i.label}</span>{i.off && <span title={off} {...stylex.props(st.offTag)}><Lock size={13} role="img" aria-label={off} /></span>}
            </button>
          ))}
        </div>
      ))}
    </>
  );
}

/** Full-height side menu (or icon rail) with a pill that slides to the active item. */
function Rail({ label, brand, groups, screen, off, icons }: { label: string; brand: React.ReactNode; groups: Groups; screen: string; off: string; icons: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ y: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-screen="${screen}"]`);
    setPill((p) => (el ? (p?.y === el.offsetTop && p.h === el.offsetHeight ? p : { y: el.offsetTop, h: el.offsetHeight }) : null));
  });
  return (
    <nav aria-label={label} {...stylex.props(st.rail)}>
      {brand}
      <div ref={ref} {...stylex.props(st.railList)}>
        {pill && <span aria-hidden {...stylex.props(st.pill(`translateY(${pill.y}px)`, pill.h))} />}
        {icons ? groups.flatMap((g) => g.items).map((i) => (
          <Tip key={i.id} label={i.off ? `${i.label} (${off})` : i.label} onClick={() => go(i.id)} data-screen={i.id} active={i.id === screen}><i.icon size={20} aria-hidden /></Tip>
        )) : <Groups groups={groups} screen={screen} off={off} onPick={go} />}
      </div>
    </nav>
  );
}

/** Sticky top menu: core screens in a row, everything else in the drawer. */
function TopNav({ label, brand, groups, screen, more }: { label: string; brand: React.ReactNode; groups: Groups; screen: string; more: string }) {
  return (
    <nav aria-label={label} {...stylex.props(st.topnav)}>
      {brand}
      <div {...stylex.props(st.topItems)}>
        {groups[0].items.map((i) => (
          <button key={i.id} type="button" data-screen={i.id} aria-current={i.id === screen ? "page" : undefined} onClick={() => go(i.id)} {...stylex.props(st.topItem, i.id === screen && st.topActive)}><i.icon size={16} aria-hidden />{i.label}</button>
        ))}
      </div>
      <button type="button" data-more onClick={() => openDialog("menu")} {...stylex.props(st.topItem)}><MenuIcon size={18} aria-hidden />{more}</button>
    </nav>
  );
}

/** Left drawer. A native modal dialog, so focus stays inside and Esc closes it. */
function Drawer({ title, close, children }: { title: string; close: string; children: React.ReactNode }) {
  const open = useDialogKey() === "menu";
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); closeDialog(); }} onClick={(e) => { if (e.target === ref.current) closeDialog(); }} {...stylex.props(st.drawer)}>
      <div {...stylex.props(st.drawerBody)}>
        <button type="button" onClick={closeDialog} {...stylex.props(st.btn)}>{close}</button>
        {open && children}
      </div>
    </dialog>
  );
}

function SearchDialog({ lang, modules, rows }: { lang: Lang; modules: Module[]; rows: Rows }) {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openDialog("search"); } };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  const q = query.trim().toLowerCase();
  const found = q ? modules.flatMap((m) => (rows[m.id] ?? []).filter((r) => m.fields.map((x) => show(r.v[x.key], x.type, lang)).join(" ").toLowerCase().includes(q)).map((r) => ({ m, r }))).slice(0, 12) : [];
  return (
    <Dialog dialogKey="search" lang={lang} title={T.find[lang]}>
      <input type="search" autoFocus aria-label={T.find[lang]} value={query} onChange={(e) => setQuery(e.target.value)} {...stylex.props(st.search)} />
      <ul {...stylex.props(st.list)}>
        {found.map(({ m, r }) => (
          <li key={r.id}><button type="button" onClick={() => { closeDialog(); go(m.id); }} {...stylex.props(st.line)}><span {...stylex.props(st.lineText)}><strong>{show(r.v[m.fields[0].key], m.fields[0].type, lang)}</strong><span {...stylex.props(st.muted)}>{m.title[lang]}</span></span></button></li>
        ))}
      </ul>
      {q && !found.length && <p {...stylex.props(st.muted)}>{T.empty[lang]}</p>}
    </Dialog>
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

function CalendarView({ lang, modules, rows, today }: { lang: Lang; modules: Module[]; rows: Rows; today: string }) {
  const [day, setDay] = useState(today);
  const items = dated(modules, rows, lang);
  const marks: Record<string, string> = {};
  for (const i of items) marks[i.date] = String(Number(marks[i.date] ?? 0) + 1);
  return (
    <div {...stylex.props(st.split)}>
      <Panel title={T.pickDay[lang]}><div {...stylex.props(st.cal)}><Calendar lang={lang} value={day} onSelect={setDay} marks={marks} /></div></Panel>
      <Panel title={`${T.dayItems[lang]} ${show(day, "date", lang)}`}><DayList lang={lang} items={items.filter((i) => i.date === day)} empty={T.nothing[lang]} /></Panel>
    </div>
  );
}

function Records({ site, lang, m, modules, rows, setRows, today }: { site: SiteId; lang: Lang; m: Module; modules: Module[]; rows: Rows; setRows: (fn: (r: Rows) => Rows) => void; today: string }) {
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
                <Tip label={`${R.edit[lang]} ${nameOf(r)}`} onClick={() => openEdit(r)} data-edit><Pencil size={16} aria-hidden /></Tip>
                <Tip label={`${R.del[lang]} ${nameOf(r)}`} onClick={() => { setDoomed(r); openDialog(delKey); }} data-delete><Trash2 size={16} aria-hidden /></Tip>
              </div>
            </article>
          );
        })}
      </div>
      {!list.length && (
        <div {...stylex.props(st.empty)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {image(site, "dashboard-empty") && <img src={image(site, "dashboard-empty")!} alt="" width={240} height={180} {...stylex.props(st.emptyImg)} />}
          <strong>{T.empty[lang]}</strong>
          <button type="button" onClick={openAdd} {...stylex.props(st.btn, st.on)}><Plus size={16} aria-hidden />{T.add[lang]}</button>
        </div>
      )}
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

const wide = "@media (min-width: 861px)";
const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } });
const st = stylex.create({
  root: { backgroundColor: "var(--bg)", color: "var(--ink)", minHeight: "100dvh", paddingBottom: { default: 96, [wide]: 0 } },
  frame: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)" },
  frameSide: { gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "248px minmax(0, 1fr)" } },
  frameRail: { gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "84px minmax(0, 1fr)" } },
  column: { minWidth: 0 },
  head: { position: "sticky", top: 0, zIndex: 20, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, paddingBlock: 8, paddingInline: { default: 12, [wide]: 20 }, backgroundColor: "var(--surface)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  headUnder: { top: { default: 0, [wide]: 62 }, zIndex: 19 },
  mobileBrand: { display: { default: "flex", [wide]: "none" } },
  titles: { display: "grid", flex: "1 1 160px", minWidth: 0 },
  h1: { fontSize: { default: 18, [wide]: 21 } },
  role: { width: { default: "auto", [wide]: 230 }, flex: { default: "1 1 180px", [wide]: "0 0 auto" }, minWidth: 0, order: { default: 5, [wide]: 0 } },
  headTools: { display: "flex", gap: 8, order: { default: 6, [wide]: 0 } },
  deskOnly: { display: { default: "none", [wide]: "flex" }, gap: 8 },
  langs: { display: "flex", alignItems: "center", gap: 2 },
  lang: { display: "inline-flex", alignItems: "center", minHeight: 40, whiteSpace: "nowrap", fontSize: 13, paddingInline: 10, borderRadius: "var(--radius-sm)" },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  badge: { position: "absolute", top: -5, insetInlineEnd: -5, minWidth: 18, paddingInline: 4, borderRadius: 99, fontSize: 11, fontWeight: 700, lineHeight: "18px", backgroundColor: "#b3261e", color: "#fff" },
  demo: { fontSize: 12, textAlign: "center", paddingBlock: 3, paddingInline: 16, backgroundColor: "color-mix(in srgb, var(--accent) 22%, var(--surface))" },
  logo: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, minHeight: 44, flexShrink: 0 },
  logoImg: { width: 36, height: 36, objectFit: "contain", borderRadius: "var(--radius-sm)" },
  logoName: { fontSize: 15, lineHeight: 1.4 },
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" },
  monogram: { display: "grid", placeItems: "center", flexShrink: 0, width: 36, height: 36, borderRadius: "var(--radius-sm)", fontWeight: 800, backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  notch: { clipPath: "polygon(0 0, 70% 0, 100% 30%, 100% 100%, 0 100%)" },
  rail: { display: { default: "none", [wide]: "flex" }, flexDirection: "column", gap: 12, position: "sticky", top: 0, height: "100dvh", overflowY: "auto", overscrollBehavior: "contain", padding: 12, backgroundColor: "var(--navBg)", color: "var(--navInk)", borderInlineEndWidth: 1, borderInlineEndStyle: "solid", borderInlineEndColor: "var(--line)" },
  railList: { position: "relative", display: "flex", flexDirection: "column", gap: 2 },
  pill: (transform: string, height: number) => ({ position: "absolute", top: 0, insetInline: 0, height, transform, borderRadius: "var(--radius-sm)", backgroundColor: "var(--brand)", transition: "transform 350ms cubic-bezier(0.3,0.8,0.3,1), height 350ms" }),
  topnav: { display: { default: "none", [wide]: "flex" }, position: "sticky", top: 0, zIndex: 20, height: 62, alignItems: "center", gap: 14, paddingInline: 20, backgroundColor: "var(--navBg)", color: "var(--navInk)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  topItems: { display: "flex", flex: "1 1 0", minWidth: 0, gap: 4, overflowX: "auto", scrollbarWidth: "none" },
  topItem: { display: "inline-flex", alignItems: "center", gap: 6, flexShrink: 0, minHeight: 40, paddingInline: 12, fontSize: 14, color: "inherit", backgroundColor: "transparent", borderWidth: 0, borderBottomWidth: 3, borderStyle: "solid", borderColor: "transparent", borderRadius: "var(--radius-sm)", transition: "border-color 250ms, background-color 250ms" },
  topActive: { borderBottomColor: "var(--brand)", backgroundColor: "color-mix(in srgb, var(--brand) 12%, transparent)", fontWeight: 700 },
  drawer: { position: "fixed", insetBlock: 0, left: 0, right: "auto", margin: 0, width: "min(300px, 84vw)", height: "100dvh", maxHeight: "100dvh", padding: 0, borderWidth: 0, overflowY: "auto", overscrollBehavior: "contain", backgroundColor: "var(--surface)", color: "var(--ink)", animationName: stylex.keyframes({ from: { transform: "translateX(-100%)" }, to: { transform: "none" } }), animationDuration: "350ms", "::backdrop": { backgroundColor: "rgba(8,10,14,0.55)" } },
  drawerBody: { display: "flex", flexDirection: "column", gap: 10, padding: 14 },
  group: { display: "flex", flexDirection: "column", gap: 2, marginBottom: 12 },
  groupTitle: { fontSize: 12, letterSpacing: "0.04em", opacity: 0.65, paddingInline: 12, paddingBlock: 4 },
  navItem: { position: "relative", display: "flex", alignItems: "center", gap: 10, minHeight: 40, paddingInline: 12, borderWidth: 0, borderRadius: "var(--radius-sm)", backgroundColor: "transparent", color: "inherit", fontSize: 14, textAlign: "start", transition: "color 200ms" },
  navActive: { color: "var(--brandInk)", fontWeight: 700, backgroundColor: { default: "var(--brand)", [wide]: "transparent" } },
  navLabel: { minWidth: 0, flexGrow: 1 },
  offTag: { display: "inline-flex", flexShrink: 0 },
  dim: { opacity: 0.65 },
  main: { minWidth: 0, display: "grid", gap: 14, gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", padding: { default: 12, [wide]: 20 }, maxWidth: 1360, marginInline: "auto", animationName: rise, animationDuration: "600ms", animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)", animationFillMode: "backwards" },
  cal: { width: "100%", maxWidth: 380, marginInline: "auto" },
  empty: { display: "grid", justifyItems: "center", gap: 10, padding: 24, textAlign: "center" },
  emptyImg: { width: 240, height: "auto", borderRadius: "var(--radius)" },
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
  switch: { position: "relative", flexShrink: 0, width: 46, height: 26, borderRadius: 99, borderWidth: 0, backgroundColor: "var(--line)", transition: "background-color 200ms" },
  switchOn: { backgroundColor: "var(--brand)" },
  knob: { position: "absolute", top: 3, left: 3, width: 20, height: 20, borderRadius: 99, backgroundColor: "#fff", transition: "transform 200ms" },
  knobOn: { transform: "translateX(20px)" },
  bar: { display: { default: "flex", [wide]: "none" }, position: "fixed", zIndex: 20, left: 5, right: 5, bottom: "calc(env(safe-area-inset-bottom, 0px) + 5px)", padding: 4, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "color-mix(in srgb, var(--surface) 86%, transparent)", backdropFilter: "blur(14px)", boxShadow: "0 8px 28px rgba(0,0,0,0.18)", transition: "transform 280ms" },
  barHidden: { transform: "translateY(calc(100% + 12px))" },
  barPill: (x: string, width: string) => ({ position: "absolute", top: 4, bottom: 4, left: 4, width, transform: `translateX(${x})`, borderRadius: 999, backgroundColor: "var(--brand)", transition: "transform 300ms" }),
  barItem: { position: "relative", flex: "1 1 0", minWidth: 0, padding: 0, minHeight: 52, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, borderWidth: 0, backgroundColor: "transparent", color: "inherit" },
  barOn: { color: "var(--brandInk)" },
  barLabel: { fontSize: 11, lineHeight: 1.45, maxWidth: "100%", paddingInline: 2, textAlign: "center", overflow: "hidden", display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, overflowWrap: "anywhere" },
});
