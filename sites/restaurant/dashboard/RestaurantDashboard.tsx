"use client";
import * as stylex from "@stylexjs/stylex";
import {
  AlertTriangle,
  Armchair,
  Bell,
  CalendarDays,
  CheckCheck,
  ChefHat,
  ChevronRight,
  Clock,
  Flame,
  LayoutDashboard,
  TrendingUp,
  UserPlus,
  Users,
  Utensils,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Calendar } from "@/components/Calendar";
import { DashFrame, type DashTab } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats, type Tone } from "@/components/dash/kit";
import { Autocomplete } from "@/components/fields";
import { DEFAULT_FORMAT, formatDateTime, parseISODate } from "@/lib/datetime";
import { ask } from "@/components/Confirm";
import { useDemoState } from "@/lib/demo-store";
import { money, type Lang } from "@/lib/i18n";
import { REST_ZONES } from "../content";
import {
  KITCHEN_STAGES,
  RD_COPY,
  TABLE_CYCLE,
  dishOf,
  seedRestaurantDash,
  type DiningTable,
  type KitchenStatus,
  type RestaurantDashState,
  type TableStatus,
} from "./content";

const TABLE_TONE: Record<TableStatus, Tone> = {
  free: "good",
  reserved: "info",
  occupied: "warn",
  cleaning: "plain",
};
const KITCHEN_TONE: Record<KitchenStatus, Tone> = {
  pending: "bad",
  cooking: "warn",
  ready: "good",
  served: "plain",
};
const KITCHEN_ICON = {
  pending: Clock,
  cooking: Flame,
  ready: Bell,
  served: CheckCheck,
};

function nextKitchen(status: KitchenStatus): KitchenStatus | null {
  const i = KITCHEN_STAGES.indexOf(status);
  return i >= 0 && i < KITCHEN_STAGES.length - 1 ? KITCHEN_STAGES[i + 1] : null;
}

export function RestaurantDashboard({ lang }: { lang: Lang }) {
  const { state, today, update, reset } = useDemoState<RestaurantDashState>("restaurant", seedRestaurantDash);
  const [tab, setTab] = useState("today");
  const [zoneFilter, setZoneFilter] = useState("all");
  const [metricMode, setMetricMode] = useState<"profit" | "revenue">("profit");
  const [tablePick, setTablePick] = useState<Record<string, string>>({});
  const [pickedDate, setPickedDate] = useState("");

  const activeDay = pickedDate || today;

  const cycleTable = (tableId: string) => {
    update((prev) => ({
      ...prev,
      tables: prev.tables.map((t) => {
        if (t.id !== tableId) return t;
        const next = TABLE_CYCLE[(TABLE_CYCLE.indexOf(t.status) + 1) % TABLE_CYCLE.length];
        return next === "free" || next === "cleaning"
          ? { ...t, status: next, guest: undefined, party: undefined }
          : { ...t, status: next };
      }),
    }));
  };

  const seatReservation = (resId: string, preferredTableId?: string) => {
    update((prev) => {
      const res = prev.reservations.find((r) => r.id === resId);
      if (!res || res.status === "seated") return prev;
      const targetTable = preferredTableId
        ? prev.tables.find((t) => t.id === preferredTableId && t.status === "free")
        : prev.tables.find((t) => t.status === "free" && t.seats >= res.party && t.zone === res.zone)
          ?? prev.tables.find((t) => t.status === "free" && t.seats >= res.party);
      if (!targetTable) return prev;
      return {
        ...prev,
        tables: prev.tables.map((t) =>
          t.id === targetTable.id ? { ...t, status: "occupied", guest: res.name, party: res.party } : t,
        ),
        reservations: prev.reservations.map((r) =>
          r.id === resId ? { ...r, status: "seated", tableId: targetTable.id } : r,
        ),
      };
    });
  };

  const advanceTicket = (ticketId: string) => {
    update((prev) => ({
      ...prev,
      tickets: prev.tickets.map((k) => {
        if (k.id !== ticketId) return k;
        const next = nextKitchen(k.status);
        return next ? { ...k, status: next } : k;
      }),
    }));
  };

  const restockIng = (ingId: string, amount: number) => {
    update((prev) => ({
      ...prev,
      ingredients: prev.ingredients.map((item) =>
        item.id === ingId ? { ...item, qty: Math.min(item.max, item.qty + amount) } : item,
      ),
    }));
  };

  const metrics = useMemo(() => {
    if (!state) return null;
    const occupiedCount = state.tables.filter((t) => t.status === "occupied").length;
    const freeTables = state.tables.filter((t) => t.status === "free");
    const waitingRes = state.reservations.filter((r) => r.date === today && r.status === "waiting");
    const activeTickets = state.tickets.filter((k) => k.status !== "served");
    const readyTickets = state.tickets.filter((k) => k.status === "ready");
    const lowIngredients = state.ingredients.filter((i) => i.qty <= i.min);

    const salesRows = state.sales
      .map((st) => {
        const d = dishOf(st.dishId);
        const unitMargin = d.price - st.cost;
        return {
          dishId: st.dishId,
          name: d.name[lang],
          price: d.price,
          cost: st.cost,
          sold: st.sold,
          unitMargin,
          revenue: d.price * st.sold,
          profit: unitMargin * st.sold,
        };
      })
      .sort((a, b) => (metricMode === "profit" ? b.profit - a.profit : b.revenue - a.revenue));
    const totalProfit = salesRows.reduce((sum, r) => sum + r.profit, 0);
    const topDish = salesRows[0];

    const hours = ["12:00", "18:00", "18:30", "19:00", "19:30"];
    const hourRows = hours.map((h) => ({
      label: h,
      value: state.reservations.filter((r) => r.date === today && r.time === h).reduce((s, r) => s + r.party, 0),
    }));
    const peakHour = [...hourRows].sort((a, b) => b.value - a.value)[0];

    const marks: Record<string, string> = {};
    for (const r of state.reservations) {
      const c = state.reservations.filter((x) => x.date === r.date).length;
      marks[r.date] = `${c}`;
    }

    return { occupiedCount, freeTables, waitingRes, activeTickets, readyTickets, lowIngredients, salesRows, totalProfit, topDish, hourRows, peakHour, marks };
  }, [state, today, lang, metricMode]);

  const zoneOptions = useMemo(
    () => [{ value: "all", label: RD_COPY.allZones[lang] }, ...REST_ZONES.map((z) => ({ value: z.value, label: z.label[lang] }))],
    [lang],
  );

  const tabs: DashTab[] = [
    { id: "today", label: RD_COPY.tabToday[lang], icon: LayoutDashboard },
    { id: "floor", label: RD_COPY.tabFloor[lang], icon: Armchair, badge: metrics?.waitingRes.length },
    { id: "kitchen", label: RD_COPY.tabKitchen[lang], icon: ChefHat, badge: metrics?.activeTickets.length },
    { id: "inventory", label: RD_COPY.tabInventory[lang], icon: TrendingUp, badge: metrics?.lowIngredients.length },
    { id: "calendar", label: RD_COPY.tabCalendar[lang], icon: CalendarDays },
  ];

  const renderTableCard = (t: DiningTable) => (
    <button key={t.id} type="button" onClick={() => { const next = TABLE_CYCLE[(TABLE_CYCLE.indexOf(t.status) + 1) % TABLE_CYCLE.length]; ask({ title: `${t.code}: ${RD_COPY.tableStatus[next][lang]}`, body: <strong>{RD_COPY.tableStatus[t.status][lang]} → {RD_COPY.tableStatus[next][lang]}</strong>, run: () => cycleTable(t.id) }); }} {...stylex.props(s.tableCard, tBorder[t.status])}>
      <div {...stylex.props(s.tableTop)}>
        <strong {...stylex.props(s.tableCode)}>{t.code}</strong>
        <Pill tone={TABLE_TONE[t.status]}>{RD_COPY.tableStatus[t.status][lang]}</Pill>
      </div>
      <span {...stylex.props(s.muted)}><Users size={13} aria-hidden /> {t.seats} {RD_COPY.seatsUnit[lang]}</span>
      {t.guest && (
        <span {...stylex.props(s.guestLine)}>
          {t.guest[lang]}{t.party ? ` (${t.party})` : ""}
        </span>
      )}
    </button>
  );

  return (
    <DashFrame lang={lang} site="restaurant" title={RD_COPY.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state && !!metrics} menu="side">
      {state && metrics && tab === "today" && (
        <>
          <Stats>
            <Stat label={RD_COPY.kpiOccupied[lang]} value={`${metrics.occupiedCount}/${state.tables.length}`} note={`${RD_COPY.kpiProfitNote[lang]}: ${money(metrics.totalProfit, lang)}`} tone="info" icon={Armchair} />
            <Stat label={RD_COPY.kpiWaiting[lang]} value={metrics.waitingRes.length} tone={metrics.waitingRes.length > 0 ? "warn" : "good"} icon={UserPlus} />
            <Stat label={RD_COPY.kpiKitchen[lang]} value={metrics.activeTickets.length} tone={metrics.readyTickets.length > 0 ? "warn" : "plain"} icon={ChefHat} />
            <Stat label={RD_COPY.kpiLowStock[lang]} value={metrics.lowIngredients.length} tone={metrics.lowIngredients.length > 0 ? "bad" : "good"} icon={AlertTriangle} />
          </Stats>

          <Panel title={RD_COPY.todoTitle[lang]} note={RD_COPY.todoNote[lang]}>
            {metrics.waitingRes.length === 0 && metrics.readyTickets.length === 0 && metrics.lowIngredients.length === 0 ? (
              <p {...stylex.props(s.muted)}>{RD_COPY.todoEmpty[lang]}</p>
            ) : (
              <div {...stylex.props(s.list)}>
                {metrics.readyTickets.map((k) => (
                  <div key={k.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowMeta)}>
                      <Pill tone="good"><Bell size={12} aria-hidden />{RD_COPY.kitchenStatus.ready[lang]}</Pill>
                      <strong>{RD_COPY.tableLabel[lang]} {k.tableCode} · {dishOf(k.dishId).name[lang]} x{k.qty}</strong>
                    </div>
                    <ActionButton primary onClick={() => advanceTicket(k.id)}>{RD_COPY.btnServed[lang]}</ActionButton>
                  </div>
                ))}
                {metrics.waitingRes.slice(0, 2).map((r) => {
                  const fitTable = metrics.freeTables.find((t) => t.seats >= r.party);
                  return (
                    <div key={r.id} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowMeta)}>
                        <Pill tone="warn">{r.time}</Pill>
                        <strong>{r.name[lang]} ({r.party} {RD_COPY.guestsUnit[lang]})</strong>
                        <span {...stylex.props(s.muted)}>{RD_COPY.zoneName(r.zone)[lang]}</span>
                      </div>
                      <ActionButton primary={!!fitTable} disabled={!fitTable} onClick={() => seatReservation(r.id, fitTable?.id)}>
                        {fitTable ? `${RD_COPY.btnSeat[lang]} ${fitTable.code}` : RD_COPY.noOpenTable[lang]}
                      </ActionButton>
                    </div>
                  );
                })}
                {metrics.lowIngredients.map((item) => (
                  <div key={item.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowMeta)}>
                      <Pill tone="bad"><AlertTriangle size={12} aria-hidden />{RD_COPY.lowTag[lang]}</Pill>
                      <strong>{item.name[lang]}</strong>
                      <span {...stylex.props(s.muted)}>{item.qty}/{item.min} {item.unit[lang]}</span>
                    </div>
                    <ActionButton disabled={item.qty >= item.max} onClick={() => restockIng(item.id, 10)}>{RD_COPY.btnRestock10[lang]}</ActionButton>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          <div {...stylex.props(s.twoCol)}>
            <Panel
              title={RD_COPY.chartProfitTitle[lang]}
              note={metrics.topDish ? `${RD_COPY.topProfitPrefix[lang]} ${metrics.topDish.name} (${money(metricMode === "profit" ? metrics.topDish.profit : metrics.topDish.revenue, lang)})` : undefined}
              action={
                <div {...stylex.props(s.btns)}>
                  <ActionButton aria-pressed={metricMode === "profit"} primary={metricMode === "profit"} onClick={() => setMetricMode("profit")}>{RD_COPY.modeProfit[lang]}</ActionButton>
                  <ActionButton aria-pressed={metricMode === "revenue"} primary={metricMode === "revenue"} onClick={() => setMetricMode("revenue")}>{RD_COPY.modeRevenue[lang]}</ActionButton>
                </div>
              }
            >
              <Bars
                label={RD_COPY.chartProfitTitle[lang]}
                rows={metrics.salesRows.map((r, i) => ({
                  label: r.name,
                  value: metricMode === "profit" ? r.profit : r.revenue,
                  tone: i === 0 ? "good" : "info",
                }))}
                format={(n) => money(n, lang)}
              />
            </Panel>
            <Panel
              title={RD_COPY.chartHoursTitle[lang]}
              note={`${RD_COPY.peakHourPrefix[lang]} ${metrics.peakHour.label} (${metrics.peakHour.value} ${RD_COPY.guestsUnit[lang]})`}
            >
              <Columns
                label={RD_COPY.chartHoursTitle[lang]}
                rows={metrics.hourRows.map((r) => ({ label: r.label, value: r.value, highlight: r.label === metrics.peakHour.label && r.value > 0 }))}
              />
            </Panel>
          </div>
        </>
      )}

      {state && metrics && tab === "floor" && (
        <div {...stylex.props(s.floorLayout)}>
          <Panel title={RD_COPY.floorTitle[lang]} note={RD_COPY.floorNote[lang]}>
            <div {...stylex.props(s.filterWrap)}>
              <Autocomplete lang={lang} label={RD_COPY.filterZoneLabel[lang]} options={zoneOptions} value={zoneFilter} onChange={setZoneFilter} />
            </div>
            <div {...stylex.props(s.zoneStack)}>
              {REST_ZONES.filter((z) => zoneFilter === "all" || z.value === zoneFilter).map((z) => (
                <div key={z.value} {...stylex.props(s.zoneGroup)}>
                  <h3 {...stylex.props(s.zoneHeading)}>{z.label[lang]}</h3>
                  <div {...stylex.props(s.tableGrid)}>
                    {state.tables.filter((t) => t.zone === z.value).map(renderTableCard)}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title={RD_COPY.queueTitle[lang]} note={RD_COPY.queueNote[lang]}>
            <div {...stylex.props(s.list)}>
              {state.reservations.filter((r) => r.date === today).map((r) => {
                const eligible = metrics.freeTables
                  .filter((t) => t.seats >= r.party)
                  .map((t) => ({ value: t.id, label: `${t.code} · ${t.seats} ${RD_COPY.seatsUnit[lang]} · ${RD_COPY.zoneName(t.zone)[lang]}` }));
                const chosen = tablePick[r.id] && eligible.some((e) => e.value === tablePick[r.id])
                  ? tablePick[r.id]
                  : (eligible[0]?.value ?? "");
                return (
                  <div key={r.id} {...stylex.props(s.queueCard)}>
                    <div {...stylex.props(s.rowMeta)}>
                      <Pill tone={r.status === "seated" ? "good" : "warn"}>{r.time}</Pill>
                      <strong>{r.name[lang]}</strong>
                      <span {...stylex.props(s.muted)}>{r.party} {RD_COPY.guestsUnit[lang]} · {RD_COPY.zoneName(r.zone)[lang]}</span>
                    </div>
                    {r.status === "seated" ? (
                      <Pill tone="good">
                        {RD_COPY.seatedTag[lang]} {state.tables.find((t) => t.id === r.tableId)?.code ?? ""}
                      </Pill>
                    ) : eligible.length > 0 ? (
                      <div {...stylex.props(s.assignBox)}>
                        <Autocomplete
                          lang={lang}
                          label={RD_COPY.pickTableLabel[lang]}
                          options={eligible}
                          value={chosen}
                          onChange={(v) => setTablePick((prev) => ({ ...prev, [r.id]: v }))}
                        />
                        <ActionButton primary onClick={() => seatReservation(r.id, chosen)}>
                          <UserPlus size={14} aria-hidden />{RD_COPY.btnSeat[lang]}
                        </ActionButton>
                      </div>
                    ) : (
                      <Pill tone="bad">{RD_COPY.noOpenTable[lang]}</Pill>
                    )}
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      )}

      {state && metrics && tab === "kitchen" && (
        <Panel title={RD_COPY.kitchenTitle[lang]} note={RD_COPY.kitchenNote[lang]}>
          <div {...stylex.props(s.boardScroll)}>
            <div {...stylex.props(s.board)}>
              {KITCHEN_STAGES.map((stage) => {
                const Icon = KITCHEN_ICON[stage];
                const items = state.tickets.filter((k) => k.status === stage);
                return (
                  <div key={stage} {...stylex.props(s.col)}>
                    <div {...stylex.props(s.colHead)}>
                      <Pill tone={KITCHEN_TONE[stage]}>
                        <Icon size={13} aria-hidden />
                        {RD_COPY.kitchenStatus[stage][lang]}
                      </Pill>
                      <strong>{items.length}</strong>
                    </div>
                    <div {...stylex.props(s.colItems)}>
                      {items.map((k) => {
                        const next = nextKitchen(k.status);
                        return (
                          <article key={k.id} {...stylex.props(s.ticket)}>
                            <div {...stylex.props(s.ticketTop)}>
                              <strong>{RD_COPY.tableLabel[lang]} {k.tableCode}</strong>
                              <span {...stylex.props(s.muted)}>{k.orderedAt}</span>
                            </div>
                            <div {...stylex.props(s.ticketDish)}>
                              <Utensils size={14} aria-hidden />
                              <span>{dishOf(k.dishId).name[lang]} x{k.qty}</span>
                            </div>
                            {k.note && <span {...stylex.props(s.muted)}>{k.note[lang]}</span>}
                            {next && (
                              <ActionButton primary={stage === "ready" || stage === "pending"} onClick={() => advanceTicket(k.id)}>
                                {RD_COPY.kitchenStatus[next][lang]}
                                <ChevronRight size={14} aria-hidden />
                              </ActionButton>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Panel>
      )}

      {state && metrics && tab === "inventory" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={RD_COPY.profitTitle[lang]} note={RD_COPY.profitNote[lang]}>
            <div {...stylex.props(s.tableScroll)}>
              <table {...stylex.props(s.tbl)}>
                <thead>
                  <tr>
                    <th {...stylex.props(s.th)}>{RD_COPY.colDish[lang]}</th>
                    <th {...stylex.props(s.thNum)}>{RD_COPY.colSold[lang]}</th>
                    <th {...stylex.props(s.thNum)}>{RD_COPY.colMargin[lang]}</th>
                    <th {...stylex.props(s.thNum)}>{RD_COPY.colProfit[lang]}</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.salesRows.map((r) => (
                    <tr key={r.dishId}>
                      <td {...stylex.props(s.td)}>{r.name}</td>
                      <td {...stylex.props(s.tdNum)}>{r.sold}</td>
                      <td {...stylex.props(s.tdNum)}>{money(r.unitMargin, lang)}</td>
                      <td {...stylex.props(s.tdNum)}><strong>{money(r.profit, lang)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <Panel title={RD_COPY.stockTitle[lang]} note={RD_COPY.stockNote[lang]}>
            <div {...stylex.props(s.list)}>
              {state.ingredients.map((item) => {
                const low = item.qty <= item.min;
                const pct = `${Math.min(100, Math.round((item.qty / item.max) * 100))}%`;
                return (
                  <div key={item.id} {...stylex.props(s.ingRow)}>
                    <div {...stylex.props(s.ingInfo)}>
                      <div {...stylex.props(s.rowMeta)}>
                        <strong>{item.name[lang]}</strong>
                        <Pill tone={low ? "bad" : "good"}>{low ? RD_COPY.lowTag[lang] : RD_COPY.okTag[lang]}</Pill>
                      </div>
                      <span {...stylex.props(s.muted)}>{item.qty} / {item.max} {item.unit[lang]}</span>
                      <div aria-hidden {...stylex.props(s.track)}>
                        <div {...stylex.props(s.fill(pct), low && s.fillLow)} />
                      </div>
                    </div>
                    <div {...stylex.props(s.btns)}>
                      <ActionButton disabled={item.qty >= item.max} onClick={() => restockIng(item.id, 10)}>{RD_COPY.btnRestock10[lang]}</ActionButton>
                      <ActionButton disabled={item.qty >= item.max} primary={low} onClick={() => restockIng(item.id, 25)}>{RD_COPY.btnRestock25[lang]}</ActionButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      )}

      {state && metrics && tab === "calendar" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={RD_COPY.calTitle[lang]} note={RD_COPY.calNote[lang]}>
            <Calendar
              lang={lang}
              value={activeDay}
              marks={metrics.marks}
              isDisabled={(iso) => parseISODate(iso).getDay() === 1}
              onSelect={setPickedDate}
            />
          </Panel>
          <Panel title={`${RD_COPY.calSelected[lang]} ${activeDay ? formatDateTime(activeDay, DEFAULT_FORMAT.date[lang]) : "-"}`}>
            {activeDay && parseISODate(activeDay).getDay() === 1 ? (
              <p {...stylex.props(s.muted)}>{RD_COPY.calClosed[lang]}</p>
            ) : state.reservations.filter((r) => r.date === activeDay).length === 0 ? (
              <p {...stylex.props(s.muted)}>{RD_COPY.calEmpty[lang]}</p>
            ) : (
              <div {...stylex.props(s.list)}>
                {state.reservations
                  .filter((r) => r.date === activeDay)
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((r) => (
                    <div key={r.id} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowMeta)}>
                        <Pill tone={r.status === "seated" ? "good" : "warn"}>{r.time}</Pill>
                        <strong>{r.name[lang]}</strong>
                        <span {...stylex.props(s.muted)}>{r.party} {RD_COPY.guestsUnit[lang]} · {RD_COPY.zoneName(r.zone)[lang]}</span>
                      </div>
                      <Pill tone={r.status === "seated" ? "good" : "info"}>
                        {r.status === "seated" ? RD_COPY.seatedTag[lang] : RD_COPY.kpiWaiting[lang]}
                      </Pill>
                    </div>
                  ))}
              </div>
            )}
          </Panel>
        </div>
      )}
    </DashFrame>
  );
}

const tBorder = stylex.create({
  free: { borderLeftColor: "#1f9d57" },
  reserved: { borderLeftColor: "#2f6fe0" },
  occupied: { borderLeftColor: "#d99000" },
  cleaning: { borderLeftColor: "#8b7d6f" },
});

const s = stylex.create({
  twoCol: { display: "grid", gap: 16, gridTemplateColumns: { default: "minmax(0, 1fr)", "@media (min-width: 900px)": "repeat(2, minmax(0, 1fr))" } },
  floorLayout: { display: "grid", gap: 16, gridTemplateColumns: { default: "minmax(0, 1fr)", "@media (min-width: 1020px)": "1.25fr 0.75fr" }, alignItems: "start" },
  muted: { fontSize: 13, color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: 4 },
  list: { display: "grid", gap: 10 },
  row: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, padding: 12, borderRadius: 10, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  rowMeta: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, minWidth: 0 },
  btns: { display: "flex", flexWrap: "wrap", gap: 6 },
  filterWrap: { maxWidth: 300 },
  zoneStack: { display: "grid", gap: 14 },
  zoneGroup: { display: "grid", gap: 8 },
  zoneHeading: { fontSize: 14, color: "var(--accent)" },
  tableGrid: { display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))" },
  tableCard: {
    display: "grid", gap: 6, padding: 12, textAlign: "start", borderRadius: 12, minHeight: 86,
    backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    borderLeftWidth: 4, transition: "transform 160ms, border-color 200ms",
    transform: { default: "none", ":active": "scale(0.97)" },
  },
  tableTop: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 },
  tableCode: { fontSize: 16 },
  guestLine: { fontSize: 13, fontWeight: 600, color: "var(--ink)" },
  queueCard: { display: "grid", gap: 10, padding: 12, borderRadius: 12, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  assignBox: { display: "grid", gap: 8 },
  boardScroll: { overflowX: "auto", paddingBottom: 4 },
  board: { display: "grid", gap: 12, gridTemplateColumns: "repeat(4, minmax(220px, 1fr))" },
  col: { display: "grid", gap: 10, alignContent: "start", padding: 10, borderRadius: 12, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  colHead: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  colItems: { display: "grid", gap: 8 },
  ticket: { display: "grid", gap: 8, padding: 12, borderRadius: 10, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  ticketTop: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  ticketDish: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600 },
  tableScroll: { overflowX: "auto" },
  tbl: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { textAlign: "start", paddingBlock: 8, paddingInline: 6, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", color: "var(--muted)" },
  thNum: { textAlign: "end", paddingBlock: 8, paddingInline: 6, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", color: "var(--muted)", whiteSpace: "nowrap" },
  td: { paddingBlock: 10, paddingInline: 6, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  tdNum: { textAlign: "end", paddingBlock: 10, paddingInline: 6, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)", whiteSpace: "nowrap" },
  ingRow: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, padding: 12, borderRadius: 12, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  ingInfo: { display: "grid", gap: 6, flex: "1 1 200px", minWidth: 0 },
  track: { height: 10, borderRadius: 99, backgroundColor: "color-mix(in srgb, var(--muted) 18%, transparent)", overflow: "hidden" },
  fill: (width: string) => ({ height: "100%", width, borderRadius: 99, backgroundColor: "#1f9d57", transition: "width 400ms" }),
  fillLow: { backgroundColor: "#d13b3b" },
});
