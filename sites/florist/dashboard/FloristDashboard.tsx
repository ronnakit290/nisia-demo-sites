"use client";
import * as stylex from "@stylexjs/stylex";
import {
  AlertTriangle,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Flower2,
  Inbox,
  LayoutDashboard,
  MapPin,
  PackageCheck,
  Receipt,
  Truck,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Calendar } from "@/components/Calendar";
import { DashFrame, type DashTab } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats, type Tone } from "@/components/dash/kit";
import { Autocomplete } from "@/components/fields";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { money, type Lang } from "@/lib/i18n";
import {
  FD_COPY,
  STAGE_ORDER,
  productOf,
  seedFloristDash,
  type FloristDashState,
  type FloristOrder,
  type OrderStage,
  type SlipStatus,
  type SlotId,
} from "./content";

const STAGE_TONE: Record<OrderStage, Tone> = {
  received: "info",
  arranging: "warn",
  delivering: "warn",
  proof_sent: "good",
};
const SLIP_TONE: Record<SlipStatus, Tone> = {
  pending: "warn",
  approved: "good",
  rejected: "bad",
};
const STAGE_ICON = {
  received: Inbox,
  arranging: Flower2,
  delivering: Truck,
  proof_sent: Camera,
};

function nextStageOf(stage: OrderStage): OrderStage | null {
  const i = STAGE_ORDER.indexOf(stage);
  return i >= 0 && i < STAGE_ORDER.length - 1 ? STAGE_ORDER[i + 1] : null;
}

export function FloristDashboard({ lang }: { lang: Lang }) {
  const { state, today, update, reset } = useDemoState<FloristDashState>("florist", seedFloristDash);
  const [tab, setTab] = useState("today");
  const [filterVal, setFilterVal] = useState("all");
  const [pickedDate, setPickedDate] = useState("");

  const activeDay = pickedDate || today;

  const advanceOrder = (orderId: string) => {
    update((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;
      const nextStage = nextStageOf(target.stage);
      if (!nextStage) return prev;
      const shouldDeduct = !target.stockDeducted && nextStage === "arranging";
      const nextStock = shouldDeduct
        ? prev.stock.map((item) => {
            const use = target.uses.find((u) => u.stockId === item.id);
            return use ? { ...item, qty: Math.max(0, item.qty - use.qty) } : item;
          })
        : prev.stock;
      return {
        stock: nextStock,
        orders: prev.orders.map((o) =>
          o.id === orderId ? { ...o, stage: nextStage, stockDeducted: o.stockDeducted || shouldDeduct } : o,
        ),
      };
    });
  };

  const setSlip = (orderId: string, slipStatus: SlipStatus) => {
    update((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, slipStatus } : o)),
    }));
  };

  const restock = (stockId: string, amount: number) => {
    update((prev) => ({
      ...prev,
      stock: prev.stock.map((item) =>
        item.id === stockId ? { ...item, qty: Math.min(item.max, item.qty + amount) } : item,
      ),
    }));
  };

  const metrics = useMemo(() => {
    if (!state) return null;
    const todayOrders = state.orders
      .filter((o) => o.date === today)
      .sort((a, b) => a.time.localeCompare(b.time) || a.venue[lang].localeCompare(b.venue[lang]));
    const openOrders = state.orders.filter((o) => o.stage !== "proof_sent");
    const pendingSlips = state.orders.filter((o) => o.slipStatus === "pending");
    const approvedRevenue = state.orders
      .filter((o) => o.slipStatus === "approved")
      .reduce((sum, o) => sum + productOf(o.productId).price, 0);
    const lowStock = state.stock.filter((s) => s.qty <= s.min);

    const slotRows = (["morning", "afternoon", "evening"] as SlotId[]).map((slot) => ({
      slot,
      label: FD_COPY.slotNames[slot][lang],
      value: todayOrders.filter((o) => o.slot === slot).length,
    }));
    const peakSlot = [...slotRows].sort((a, b) => b.value - a.value)[0];

    const catTotals: Record<string, number> = {};
    for (const o of state.orders.filter((x) => x.slipStatus === "approved")) {
      const p = productOf(o.productId);
      catTotals[p.category] = (catTotals[p.category] ?? 0) + p.price;
    }
    const catRows = Object.entries(FD_COPY.catNames)
      .map(([cat, name]) => ({ label: name[lang], value: catTotals[cat] ?? 0 }))
      .sort((a, b) => b.value - a.value);
    const topCat = catRows[0];

    const marks: Record<string, string> = {};
    for (const o of state.orders) {
      const count = state.orders.filter((x) => x.date === o.date).length;
      marks[o.date] = `${count}`;
    }

    return { todayOrders, openOrders, pendingSlips, approvedRevenue, lowStock, slotRows, peakSlot, catRows, topCat, marks };
  }, [state, today, lang]);

  const filterOptions = useMemo(() => {
    const base = [
      { value: "all", label: FD_COPY.filterAll[lang] },
      ...STAGE_ORDER.map((st) => ({ value: `stage:${st}`, label: FD_COPY.stageNames[st][lang] })),
    ];
    if (!state) return base;
    const venues = Array.from(new Set(state.orders.map((o) => o.venue[lang]))).map((v) => ({
      value: `venue:${v}`,
      label: v,
    }));
    return [...base, ...venues];
  }, [state, lang]);

  const tabs: DashTab[] = [
    { id: "today", label: FD_COPY.tabToday[lang], icon: LayoutDashboard },
    { id: "orders", label: FD_COPY.tabOrders[lang], icon: Truck, badge: metrics?.openOrders.length },
    { id: "slips", label: FD_COPY.tabSlips[lang], icon: Receipt, badge: metrics?.pendingSlips.length },
    { id: "stock", label: FD_COPY.tabStock[lang], icon: Flower2, badge: metrics?.lowStock.length },
    { id: "calendar", label: FD_COPY.tabCalendar[lang], icon: CalendarDays },
  ];

  const sortedOrders = useMemo(() => {
    if (!state) return [];
    return [...state.orders]
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time) || a.venue[lang].localeCompare(b.venue[lang]))
      .filter((o) => {
        if (filterVal === "all") return true;
        if (filterVal.startsWith("stage:")) return o.stage === filterVal.slice(6);
        if (filterVal.startsWith("venue:")) return o.venue[lang] === filterVal.slice(6);
        return true;
      });
  }, [state, filterVal, lang]);

  const renderOrderRow = (o: FloristOrder, showDate = false) => {
    const p = productOf(o.productId);
    const next = nextStageOf(o.stage);
    const Icon = STAGE_ICON[o.stage];
    const stepIdx = STAGE_ORDER.indexOf(o.stage);
    return (
      <article key={o.id} {...stylex.props(s.orderCard)}>
        <div {...stylex.props(s.orderTop)}>
          <div {...stylex.props(s.timeBadge)}>
            <Clock size={14} aria-hidden />
            <span>{showDate ? `${formatDateTime(o.date, DEFAULT_FORMAT.date[lang])} · ${o.time}` : o.time}</span>
            <Pill tone="plain">{FD_COPY.slotNames[o.slot][lang]}</Pill>
          </div>
          <div {...stylex.props(s.orderPills)}>
            <Pill tone={SLIP_TONE[o.slipStatus]}>{FD_COPY.slipNames[o.slipStatus][lang]}</Pill>
            <Pill tone={STAGE_TONE[o.stage]}>
              <Icon size={12} aria-hidden />
              {FD_COPY.stageNames[o.stage][lang]}
            </Pill>
          </div>
        </div>
        <div {...stylex.props(s.orderBody)}>
          <div {...stylex.props(s.orderInfo)}>
            <strong {...stylex.props(s.orderTitle)}>{o.id} · {p.name[lang]}</strong>
            <span {...stylex.props(s.venueLine)}><MapPin size={14} aria-hidden />{o.venue[lang]}</span>
            <span {...stylex.props(s.muted)}>{FD_COPY.ribbonLabel[lang]}: {o.ribbon[lang]}</span>
            <span {...stylex.props(s.muted)}>{o.customer[lang]} · {o.phone} · {money(p.price, lang)}</span>
          </div>
          <div {...stylex.props(s.orderAct)}>
            <Pill tone={o.stockDeducted ? "good" : "plain"}>
              {o.stockDeducted ? FD_COPY.stockDeductedTag[lang] : FD_COPY.stockPendingTag[lang]}
            </Pill>
            {next ? (
              <ActionButton primary onClick={() => advanceOrder(o.id)}>
                {FD_COPY.stageNames[next][lang]}
                <ChevronRight size={15} aria-hidden />
              </ActionButton>
            ) : (
              <Pill tone="good"><PackageCheck size={14} aria-hidden />{FD_COPY.btnDone[lang]}</Pill>
            )}
          </div>
        </div>
        <div aria-hidden {...stylex.props(s.steps)}>
          {STAGE_ORDER.map((st, idx) => (
            <span key={st} {...stylex.props(s.stepBar, idx <= stepIdx && s.stepBarOn)} />
          ))}
        </div>
      </article>
    );
  };

  return (
    <DashFrame lang={lang} site="florist" title={FD_COPY.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state && !!metrics} menu="top">
      {state && metrics && tab === "today" && (
        <>
          <Stats>
            <Stat label={FD_COPY.kpiTodayOrders[lang]} value={metrics.todayOrders.length} note={FD_COPY.kpiTodayNote[lang]} tone="info" icon={Truck} />
            <Stat label={FD_COPY.kpiPendingSlips[lang]} value={metrics.pendingSlips.length} note={FD_COPY.kpiPendingNote[lang]} tone={metrics.pendingSlips.length > 0 ? "warn" : "good"} icon={Receipt} />
            <Stat label={FD_COPY.kpiRevenue[lang]} value={money(metrics.approvedRevenue, lang)} note={FD_COPY.kpiRevenueNote[lang]} tone="good" icon={Check} />
            <Stat label={FD_COPY.kpiLowStock[lang]} value={metrics.lowStock.length} note={FD_COPY.kpiLowStockNote[lang]} tone={metrics.lowStock.length > 0 ? "bad" : "good"} icon={AlertTriangle} />
          </Stats>

          <Panel title={FD_COPY.todoTitle[lang]} note={FD_COPY.todoNote[lang]}>
            {metrics.pendingSlips.length === 0 && metrics.lowStock.length === 0 && metrics.todayOrders.every((o) => o.stage === "proof_sent") ? (
              <p {...stylex.props(s.muted)}>{FD_COPY.todoEmpty[lang]}</p>
            ) : (
              <div {...stylex.props(s.todoList)}>
                {metrics.pendingSlips.map((o) => (
                  <div key={`slip-${o.id}`} {...stylex.props(s.todoRow)}>
                    <div {...stylex.props(s.todoMeta)}>
                      <Pill tone="warn"><Receipt size={12} aria-hidden />{FD_COPY.tabSlips[lang]}</Pill>
                      <strong>{o.id} · {o.slipRef}</strong>
                      <span {...stylex.props(s.muted)}>{money(productOf(o.productId).price, lang)} · {o.customer[lang]}</span>
                    </div>
                    <div {...stylex.props(s.todoBtns)}>
                      <ActionButton primary onClick={() => setSlip(o.id, "approved")}><Check size={14} aria-hidden />{FD_COPY.btnApproveSlip[lang]}</ActionButton>
                      <ActionButton direct onClick={() => setTab("slips")}>{FD_COPY.btnOpenTab[lang]}</ActionButton>
                    </div>
                  </div>
                ))}
                {metrics.todayOrders.filter((o) => o.stage !== "proof_sent").slice(0, 2).map((o) => {
                  const next = nextStageOf(o.stage);
                  return (
                    <div key={`ord-${o.id}`} {...stylex.props(s.todoRow)}>
                      <div {...stylex.props(s.todoMeta)}>
                        <Pill tone={STAGE_TONE[o.stage]}>{o.time}</Pill>
                        <strong>{o.id} · {o.venue[lang]}</strong>
                        <span {...stylex.props(s.muted)}>{productOf(o.productId).name[lang]}</span>
                      </div>
                      {next && (
                        <ActionButton primary onClick={() => advanceOrder(o.id)}>
                          {FD_COPY.stageNames[next][lang]}
                          <ChevronRight size={14} aria-hidden />
                        </ActionButton>
                      )}
                    </div>
                  );
                })}
                {metrics.lowStock.map((item) => (
                  <div key={`stk-${item.id}`} {...stylex.props(s.todoRow)}>
                    <div {...stylex.props(s.todoMeta)}>
                      <Pill tone="bad"><AlertTriangle size={12} aria-hidden />{FD_COPY.stockLow[lang]}</Pill>
                      <strong>{item.name[lang]}</strong>
                      <span {...stylex.props(s.muted)}>{item.qty} / {item.min} {item.unit[lang]}</span>
                    </div>
                    <ActionButton onClick={() => restock(item.id, 20)}>{FD_COPY.btnRestock20[lang]}</ActionButton>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          <div {...stylex.props(s.twoCol)}>
            <Panel
              title={FD_COPY.chartSlotTitle[lang]}
              note={`${FD_COPY.peakSlotPrefix[lang]} ${metrics.peakSlot.label} (${metrics.peakSlot.value} ${FD_COPY.ordersUnit[lang]})`}
            >
              <Columns
                label={FD_COPY.chartSlotTitle[lang]}
                rows={metrics.slotRows.map((r) => ({ label: r.label, value: r.value, highlight: r.slot === metrics.peakSlot.slot && r.value > 0 }))}
              />
            </Panel>
            <Panel
              title={FD_COPY.chartCatTitle[lang]}
              note={metrics.topCat?.value > 0 ? `${FD_COPY.topCatPrefix[lang]} ${metrics.topCat.label} (${money(metrics.topCat.value, lang)})` : FD_COPY.noRevenueYet[lang]}
            >
              <Bars
                label={FD_COPY.chartCatTitle[lang]}
                rows={metrics.catRows.map((r, i) => ({ label: r.label, value: r.value, tone: i === 0 && r.value > 0 ? "good" : "info" }))}
                format={(n) => money(n, lang)}
              />
            </Panel>
          </div>
        </>
      )}

      {state && metrics && tab === "orders" && (
        <Panel title={FD_COPY.ordersTitle[lang]} note={FD_COPY.ordersNote[lang]}>
          <div {...stylex.props(s.filterBar)}>
            <Autocomplete
              lang={lang}
              label={FD_COPY.filterVenueLabel[lang]}
              options={filterOptions}
              value={filterVal}
              onChange={setFilterVal}
            />
          </div>
          <div {...stylex.props(s.orderList)}>
            {sortedOrders.map((o) => renderOrderRow(o, true))}
          </div>
        </Panel>
      )}

      {state && metrics && tab === "slips" && (
        <Panel title={FD_COPY.slipsTitle[lang]} note={FD_COPY.slipsNote[lang]}>
          <div {...stylex.props(s.slipGrid)}>
            {state.orders.map((o) => {
              const p = productOf(o.productId);
              return (
                <article key={o.id} {...stylex.props(s.slipCard)}>
                  <div {...stylex.props(s.slipMock)}>
                    <div {...stylex.props(s.slipMockHead)}>
                      <Receipt size={16} aria-hidden />
                      <strong>{FD_COPY.slipBoxTitle[lang]}</strong>
                    </div>
                    <div {...stylex.props(s.slipLine)}><span>{FD_COPY.slipRefLabel[lang]}</span><strong>{o.slipRef}</strong></div>
                    <div {...stylex.props(s.slipLine)}><span>{FD_COPY.slipAmountLabel[lang]}</span><strong>{money(p.price, lang)}</strong></div>
                    <div {...stylex.props(s.slipLine)}><span>{FD_COPY.slipSenderLabel[lang]}</span><span>{o.customer[lang]}</span></div>
                    <div {...stylex.props(s.slipLine)}><span>{FD_COPY.slipTimeLabel[lang]}</span><span>{o.slipTime}</span></div>
                  </div>
                  <div {...stylex.props(s.slipFoot)}>
                    <div>
                      <strong>{o.id} · {p.name[lang]}</strong>
                      <div><Pill tone={SLIP_TONE[o.slipStatus]}>{FD_COPY.slipNames[o.slipStatus][lang]}</Pill></div>
                    </div>
                    <div {...stylex.props(s.todoBtns)}>
                      <ActionButton primary disabled={o.slipStatus === "approved"} onClick={() => setSlip(o.id, "approved")}>
                        <Check size={14} aria-hidden />{FD_COPY.btnApproveSlip[lang]}
                      </ActionButton>
                      <ActionButton disabled={o.slipStatus === "rejected"} onClick={() => setSlip(o.id, "rejected")}>
                        <X size={14} aria-hidden />{FD_COPY.btnRejectSlip[lang]}
                      </ActionButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Panel>
      )}

      {state && metrics && tab === "stock" && (
        <Panel title={FD_COPY.stockTitle[lang]} note={FD_COPY.stockNote[lang]}>
          <div {...stylex.props(s.stockList)}>
            {state.stock.map((item) => {
              const low = item.qty <= item.min;
              const openCount = state.orders.filter((o) => !o.stockDeducted && o.uses.some((u) => u.stockId === item.id)).length;
              const pct = `${Math.min(100, Math.round((item.qty / item.max) * 100))}%`;
              return (
                <div key={item.id} {...stylex.props(s.stockRow)}>
                  <div {...stylex.props(s.stockInfo)}>
                    <div {...stylex.props(s.stockTitleLine)}>
                      <strong>{item.name[lang]}</strong>
                      <Pill tone={low ? "bad" : "good"}>{low ? FD_COPY.stockLow[lang] : FD_COPY.stockOk[lang]}</Pill>
                    </div>
                    <span {...stylex.props(s.muted)}>
                      {item.qty} / {item.max} {item.unit[lang]} · {FD_COPY.stockUsedBy[lang]}: {openCount}
                    </span>
                    <div aria-hidden {...stylex.props(s.meterTrack)}>
                      <div {...stylex.props(s.meterFill(pct), low && s.meterLow)} />
                    </div>
                  </div>
                  <div {...stylex.props(s.todoBtns)}>
                    <ActionButton onClick={() => restock(item.id, 20)}>{FD_COPY.btnRestock20[lang]}</ActionButton>
                    <ActionButton primary={low} onClick={() => restock(item.id, 50)}>{FD_COPY.btnRestock50[lang]}</ActionButton>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      )}

      {state && metrics && tab === "calendar" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={FD_COPY.calTitle[lang]} note={FD_COPY.calNote[lang]}>
            <Calendar lang={lang} value={activeDay} marks={metrics.marks} onSelect={setPickedDate} />
          </Panel>
          <Panel title={`${FD_COPY.selectedDate[lang]} ${activeDay ? formatDateTime(activeDay, DEFAULT_FORMAT.date[lang]) : "-"}`}>
            <div {...stylex.props(s.orderList)}>
              {state.orders.filter((o) => o.date === activeDay).sort((a, b) => a.time.localeCompare(b.time)).length === 0 ? (
                <p {...stylex.props(s.muted)}>{FD_COPY.calEmpty[lang]}</p>
              ) : (
                state.orders
                  .filter((o) => o.date === activeDay)
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((o) => renderOrderRow(o, false))
              )}
            </div>
          </Panel>
        </div>
      )}
    </DashFrame>
  );
}

const s = stylex.create({
  twoCol: { display: "grid", gap: 16, gridTemplateColumns: { default: "minmax(0, 1fr)", "@media (min-width: 900px)": "repeat(2, minmax(0, 1fr))" } },
  muted: { fontSize: 13, color: "var(--muted)" },
  todoList: { display: "grid", gap: 10 },
  todoRow: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, padding: 12, borderRadius: 12, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  todoMeta: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, minWidth: 0 },
  todoBtns: { display: "flex", flexWrap: "wrap", gap: 8 },
  filterBar: { maxWidth: 360 },
  orderList: { display: "grid", gap: 12 },
  orderCard: { display: "grid", gap: 10, padding: 14, borderRadius: 14, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", transition: "border-color 200ms" },
  orderTop: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 },
  timeBadge: { display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700 },
  orderPills: { display: "flex", flexWrap: "wrap", gap: 6 },
  orderBody: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 },
  orderInfo: { display: "grid", gap: 3, minWidth: 0 },
  orderTitle: { fontSize: 15 },
  venueLine: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 600, color: "var(--brand)" },
  orderAct: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 },
  steps: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 },
  stepBar: { height: 5, borderRadius: 99, backgroundColor: "color-mix(in srgb, var(--muted) 22%, transparent)", transition: "background-color 250ms" },
  stepBarOn: { backgroundColor: "var(--brand)" },
  slipGrid: { display: "grid", gap: 14, gridTemplateColumns: { default: "minmax(0, 1fr)", "@media (min-width: 720px)": "repeat(2, minmax(0, 1fr))" } },
  slipCard: { display: "grid", gap: 12, padding: 14, borderRadius: 14, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  slipMock: { display: "grid", gap: 6, padding: 12, borderRadius: 12, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "dashed", borderColor: "var(--brand)" },
  slipMockHead: { display: "flex", alignItems: "center", gap: 6, color: "var(--brand)", fontSize: 13, paddingBottom: 4, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  slipLine: { display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13 },
  slipFoot: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 },
  stockList: { display: "grid", gap: 10 },
  stockRow: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: 14, borderRadius: 14, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  stockInfo: { display: "grid", gap: 6, flex: "1 1 240px", minWidth: 0 },
  stockTitleLine: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 },
  meterTrack: { height: 10, borderRadius: 99, backgroundColor: "color-mix(in srgb, var(--muted) 18%, transparent)", overflow: "hidden" },
  meterFill: (width: string) => ({ height: "100%", width, borderRadius: 99, backgroundColor: "#1f9d57", transition: "width 400ms" }),
  meterLow: { backgroundColor: "#d13b3b" },
});
