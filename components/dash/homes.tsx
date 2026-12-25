"use client";
/** The first screen of each business. Each one has its own composition; all figures come from the demo records. */
import * as stylex from "@stylexjs/stylex";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Calendar } from "@/components/Calendar";
import { Autocomplete } from "@/components/fields";
import { jobCost } from "@/lib/dash/biz/industrial";
import { image, namedImage } from "@/lib/dash/assets";
import { num, same, t, text, type Module, type Row, type Rows } from "@/lib/dash/types";
import { addDays, DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { l, money, type L, type Lang } from "@/lib/i18n";
import type { SiteId } from "@/lib/sites";
import { Panel, Pill } from "./kit";
import { Kpis, Ring, Tip, type Kpi } from "./widgets";
import { BedDouble, Info } from "lucide-react";

export type HomeProps = {
  lang: Lang; site: SiteId; name: string; today: string; rows: Rows; modules: Module[]; visible: Module[]; on: string[];
  go: (screen: string) => void; add: (moduleId: string, extra?: { prefill?: Record<string, string> }) => void;
  open: (moduleId: string, rowId: string) => void; list: (title: string, moduleId: string, ids: string[]) => void; can: (id: string) => boolean; toggle: (id: string) => void;
  upcoming: React.ReactNode; dayList: (day: string) => React.ReactNode; marks: Record<string, string>;
};

const cash = (lang: Lang) => (n: number) => money(n, lang);
const tx = (s: string) => t(s);
const when = (v: string, lang: Lang) => formatDateTime(v, DEFAULT_FORMAT.date[lang]) || v;

/** Shortcuts to the helpers every home needs. */
function use(p: HomeProps) {
  const m = (id: string) => p.modules.find((x) => x.id === id)!;
  const list = (id: string) => (p.can(id) ? p.rows[id] ?? [] : []);
  const s = (v: Row["v"][string] | undefined) => text(v, p.lang);
  const tr = (x: string | L) => (typeof x === "string" ? tx(x)[p.lang] : x[p.lang]);
  const status = (id: string, r: Row) => m(id).statuses[r.s];
  const pill = (id: string, r: Row) => <Pill tone={status(id, r).tone}>{status(id, r).label[p.lang]}</Pill>;
  const sum = (rows: Row[], key: string) => rows.reduce((a, r) => a + num(r.v[key]), 0);
  return { m, list, s, tr, status, pill, sum };
}

function Hero({ p, title, note, action, look }: { p: HomeProps; title: string; note: string; action: { label: string; module: string }; look: "split" | "banner" | "soft" | "dark" | "bar" }) {
  const src = image(p.site, "dashboard-head") ?? image(p.site, "banner") ?? image(p.site, "hero");
  return (
    <section {...stylex.props(s.hero, look === "banner" && s.heroBanner, look === "soft" && s.heroSoft, look === "dark" && s.heroDark, look === "bar" && s.heroBar, !src && s.heroSolo)}>
      <div {...stylex.props(s.heroText)}>
        <h2 {...stylex.props(s.heroTitle)}>{title}</h2>
        <p {...stylex.props(s.heroNote)}>{note}</p>
        {p.can(action.module) && <button type="button" data-home-add onClick={() => p.add(action.module)} {...stylex.props(s.primary)}><Plus size={17} aria-hidden />{action.label}</button>}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt={title} width={1600} height={560} fetchPriority="high" {...stylex.props(s.heroImg, look === "banner" && s.heroImgBehind, look === "soft" && s.heroArch)} />}
    </section>
  );
}

function Box({ p, title, to, children, span }: { p: HomeProps; title: string; to?: string; children: React.ReactNode; span?: boolean }) {
  if (to && !p.can(to)) return null;
  return (
    <div {...stylex.props(s.box, span && s.span)}>
      <Panel title={title} action={to ? <button type="button" onClick={() => p.go(to)} {...stylex.props(s.link)}>{l("ดูทั้งหมด", "View all", "查看全部")[p.lang]}</button> : undefined}>{children}</Panel>
    </div>
  );
}

function CalendarBox({ p, title, wide }: { p: HomeProps; title: string; wide?: boolean }) {
  const [day, setDay] = useState(p.today);
  return (
    <Box p={p} title={title} to="calendar" span={wide}>
      <div {...stylex.props(wide ? s.calWide : s.calStack)}>
        <div {...stylex.props(s.cal)}><Calendar lang={p.lang} value={day} onSelect={setDay} marks={p.marks} /></div>
        <div {...stylex.props(s.dayCol)}>
          <strong>{when(day, p.lang)}</strong>
          {p.dayList(day)}
        </div>
      </div>
    </Box>
  );
}

function AddOns({ p }: { p: HomeProps }) {
  const list = p.modules.filter((m) => m.group === "addon" && p.can(m.id));
  if (!list.length) return null;
  return (
    <Box p={p} title={l("ระบบเสริม", "Add-ons", "扩展功能")[p.lang]} span>
      <ul {...stylex.props(s.addons)}>
        {list.map((m) => {
          const on = p.on.includes(m.id);
          return (
            <li key={m.id} {...stylex.props(s.addon)}>
              <button type="button" onClick={() => p.go(m.id)} {...stylex.props(s.addonName)}>{m.title[p.lang]}</button>
              <Tip label={m.desc[p.lang]}><Info size={17} aria-hidden /></Tip>
              <button type="button" role="switch" aria-checked={on} aria-label={m.title[p.lang]} onClick={() => p.toggle(m.id)} {...stylex.props(s.switch, on && s.switchOn)}><span {...stylex.props(s.knob, on && s.knobOn)} /></button>
            </li>
          );
        })}
      </ul>
    </Box>
  );
}

const Items = ({ children }: { children: React.ReactNode }) => <ul {...stylex.props(s.items)}>{children}</ul>;
function Line({ main, sub, end, onClick, thumb }: { main: React.ReactNode; sub?: React.ReactNode; end?: React.ReactNode; onClick?: () => void; thumb?: string | null }) {
  return (
    <li>
      <button type="button" onClick={onClick} {...stylex.props(s.line)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {thumb && <img src={thumb} alt={typeof main === "string" ? main : ""} width={48} height={48} loading="lazy" {...stylex.props(s.thumb)} />}
        <span {...stylex.props(s.lineText)}><strong>{main}</strong>{sub && <span {...stylex.props(s.small)}>{sub}</span>}</span>
        {end}
      </button>
    </li>
  );
}
function Meter({ label, value, max, note, tone, onClick }: { label: string; value: number; max: number; note: string; tone?: "bad" | "warn"; onClick: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} {...stylex.props(s.plain, s.meter)}>
      <span {...stylex.props(s.meterHead)}><span>{label}</span><strong {...stylex.props(tone === "bad" && s.badInk)}>{note}</strong></span>
      <span aria-hidden {...stylex.props(s.track)}><span {...stylex.props(s.fill(`${max ? Math.min(100, (Math.max(0, value) / max) * 100) : 0}%`), tone === "bad" && s.fillBad, tone === "warn" && s.fillWarn)} /></span>
      </button>
    </li>
  );
}

function Industrial(p: HomeProps) {
  const { list, s: v, tr, sum, pill, m } = use(p);
  const wos = list("workorders"), quotes = list("quotes"), stock = list("stock");
  const open = wos.filter((r) => r.s < 3);
  const low = stock.filter((r) => r.s === 1);
  const lanes = p.can("workorders") ? [
    { title: tr("เสนอราคา|Quoted|已报价"), cards: quotes.filter((r) => r.s === 1), to: "quotes" },
    ...m("workorders").statuses.map((st, i) => ({ title: st.label[p.lang], cards: wos.filter((r) => r.s === i), to: "workorders" })),
  ] : [];
  return (
    <>
      <div {...stylex.props(s.hazard)} aria-hidden />
      <Hero p={p} look="split" title={tr("กระดานคุมงานโรงงาน|Shop floor control|车间总控台")} note={tr("ใบสั่งงาน ต้นทุน คลัง และกำหนดส่งในหน้าเดียว|Work orders, cost, stock and deliveries on one screen|工单、成本、库存与交期一屏掌握")} action={{ label: tr("เปิดใบสั่งงาน|New work order|新建工单"), module: "workorders" }} />
      <Kpis look="strip" items={[
        { label: tr("งานในมือ|Open work orders|进行中工单"), value: open.length, go: () => p.go("workorders") },
        { label: tr("มูลค่างานในมือ|Open order value|在手订单额"), value: sum(open, "price"), format: cash(p.lang), go: () => p.go("workorders") },
        { label: tr("ใบเสนอราคารอตอบ|Quotes awaiting reply|待回复报价"), value: quotes.filter((r) => r.s === 1).length, go: () => p.go("quotes") },
        { label: tr("วัตถุดิบต้องสั่ง|Items to reorder|需补货物料"), value: low.length, trend: low.length ? { text: tr("ต่ำกว่าจุดสั่งซื้อ|Below reorder point|低于补货点"), good: false, up: false } : undefined, go: () => p.go("stock") },
      ]} />
      <Box p={p} title={tr("บอร์ดการผลิต|Production board|生产看板")} to="workorders" span>
        <div {...stylex.props(s.lanes)}>
          {lanes.map((lane) => (
            <div key={lane.title} {...stylex.props(s.lane)}>
              <h3 {...stylex.props(s.laneHead)}>{lane.title}<span>{lane.cards.length}</span></h3>
              {lane.cards.map((r) => (
                <button key={r.id} type="button" onClick={() => p.open(lane.to, r.id)} {...stylex.props(s.ticket)}>
                  <strong {...stylex.props(s.mono)}>{v(r.v.no)}</strong><span>{v(r.v.title)}</span><span {...stylex.props(s.small)}>{money(num(r.v.price ?? r.v.amount), p.lang)}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </Box>
      <div {...stylex.props(s.two)}>
        <Box p={p} title={tr("ต้นทุนเทียบราคาขาย|Cost against price|成本对比售价")} to="costs">
          <Items>{wos.map((r) => { const c = jobCost(r, p.rows), price = num(r.v.price); return <Meter key={r.id} onClick={() => p.open("workorders", r.id)} label={`${v(r.v.no)} ${v(r.v.title)}`} value={c} max={price} note={`${money(c, p.lang)} / ${money(price, p.lang)}`} tone={c > price * 0.8 ? "warn" : undefined} />; })}</Items>
        </Box>
        <Box p={p} title={tr("ระดับคลังวัตถุดิบ|Stock levels|库存水位")} to="stock">
          <div {...stylex.props(s.gauges)}>
            {stock.map((r) => (
              <button key={r.id} type="button" onClick={() => p.open("stock", r.id)} {...stylex.props(s.plain, s.gauge)}>
                <Ring value={num(r.v.qty)} max={Math.max(num(r.v.min) * 3, num(r.v.qty))} label={v(r.v.qty)} color={r.s === 1 ? "var(--bad)" : "var(--ok)"} />
                <span {...stylex.props(s.small)}>{v(r.v.name)}</span>
                {pill("stock", r)}
              </button>
            ))}
          </div>
        </Box>
      </div>
      <CalendarBox p={p} wide title={tr("ปฏิทินส่งงานและตรวจรับ|Delivery and QC calendar|交付与质检日历")} />
      <AddOns p={p} />
    </>
  );
}

function Clinic(p: HomeProps) {
  const { list, s: v, tr, pill } = use(p);
  const visits = list("appointments");
  const todays = visits.filter((r) => r.v.date === p.today);
  const staff = [...new Map(visits.map((r) => [text(r.v.staff, "en"), v(r.v.staff)])).entries()].slice(0, 3);
  const hours = [10, 11, 12, 13, 14, 15, 16];
  const top = (time: string) => { const [h, min] = time.split(":").map(Number); return Math.max(0, Math.min(6, (h || 10) - 10 + (min || 0) / 60)) * 52; };
  return (
    <>
      <Hero p={p} look="soft" title={tr("สวัสดีค่ะ วันนี้ดูแลคนไข้อย่างอบอุ่น|Good day. Here is today's care|您好，这是今天的接诊安排")} note={`${when(p.today, p.lang)} · ${todays.length} ${tr("นัดหมาย|appointments|个预约")}`} action={{ label: tr("เพิ่มนัดหมาย|New appointment|新增预约"), module: "appointments" }} />
      <Kpis items={[
        { label: tr("นัดวันนี้|Today's visits|今日预约"), value: todays.length, go: () => p.go("appointments") },
        { label: tr("มาถึงแล้ว|Arrived|已到店"), value: todays.filter((r) => r.s === 1).length, go: () => p.go("appointments") },
        { label: tr("คอร์สใกล้หมด|Courses running low|即将用完的疗程"), value: list("courses").filter((r) => num(r.v.left) <= 2).length, go: () => p.go("courses") },
        { label: tr("บิลรอชำระ|Unpaid bills|待付账单"), value: list("pos").filter((r) => r.s === 0).length, go: () => p.go("pos") },
      ]} />
      <div {...stylex.props(s.clinic)}>
        <Box p={p} title={tr("ตารางนัดรายแพทย์วันนี้|Today by provider|今日各医师排班")} to="appointments">
          <div {...stylex.props(s.timeline)}>
            <div aria-hidden {...stylex.props(s.hours)}>{hours.map((h) => <span key={h} {...stylex.props(s.hour)}>{h}:00</span>)}</div>
            {staff.map(([key, name]) => (
              <div key={key} {...stylex.props(s.column)}>
                <strong {...stylex.props(s.columnHead)}>{name}</strong>
                <div {...stylex.props(s.slots)}>
                  {todays.filter((r) => text(r.v.staff, "en") === key).map((r) => (
                    <button key={r.id} type="button" onClick={() => p.open("appointments", r.id)} title={`${v(r.v.time)} ${v(r.v.customer)} ${v(r.v.service)}`} {...stylex.props(s.slot(top(text(r.v.time, "en"))))}>
                      <strong>{v(r.v.time)} {v(r.v.customer)}</strong><span>{v(r.v.service)}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Items>{todays.map((r) => <Line key={r.id} main={`${v(r.v.time)} ${v(r.v.customer)}`} sub={v(r.v.service)} end={pill("appointments", r)} onClick={() => p.open("appointments", r.id)} />)}</Items>
        </Box>
        <div {...stylex.props(s.stack)}>
          <CalendarBox p={p} title={tr("ปฏิทินนัด|Appointment calendar|预约日历")} />
          <Box p={p} title={tr("คอร์สคงเหลือ|Course sessions left|疗程剩余次数")} to="courses">
            <div {...stylex.props(s.gauges)}>
              {list("courses").map((r) => {
                const total = Number(/\d+/.exec(text(r.v.course, "en"))?.[0] ?? 10);
                return <button key={r.id} type="button" onClick={() => p.open("courses", r.id)} {...stylex.props(s.plain, s.gauge)}><Ring value={num(r.v.left)} max={total} label={`${num(r.v.left)}/${total}`} /><span {...stylex.props(s.small)}>{v(r.v.customer)}</span></button>;
              })}
            </div>
          </Box>
        </div>
      </div>
      <AddOns p={p} />
    </>
  );
}

function Services(p: HomeProps) {
  const { list, s: v, tr, pill, sum, m } = use(p);
  const projects = list("projects");
  const rates: [string, L, number][] = [["en", l("ไทย ↔ อังกฤษ", "Thai ↔ English", "泰 ↔ 英"), 2], ["zh", l("ไทย ↔ จีน", "Thai ↔ Chinese", "泰 ↔ 中"), 3], ["ja", l("ไทย ↔ ญี่ปุ่น", "Thai ↔ Japanese", "泰 ↔ 日"), 3.5]];
  const [pair, setPair] = useState("en");
  const [words, setWords] = useState("2500");
  const [rush, setRush] = useState(false);
  const total = (Number(words) || 0) * rates.find((r) => r[0] === pair)![2] * (rush ? 1.3 : 1);
  return (
    <>
      <Hero p={p} look="bar" title={tr("โต๊ะบริหารงานแปลและที่ปรึกษา|Translation and advisory desk|翻译与咨询工作台")} note={tr("คิวงาน กำหนดส่ง ผู้แปล และยอดค้างจ่าย|Queue, deadlines, linguists and payables|任务队列、交期、译员与应付款")} action={{ label: tr("สร้างใบเสนอราคา|New quote|新建报价"), module: "quotes" }} />
      <Kpis look="under" items={[
        { label: tr("งานที่กำลังทำ|Active projects|进行中项目"), value: projects.filter((r) => m("projects").statuses[r.s].tone !== "good").length, go: () => p.go("projects") },
        { label: tr("ใบเสนอราคารอตอบ|Open quotes|待确认报价"), value: list("quotes").filter((r) => r.s === 0).length, go: () => p.go("quotes") },
        { label: tr("ค้างจ่ายผู้แปล|Owed to linguists|应付译员"), value: sum(list("payables").filter((r) => r.s === 0), "amount"), format: cash(p.lang), go: () => p.go("payables") },
        { label: tr("ผู้แปลพร้อมรับงาน|Available linguists|可接单译员"), value: list("linguists").filter((r) => r.s === 1).length, go: () => p.go("linguists") },
      ]} />
      <div {...stylex.props(s.two)}>
        <Box p={p} title={tr("โครงการและกำหนดส่ง|Projects and deadlines|项目与交期")} to="projects">
          <Items>{projects.map((r) => <Line key={r.id} main={v(r.v.title)} sub={`${v(r.v.customer)} · ${tr("ส่ง|due|交期")} ${when(v(r.v.due), p.lang)} · ${v(r.v.who)}`} end={pill("projects", r)} onClick={() => p.open("projects", r.id)} />)}</Items>
        </Box>
        <Box p={p} title={tr("ประเมินราคาแปล|Price estimator|翻译报价器")} to="quotes">
          <div {...stylex.props(s.estimator)}>
            <Autocomplete lang={p.lang} label={tr("คู่ภาษา (อัตราสมมติ)|Language pair (sample rate)|语言对（示例费率）")} value={pair} onChange={setPair} options={rates.map(([value, label]) => ({ value, label: label[p.lang] }))} />
            <label {...stylex.props(s.field)}>{tr("จำนวนคำ|Words|字数")}<input inputMode="numeric" value={words} onChange={(e) => setWords(e.target.value.replace(/\D/g, ""))} {...stylex.props(s.input)} /></label>
            <button type="button" aria-pressed={rush} onClick={() => setRush(!rush)} {...stylex.props(s.link, rush && s.linkOn)}>{tr("เร่งด่วน +30%|Rush +30%|加急 +30%")}</button>
            <output {...stylex.props(s.total)}>{money(total, p.lang)}</output>
          </div>
        </Box>
        <Box p={p} title={tr("ภาระงานผู้แปล|Linguist workload|译员工作量")} to="linguists">
          <Items>{list("linguists").map((r) => { const jobs = projects.filter((x) => same(x.v.who, r.v.name)).length; return <Meter key={r.id} onClick={() => p.open("linguists", r.id)} label={`${v(r.v.name)} · ${v(r.v.pair)}`} value={jobs} max={3} note={`${jobs} ${tr("งาน|jobs|个项目")}`} />; })}</Items>
        </Box>
        <CalendarBox p={p} title={tr("ปฏิทินกำหนดส่ง|Deadline calendar|交期日历")} />
      </div>
      <AddOns p={p} />
    </>
  );
}

function Hotel(p: HomeProps) {
  const { list, s: v, tr, pill, sum, m } = use(p);
  const rooms = list("rooms");
  const busy = rooms.filter((r) => r.s === 1);
  const share = rooms.length ? Math.round((busy.length / rooms.length) * 100) : 0;
  const revenue = sum(busy, "price");
  const [floor, setFloor] = useState("all");
  const floorOf = (r: Row) => /\d/.exec(text(r.v.name, "en"))?.[0] ?? "";
  const floors = [...new Set(rooms.map(floorOf))].sort().reverse();
  const tones = [s.roomReady, s.roomBusy, s.roomClean];
  const days = Array.from({ length: 7 }, (_, i) => addDays(p.today, i));
  return (
    <>
      <Hero p={p} look="banner" title={tr("ยินดีต้อนรับสู่แผงต้อนรับ|Front desk at a glance|前台总览")} note={`${when(p.today, p.lang)} · ${tr("เข้าพัก|occupancy|入住率")} ${share}%`} action={{ label: tr("จองห้องใหม่|New booking|新建预订"), module: "bookings" }} />
      <div {...stylex.props(s.hotelTop)}>
        <button type="button" onClick={() => p.list(tr("ห้องที่มีผู้เข้าพัก|Occupied rooms|已入住房间"), "rooms", busy.map((r) => r.id))} {...stylex.props(s.plain, s.occupancy)}><Ring value={share} max={100} size={150} label={`${share}%`} /><span {...stylex.props(s.small)}>{busy.length}/{rooms.length} {tr("ห้อง|rooms|间")}</span></button>
        <Kpis items={[
          { label: "ADR", value: busy.length ? Math.round(revenue / busy.length) : 0, format: cash(p.lang), go: () => p.go("rooms") },
          { label: "RevPAR", value: rooms.length ? Math.round(revenue / rooms.length) : 0, format: cash(p.lang), go: () => p.go("rooms") },
          { label: tr("ห้องพร้อมขาย|Ready to sell|可售房间"), value: rooms.filter((r) => r.s === 0).length, go: () => p.go("rooms") },
          { label: tr("รอทำความสะอาด|To clean|待清洁"), value: rooms.filter((r) => r.s === 2).length, go: () => p.go("rooms") },
        ]} />
      </div>
      <Box p={p} title={tr("ผังห้องพักรายชั้น|Room map by floor|楼层房态图")} to="rooms" span>
        <div {...stylex.props(s.mapTools)}>
          <div {...stylex.props(s.picker)}><Autocomplete lang={p.lang} label={tr("ชั้น|Floor|楼层")} value={floor} onChange={setFloor} options={[{ value: "all", label: tr("ทุกชั้น|All floors|全部楼层") }, ...floors.map((f) => ({ value: f, label: `${tr("ชั้น|Floor|楼层")} ${f}` }))]} /></div>
          <span {...stylex.props(s.legend)}>{rooms.length > 0 && m("rooms").statuses.map((x, i) => <span key={x.label.en} {...stylex.props(s.key)}><span aria-hidden {...stylex.props(s.dot, tones[i])} />{x.label[p.lang]}</span>)}</span>
        </div>
        {floors.filter((f) => floor === "all" || f === floor).map((f) => (
          <div key={f} {...stylex.props(s.floor)}>
            {rooms.filter((r) => floorOf(r) === f).map((r) => (
              <button key={r.id} type="button" onClick={() => p.open("rooms", r.id)} aria-label={`${v(r.v.name)} ${m("rooms").statuses[r.s].label[p.lang]}`} title={`${v(r.v.name)} · ${m("rooms").statuses[r.s].label[p.lang]}`} {...stylex.props(s.room, tones[r.s])}>{/\d+/.exec(text(r.v.name, "en"))?.[0]}</button>
            ))}
          </div>
        ))}
      </Box>
      <Box p={p} title={tr("แถบการจอง 7 วัน|7-day booking strip|7天预订条")} to="bookings" span>
        <div {...stylex.props(s.gantt)}>
          <span />
          {days.map((d) => <span key={d} {...stylex.props(s.small, s.center)}>{d.slice(8)}</span>)}
          {list("bookings").map((r) => (
            <div key={r.id} {...stylex.props(s.ganttRow)}>
              <Tip label={`${v(r.v.customer)} · ${v(r.v.room)}`} onClick={() => p.open("bookings", r.id)}><BedDouble size={16} aria-hidden /><span {...stylex.props(s.tiny)}>{v(r.v.room).replace(/\D/g, "")}</span></Tip>
              {days.map((d) => <span key={d} {...stylex.props(s.cell, d >= text(r.v.checkin, "en") && d < text(r.v.checkout, "en") && s.cellOn)} />)}
            </div>
          ))}
        </div>
      </Box>
      <div {...stylex.props(s.two)}>
        <Box p={p} title={tr("รายการเข้าพัก|Arrivals|抵店名单")} to="bookings">
          <Items>{list("bookings").map((r) => <Line key={r.id} main={v(r.v.customer)} sub={`${v(r.v.room)} · ${when(v(r.v.checkin), p.lang)} – ${when(v(r.v.checkout), p.lang)}`} end={pill("bookings", r)} onClick={() => p.open("bookings", r.id)} />)}</Items>
        </Box>
        <Box p={p} title={tr("ช่องทางจอง (ตัวอย่าง)|Booking channels (sample)|渠道（示例）")} to="channels">
          <Items>{list("channels").map((r) => <Line key={r.id} main={v(r.v.channel)} sub={`${tr("เปิดขาย|open|开放")} ${v(r.v.open)} ${tr("ห้อง|rooms|间")}`} end={pill("channels", r)} onClick={() => p.open("channels", r.id)} />)}</Items>
        </Box>
      </div>
      <CalendarBox p={p} wide title={tr("ปฏิทินกิจกรรมที่พัก|Property calendar|酒店日历")} />
      <AddOns p={p} />
    </>
  );
}

function Property(p: HomeProps) {
  const { list, s: v, tr, pill, sum, m } = use(p);
  const deals = list("deals"), listings = list("listings");
  const stages = p.can("deals") ? m("deals").statuses : [];
  const funnel = [list("leads").length + deals.length, ...stages.slice(1).map((_, i) => deals.filter((r) => r.s >= i + 1).length)];
  const paid = sum(list("commission").filter((r) => r.s === 1), "amount"), owed = sum(list("commission").filter((r) => r.s === 0), "amount");
  return (
    <>
      <Hero p={p} look="split" title={tr("ไปป์ไลน์การขายของทีม|The team's sales pipeline|团队销售漏斗")} note={tr("ลีด ทรัพย์ นัดชม และค่านายหน้า|Leads, listings, viewings and commission|线索、房源、看房与佣金")} action={{ label: tr("เพิ่มลีด|New lead|新增线索"), module: "leads" }} />
      {stages.length > 0 && (
        <ol {...stylex.props(s.funnel)}>
          {stages.map((st, i) => <li key={st.label.en} {...stylex.props(s.chevronItem)}><button type="button" onClick={() => p.list(st.label[p.lang], "deals", deals.filter((r) => r.s === i).map((r) => r.id))} {...stylex.props(s.plain, s.chevron)}><strong {...stylex.props(s.big)}>{funnel[i]}</strong><span>{st.label[p.lang]}</span></button></li>)}
        </ol>
      )}
      <Box p={p} title={tr("กระดานดีล|Deal board|成交看板")} to="deals" span>
        <div {...stylex.props(s.lanes)}>
          {stages.map((st, i) => (
            <div key={st.label.en} {...stylex.props(s.lane)}>
              <h3 {...stylex.props(s.laneHead)}>{st.label[p.lang]}<span>{deals.filter((r) => r.s === i).length}</span></h3>
              {deals.filter((r) => r.s === i).map((r) => <button key={r.id} type="button" onClick={() => p.open("deals", r.id)} {...stylex.props(s.ticket)}><strong>{v(r.v.customer)}</strong><span>{v(r.v.listing)}</span><span {...stylex.props(s.small)}>{money(num(r.v.value), p.lang)}</span></button>)}
            </div>
          ))}
        </div>
      </Box>
      <div {...stylex.props(s.two)}>
        <Box p={p} title={tr("ทรัพย์เด่น|Listings|精选房源")} to="listings">
          <div {...stylex.props(s.cards)}>
            {listings.slice(0, 3).map((r, i) => (
              <button key={r.id} type="button" onClick={() => p.open("listings", r.id)} {...stylex.props(s.card)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={namedImage(p.site, text(r.v.name, "en"))!} alt={v(r.v.name)} width={800} height={600} loading="lazy" {...stylex.props(s.cardImg)} />
                <span {...stylex.props(s.cardText)}><strong>{v(r.v.name)}</strong><span>{money(num(r.v.price), p.lang)}</span>{pill("listings", r)}</span>
              </button>
            ))}
          </div>
        </Box>
        <Box p={p} title={tr("ค่านายหน้า|Commission|佣金")} to="commission">
          <button type="button" onClick={() => p.list(tr("ค่านายหน้า|Commission|佣金"), "commission", list("commission").map((r) => r.id))} {...stylex.props(s.plain, s.donut)}>
            <Ring value={paid} max={paid + owed} size={130} label={paid + owed ? `${Math.round((paid / (paid + owed)) * 100)}%` : "0%"} color="var(--ok)" />
            <dl {...stylex.props(s.dl)}>
              <dt {...stylex.props(s.small)}>{tr("จ่ายแล้ว|Paid|已支付")}</dt><dd {...stylex.props(s.dd)}>{money(paid, p.lang)}</dd>
              <dt {...stylex.props(s.small)}>{tr("รอจ่าย|Unpaid|待支付")}</dt><dd {...stylex.props(s.dd)}>{money(owed, p.lang)}</dd>
            </dl>
          </button>
        </Box>
      </div>
      <CalendarBox p={p} wide title={tr("ปฏิทินนัดชมและโอน|Viewing and transfer calendar|看房与过户日历")} />
      <AddOns p={p} />
    </>
  );
}

function Florist(p: HomeProps) {
  const { list, s: v, tr, pill, m } = use(p);
  const orders = list("orders");
  const days = Array.from({ length: 4 }, (_, i) => addDays(p.today, i));
  return (
    <>
      <Hero p={p} look="soft" title={tr("วันนี้มีช่อไหนรอจัดอยู่บ้าง|What is blooming today|今天的花艺安排")} note={tr("ออเดอร์ รอบส่ง และความสดของดอกไม้|Orders, delivery rounds and flower freshness|订单、配送与花材新鲜度")} action={{ label: tr("รับออเดอร์ใหม่|New order|新订单"), module: "orders" }} />
      {p.can("orders") && (
        <ul {...stylex.props(s.days)}>
          {days.map((d, i) => (
            <li key={d}><button type="button" onClick={() => p.list(`${tr("ออเดอร์ส่ง|Deliveries|配送订单")} ${when(d, p.lang)}`, "orders", orders.filter((r) => r.v.date === d).map((r) => r.id))} {...stylex.props(s.day, i === 0 && s.dayOn)}><span>{i === 0 ? tr("วันนี้|Today|今天") : when(d, p.lang)}</span><strong {...stylex.props(s.big)}>{orders.filter((r) => r.v.date === d).length}</strong><span {...stylex.props(s.tiny)}>{tr("ออเดอร์ส่ง|deliveries|单配送")}</span></button></li>
          ))}
        </ul>
      )}
      <div {...stylex.props(s.two)}>
        <Box p={p} title={tr("ออเดอร์ล่าสุด|Recent orders|最近订单")} to="orders">
          <Items>{orders.map((r) => <Line key={r.id} thumb={namedImage(p.site, text(r.v[m("orders").fields[1].key], "en"))} main={v(r.v[m("orders").fields[1].key])} sub={`${v(r.v.customer)} · ${v(r.v.venue)}`} end={pill("orders", r)} onClick={() => p.open("orders", r.id)} />)}</Items>
        </Box>
        <Box p={p} title={tr("เส้นทางจัดส่ง|Delivery route|配送路线")} to="delivery">
          <ol {...stylex.props(s.route)}>
            {list("delivery").map((r) => <li key={r.id} {...stylex.props(s.stop)}><button type="button" onClick={() => p.open("delivery", r.id)} {...stylex.props(s.plain, s.stopBtn)}><strong>{v(r.v.venue)}</strong><span {...stylex.props(s.small)}>{v(r.v.driver)} · {when(v(r.v.date), p.lang)}</span>{pill("delivery", r)}</button></li>)}
          </ol>
        </Box>
        <Box p={p} title={tr("ความสดของดอกไม้และวัสดุ|Freshness of stock|花材新鲜度")} to="stock">
          <Items>{list("stock").map((r) => { const left = Math.round((Date.parse(text(r.v.useby, "en")) - Date.parse(p.today)) / 86_400_000); return <Meter key={r.id} onClick={() => p.open("stock", r.id)} label={`${v(r.v.name)} (${v(r.v.qty)})`} value={left} max={7} note={`${left} ${tr("วัน|days|天")}`} tone={left <= 2 ? "bad" : left <= 4 ? "warn" : undefined} />; })}</Items>
        </Box>
        <CalendarBox p={p} title={tr("ปฏิทินวันส่ง|Delivery calendar|配送日历")} />
      </div>
      <AddOns p={p} />
    </>
  );
}

function Restaurant(p: HomeProps) {
  const { list, s: v, tr, pill, sum, m } = use(p);
  const orders = list("orders"), kitchen = list("kitchen"), report = list("reports").find((r) => r.v.date === p.today);
  const lanes = p.can("kitchen") ? m("kitchen").statuses : [];
  const booked = (name: string) => list("reservations").some((r) => r.v.date === p.today && text(r.v.table, "en") === name && r.s === 0);
  const eating = (name: string) => orders.some((r) => text(r.v.table, "en") === name && r.s === 0);
  return (
    <>
      <Hero p={p} look="dark" title={tr("ครัวพร้อม หน้าร้านพร้อม|Kitchen ready, floor ready|后厨就绪，前厅就绪")} note={`${when(p.today, p.lang)} · ${orders.filter((r) => r.s === 0).length} ${tr("บิลเปิดอยู่|open bills|张未结账单")}`} action={{ label: tr("เปิดโต๊ะ|Open a table|开台"), module: "orders" }} />
      <Kpis items={[
        { label: tr("ยอดขายวันนี้|Today's sales|今日营业额"), value: num(report?.v.amount), format: cash(p.lang), go: () => p.go("reports") },
        { label: tr("จำนวนบิลวันนี้|Bills today|今日账单"), value: num(report?.v.bills), go: () => p.go("reports") },
        { label: tr("บิลรอชำระ|Unpaid|待结账"), value: sum(orders.filter((r) => r.s === 0), "amount"), format: cash(p.lang), go: () => p.go("orders") },
        { label: tr("จองโต๊ะวันนี้|Bookings today|今日订位"), value: list("reservations").filter((r) => r.v.date === p.today).length, go: () => p.go("reservations") },
      ]} />
      <Box p={p} title={tr("จอครัว|Kitchen display|厨房屏")} to="kitchen" span>
        <div {...stylex.props(s.lanes)}>
          {lanes.map((st, i) => (
            <div key={st.label.en} {...stylex.props(s.lane)}>
              <h3 {...stylex.props(s.laneHead)}>{st.label[p.lang]}<span>{kitchen.filter((r) => r.s === i).length}</span></h3>
              {kitchen.filter((r) => r.s === i).map((r) => <button key={r.id} type="button" onClick={() => p.open("kitchen", r.id)} {...stylex.props(s.ticket, s.paper)}><strong {...stylex.props(s.mono)}>{v(r.v.table)}</strong><span>{v(r.v.dish)}</span><span {...stylex.props(s.tiny)}>{v(r.v.note)}</span></button>)}
            </div>
          ))}
        </div>
      </Box>
      <div {...stylex.props(s.two)}>
        <Box p={p} title={tr("ผังโต๊ะ|Table map|桌位图")} to="orders">
          <div {...stylex.props(s.tables)}>
            {Array.from({ length: 10 }, (_, i) => {
              const key = `Table ${i + 1}`, state = eating(key) ? 1 : booked(key) ? 2 : 0;
              const label = [tr("ว่าง|Free|空闲"), tr("มีลูกค้า|Seated|用餐中"), tr("จองไว้|Reserved|已预订")][state];
              const press = () => {
                const found = state === 2 ? list("reservations").find((r) => r.v.date === p.today && text(r.v.table, "en") === key && r.s === 0) : orders.find((r) => text(r.v.table, "en") === key && r.s === 0);
                if (found) p.open(state === 2 ? "reservations" : "orders", found.id);
                else if (p.can("orders")) p.add("orders", { prefill: { table: key } });
              };
              return <button key={key} type="button" data-table={i + 1} onClick={press} {...stylex.props(s.table, state === 1 && s.tableBusy, state === 2 && s.tableHeld)}><strong>{i + 1}</strong><span {...stylex.props(s.tiny)}>{label}</span></button>;
            })}
          </div>
        </Box>
        <Box p={p} title={tr("เมนูขายดี|Popular dishes|热门菜品")} to="menu">
          <Items>{list("menu").map((r) => <Line key={r.id} thumb={namedImage(p.site, text(r.v.name, "en"))} main={v(r.v.name)} sub={money(num(r.v.price), p.lang)} end={pill("menu", r)} onClick={() => p.open("menu", r.id)} />)}</Items>
        </Box>
      </div>
      <CalendarBox p={p} wide title={tr("ปฏิทินจองและวัตถุดิบ|Bookings and supplies calendar|订位与采购日历")} />
      <AddOns p={p} />
    </>
  );
}

export const HOMES: Record<SiteId, (p: HomeProps) => React.ReactNode> = { industrial: Industrial, clinic: Clinic, services: Services, hotel: Hotel, property: Property, florist: Florist, restaurant: Restaurant };

const wide = "@media (min-width: 1100px)";
const phone = "@media (max-width: 600px)";
const s = stylex.create({
  plain: { borderWidth: 0, backgroundColor: "transparent", color: "inherit", font: "inherit", textAlign: "inherit", cursor: "pointer", translate: { default: "none", ":hover": "0 -2px" }, transform: { default: "none", ":active": "scale(0.97)" }, transition: "translate 200ms, transform 150ms" },
  chevronItem: { display: "grid", minWidth: 0 },
  stopBtn: { display: "grid", justifyItems: "start", gap: 4, width: "100%", padding: 0, textAlign: "start" },
  hazard: { height: 6, backgroundImage: "repeating-linear-gradient(135deg, var(--accent) 0 10px, #111 10px 20px)" },
  hero: { position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "minmax(0, 1fr) minmax(0, 46%)" }, alignItems: "stretch", borderRadius: "var(--radius)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)" },
  heroSolo: { gridTemplateColumns: "minmax(0, 1fr)" },
  heroBanner: { gridTemplateColumns: "minmax(0, 1fr)", minHeight: 210, backgroundColor: "#14213d", color: "#fff", borderColor: "#14213d" },
  heroSoft: { backgroundImage: "linear-gradient(120deg, color-mix(in srgb, var(--brand) 18%, var(--surface)), var(--surface))" },
  heroDark: { backgroundImage: "linear-gradient(120deg, #4a1510, #221c16)", color: "#f6eee3" },
  heroBar: { borderInlineStartWidth: 6, borderInlineStartColor: "var(--brand)" },
  heroText: { position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 8, padding: { default: 18, [wide]: 26 } },
  heroTitle: { fontSize: "clamp(1.25rem, 2.4vw, 1.9rem)", textWrap: "balance" },
  heroNote: { fontSize: 14, opacity: 0.85 },
  heroImg: { display: "block", width: "100%", height: "100%", maxHeight: { default: 180, [wide]: 250 }, objectFit: "cover", order: { default: -1, [wide]: 0 } },
  heroImgBehind: { position: "absolute", inset: 0, maxHeight: "none", opacity: 0.38, order: 0 },
  heroArch: { borderStartStartRadius: { default: 0, [wide]: 120 } },
  primary: { display: "inline-flex", alignItems: "center", gap: 6, minHeight: 44, paddingInline: 18, borderWidth: 0, borderRadius: "var(--radius-sm)", backgroundColor: "var(--brand)", color: "var(--brandInk)", fontWeight: 700, transform: { default: "none", ":active": "scale(0.96)" }, transition: "transform 150ms" },
  box: { display: "grid", minWidth: 0 },
  span: { gridColumn: "1 / -1" },
  link: { justifySelf: "start", minHeight: 36, paddingInline: 12, borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", fontSize: 13 },
  linkOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  two: { display: "grid", gap: 14, gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "repeat(2, minmax(0, 1fr))" } },
  stack: { display: "grid", gap: 14, alignContent: "start", minWidth: 0 },
  clinic: { display: "grid", gap: 14, gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "minmax(0, 1.7fr) minmax(0, 1fr)" }, alignItems: "stretch" },
  calStack: { display: "grid", gap: 12, justifyItems: "stretch" },
  calWide: { display: "grid", gap: 18, gridTemplateColumns: { default: "minmax(0, 1fr)", "@media (min-width: 980px)": "380px minmax(0, 1fr)" }, alignItems: "start" },
  cal: { width: "100%", maxWidth: 380, marginInline: "auto" },
  dayCol: { display: "grid", gap: 8, alignContent: "start", minWidth: 0 },
  addons: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" },
  addon: { display: "flex", flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center", gap: 10, padding: 12, borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  addonName: { display: "grid", flexGrow: 1, minWidth: "max-content", maxWidth: "100%", padding: 0, borderWidth: 0, backgroundColor: "transparent", color: "inherit", textAlign: "start", fontWeight: 700 },
  small: { fontSize: 13, color: "var(--muted)", fontWeight: 400 },
  tiny: { fontSize: 11, opacity: 0.8 },
  switch: { position: "relative", flexShrink: 0, width: 46, height: 26, borderRadius: 99, borderWidth: 0, backgroundColor: "color-mix(in srgb, var(--muted) 40%, transparent)", transition: "background-color 200ms" },
  switchOn: { backgroundColor: "var(--brand)" },
  knob: { position: "absolute", top: 3, left: 3, width: 20, height: 20, borderRadius: 99, backgroundColor: "#fff", transition: "transform 200ms" },
  knobOn: { transform: "translateX(20px)" },
  items: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 },
  line: { width: "100%", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, padding: 10, borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", textAlign: "start" },
  lineText: { display: "grid", flex: "1 1 140px", minWidth: 0, overflowWrap: "anywhere" },
  thumb: { width: 48, height: 48, borderRadius: "var(--radius-sm)", objectFit: "cover" },
  meter: { display: "grid", gap: 4 },
  meterHead: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontSize: 13 },
  badInk: { color: "var(--bad)" },
  track: { height: 10, borderRadius: 99, overflow: "hidden", backgroundColor: "color-mix(in srgb, var(--muted) 20%, transparent)" },
  fill: (width: string) => ({ display: "block", height: "100%", width, borderRadius: 99, backgroundColor: "var(--brand)", transition: "width 1100ms cubic-bezier(0.2,0.8,0.2,1)" }),
  fillBad: { backgroundColor: "var(--bad)" },
  fillWarn: { backgroundColor: "var(--warn)" },
  gauges: { display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "space-around" },
  gauge: { display: "grid", justifyItems: "center", gap: 6, margin: 0, maxWidth: 130, textAlign: "center" },
  lanes: { display: "grid", gridAutoFlow: "column", gridAutoColumns: "minmax(170px, 1fr)", gap: 10, overflowX: "auto", paddingBottom: 6 },
  lane: { display: "grid", gap: 8, alignContent: "start", padding: 8, borderRadius: "var(--radius-sm)", backgroundColor: "color-mix(in srgb, var(--muted) 10%, transparent)" },
  laneHead: { display: "flex", justifyContent: "space-between", gap: 6, fontSize: 13 },
  ticket: { display: "grid", gap: 2, padding: 10, textAlign: "start", color: "inherit", borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", fontSize: 13, overflowWrap: "anywhere", transform: { default: "none", ":hover": "translateY(-3px)" }, transition: "transform 200ms" },
  paper: { borderTopWidth: 4, borderTopColor: "var(--accent)", borderTopStyle: "dashed" },
  mono: { fontFamily: "var(--f-mono), monospace" },
  timeline: { display: { default: "grid", [phone]: "none" }, gridTemplateColumns: "48px repeat(3, minmax(0, 1fr))", gap: 8 },
  hours: { display: "grid", alignContent: "start", paddingTop: 44 },
  hour: { height: 52, fontSize: 11, color: "var(--muted)" },
  column: { display: "grid", alignContent: "start", gap: 4, minWidth: 0 },
  columnHead: { height: 40, fontSize: 12, lineHeight: 1.5, overflow: "hidden" },
  slots: { position: "relative", height: 364, borderRadius: "var(--radius-sm)", backgroundImage: "repeating-linear-gradient(to bottom, var(--line) 0 1px, transparent 1px 52px)" },
  slot: (top: number) => ({ position: "absolute", top, insetInline: 2, height: 50, overflow: "hidden", display: "grid", alignContent: "center", paddingInline: 8, textAlign: "start", fontSize: 11, lineHeight: 1.5, whiteSpace: "nowrap", textOverflow: "ellipsis", color: "inherit", borderWidth: 0, borderInlineStartWidth: 3, borderStyle: "solid", borderColor: "var(--brand)", borderRadius: 10, backgroundColor: "color-mix(in srgb, var(--brand) 16%, var(--surface))" }),
  estimator: { display: "grid", gap: 10 },
  field: { display: "grid", gap: 4, fontSize: 14 },
  input: { minHeight: 46, width: "100%", paddingInline: 12, fontSize: 16, borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" },
  total: { fontSize: 28, fontWeight: 700, color: "var(--brand)", textAlign: "end" },
  hotelTop: { display: "grid", gap: 14, gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "200px minmax(0, 1fr)" } },
  occupancy: { display: "grid", justifyItems: "center", alignContent: "center", gap: 6, padding: 14, borderRadius: "var(--radius)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)" },
  mapTools: { display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 14 },
  picker: { width: 220, maxWidth: "100%" },
  legend: { display: "flex", flexWrap: "wrap", gap: 12, fontSize: 12 },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  dot: { width: 14, height: 14, borderRadius: 4, borderWidth: 1, borderStyle: "solid" },
  floor: { display: "grid", gridTemplateColumns: { default: "repeat(8, minmax(0, 1fr))", [phone]: "repeat(4, minmax(0, 1fr))" }, gap: 6 },
  room: { minHeight: 40, padding: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", fontSize: 12, fontWeight: 700 },
  roomReady: { color: "var(--ok)", borderColor: "var(--ok)", backgroundColor: "color-mix(in srgb, var(--ok) 13%, var(--surface))" },
  roomBusy: { color: "var(--info)", borderColor: "var(--info)", backgroundColor: "color-mix(in srgb, var(--info) 13%, var(--surface))" },
  roomClean: { color: "var(--warn)", borderColor: "var(--warn)", backgroundColor: "color-mix(in srgb, var(--warn) 13%, var(--surface))" },
  gantt: { display: "grid", gridTemplateColumns: "minmax(90px, 1.6fr) repeat(7, minmax(0, 1fr))", gap: 3 },
  ganttRow: { display: "contents" },
  ganttName: { fontSize: 12, overflowWrap: "anywhere" },
  center: { textAlign: "center" },
  cell: { minHeight: 26, borderRadius: 4, backgroundColor: "color-mix(in srgb, var(--muted) 12%, transparent)" },
  cellOn: { backgroundColor: "var(--brand)" },
  funnel: { display: "grid", gridTemplateColumns: { default: "minmax(0, 1fr)", "@media (min-width: 700px)": "repeat(5, minmax(0, 1fr))" }, gap: 4, margin: 0, padding: 0, listStyle: "none" },
  chevron: { display: "grid", justifyItems: "center", paddingBlock: 10, paddingInline: 16, fontSize: 12, textAlign: "center", backgroundColor: "color-mix(in srgb, var(--brand) 16%, var(--surface))", clipPath: { default: "none", "@media (min-width: 700px)": "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)" } },
  big: { fontSize: 24, lineHeight: 1.3 },
  cards: { display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 170px), 1fr))" },
  card: { display: "grid", alignContent: "start", padding: 0, overflow: "hidden", textAlign: "start", color: "inherit", borderRadius: "var(--radius)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)" },
  cardImg: { width: "100%", height: "auto", aspectRatio: "8 / 5", objectFit: "cover" },
  cardText: { display: "grid", justifyItems: "start", gap: 4, padding: 10, fontSize: 13 },
  donut: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 },
  dl: { margin: 0 },
  dd: { margin: 0, marginBottom: 6, fontSize: 18, fontWeight: 700 },
  days: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10, gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [wide]: "repeat(4, minmax(0, 1fr))" } },
  day: { width: "100%", display: "grid", justifyItems: "center", padding: 14, color: "inherit", borderRadius: "var(--radius)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", fontSize: 13 },
  dayOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  route: { margin: 0, paddingInlineStart: 18, borderInlineStartWidth: 2, borderInlineStartStyle: "dashed", borderInlineStartColor: "var(--accent)", display: "grid", gap: 12, listStyle: "none" },
  stop: { display: "grid", justifyItems: "start", gap: 2 },
  tables: { display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 8 },
  table: { display: "grid", placeContent: "center", justifyItems: "center", minHeight: 62, padding: 2, color: "var(--ok)", borderRadius: "var(--radius-sm)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--ok)", backgroundColor: "color-mix(in srgb, var(--ok) 12%, var(--surface))" },
  tableBusy: { color: "var(--info)", borderColor: "var(--info)", backgroundColor: "color-mix(in srgb, var(--info) 14%, var(--surface))" },
  tableHeld: { color: "var(--warn)", borderColor: "var(--warn)", backgroundColor: "color-mix(in srgb, var(--warn) 14%, var(--surface))" },
});
