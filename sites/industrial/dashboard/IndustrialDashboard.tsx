"use client";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import {
  AlertTriangle, ArrowRight, BarChart3, CalendarDays, Check,
  Kanban, LayoutDashboard, PhoneCall, Wrench,
} from "lucide-react";
import { money, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, daysBetween, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { DashFrame } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats } from "@/components/dash/kit";
import { Autocomplete } from "@/components/fields";
import { Calendar } from "@/components/Calendar";
import { IND_DASH_TEXT, seedIndustrial, STAGES, type Deal, type Stage } from "./data";

export function IndustrialDashboard({ lang }: { lang: Lang }) {
  const T = IND_DASH_TEXT;
  const { state, today, update, reset } = useDemoState("industrial", seedIndustrial);
  const [tab, setTab] = useState("today");
  const [team, setTeam] = useState("all");
  const [pickedDay, setPickedDay] = useState("");

  const teamOptions = useMemo(() => [
    { value: "all", label: T.teams.all[lang] },
    { value: "a", label: T.teams.a[lang] },
    { value: "b", label: T.teams.b[lang] },
  ], [lang, T.teams]);

  const advanceDeal = (id: string) => update((s) => ({
    ...s,
    deals: s.deals.map((d) => {
      if (d.id !== id) return d;
      const idx = STAGES.indexOf(d.stage);
      if (idx < 0 || idx >= STAGES.length - 1) return d;
      return { ...d, stage: STAGES[idx + 1] };
    }),
  }));

  const markFollowed = (id: string) => update((s) => ({
    ...s,
    deals: s.deals.map((d) => (d.id === id ? { ...d, followedUpToday: true, daysSinceFollowUp: 0 } : d)),
  }));

  const schedulePm = (id: string) => update((s) => ({
    ...s,
    pms: s.pms.map((p) => (p.id === id ? { ...p, scheduled: true } : p)),
  }));

  const deals = state?.deals ?? [];
  const pms = state?.pms ?? [];
  const filteredDeals = team === "all" ? deals : deals.filter((d) => d.teamId === team);
  const staleQuotes = deals.filter((d) => d.stage === "quote" && !d.followedUpToday && d.daysSinceFollowUp >= 3);
  const atRiskDeals = today ? deals.filter((d) => d.stage !== "install" && daysBetween(today, d.dueDate) <= 4) : [];
  const duePms = pms.filter((p) => !p.scheduled);
  const totalValue = deals.reduce((acc, d) => acc + d.value, 0);

  const stageRows = STAGES.map((st) => ({
    label: T.stages[st][lang],
    value: deals.filter((d) => d.stage === st).reduce((a, b) => a + b.value, 0),
    tone: st === "quote" ? "warn" as const : st === "install" ? "good" as const : "info" as const,
  }));
  const topStage = stageRows.reduce((best, r) => (r.value > best.value ? r : best), stageRows[0]);

  const bucketCounts = [0, 0, 0, 0];
  if (today) {
    deals.forEach((d) => {
      const diff = daysBetween(today, d.dueDate);
      if (diff <= 3) bucketCounts[0] += 1;
      else if (diff <= 7) bucketCounts[1] += 1;
      else if (diff <= 14) bucketCounts[2] += 1;
      else bucketCounts[3] += 1;
    });
  }
  const weekRows = T.charts.buckets.map((b, i) => ({
    label: b[lang],
    value: bucketCounts[i],
    highlight: i === 0 && bucketCounts[0] > 0,
  }));
  const maxWeek = weekRows.reduce((best, r) => (r.value > best.value ? r : best), weekRows[0]);

  const marks = useMemo(() => {
    const m: Record<string, string> = {};
    deals.forEach((d) => { m[d.dueDate] = T.cal.markDue[lang]; });
    pms.forEach((p) => { m[p.nextDate] = m[p.nextDate] ? `${T.cal.markDue[lang]}+${T.cal.markPm[lang]}` : T.cal.markPm[lang]; });
    return m;
  }, [deals, pms, lang, T.cal.markDue, T.cal.markPm]);

  const activeDay = pickedDay || today;
  const dayDeals = deals.filter((d) => d.dueDate === activeDay);
  const dayPms = pms.filter((p) => p.nextDate === activeDay);

  const isRisk = (d: Deal) => !!today && d.stage !== "install" && daysBetween(today, d.dueDate) <= 4;

  const tabs = [
    { id: "today", label: T.tabs.today[lang], icon: LayoutDashboard, badge: staleQuotes.length + duePms.length },
    { id: "pipeline", label: T.tabs.pipeline[lang], icon: Kanban, badge: deals.length },
    { id: "pm", label: T.tabs.pm[lang], icon: Wrench, badge: duePms.length + atRiskDeals.length },
    { id: "schedule", label: T.tabs.schedule[lang], icon: CalendarDays },
  ];

  return (
    <DashFrame lang={lang} site="industrial" title={T.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state} menu="side">
      {tab === "today" && (
        <>
          <Stats>
            <Stat label={T.kpi.pipelineVal[lang]} value={money(totalValue, lang)} note={`${deals.length} ${T.kpi.activeDeals[lang]}`} tone="info" icon={BarChart3} />
            <Stat label={T.kpi.staleQuotes[lang]} value={staleQuotes.length} note={T.kpi.staleNote[lang]} tone={staleQuotes.length ? "warn" : "good"} icon={PhoneCall} />
            <Stat label={T.kpi.atRisk[lang]} value={atRiskDeals.length} note={T.kpi.riskNote[lang]} tone={atRiskDeals.length ? "bad" : "good"} icon={AlertTriangle} />
            <Stat label={T.kpi.pmDue[lang]} value={duePms.length} note={T.kpi.pmNote[lang]} tone={duePms.length ? "warn" : "good"} icon={Wrench} />
          </Stats>

          <div {...stylex.props(s.twoCol)}>
            <Panel title={T.actions.stalePanel[lang]} note={T.actions.todayNote[lang]}>
              {staleQuotes.length === 0 ? <p {...stylex.props(s.empty)}>{T.actions.allClear[lang]}</p> : (
                <ul {...stylex.props(s.list)}>
                  {staleQuotes.map((d) => (
                    <li key={d.id} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowBody)}>
                        <div {...stylex.props(s.rowTop)}>
                          <strong {...stylex.props(s.code)}>{d.code}</strong>
                          <Pill tone="warn">{T.actions.staleBadge[lang]} {d.daysSinceFollowUp}{T.actions.daysUnit[lang]}</Pill>
                        </div>
                        <span>{d.client[lang]} — {d.title[lang]}</span>
                        <span {...stylex.props(s.meta)}>{money(d.value, lang)} · {T.teams[d.teamId][lang]}</span>
                      </div>
                      <ActionButton primary onClick={() => markFollowed(d.id)}>
                        <Check size={16} aria-hidden />{T.actions.followUp[lang]}
                      </ActionButton>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>

            <Panel title={T.actions.pmPanel[lang]} note={T.kpi.pmNote[lang]}>
              <ul {...stylex.props(s.list)}>
                {pms.map((p) => (
                  <li key={p.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowBody)}>
                      <div {...stylex.props(s.rowTop)}>
                        <strong {...stylex.props(s.code)}>{p.code}</strong>
                        <Pill tone={p.scheduled ? "good" : "warn"}>{p.scheduled ? T.actions.pmScheduled[lang] : formatDateTime(p.nextDate, DEFAULT_FORMAT.date[lang])}</Pill>
                      </div>
                      <span>{p.client[lang]}</span>
                      <span {...stylex.props(s.meta)}>{p.asset[lang]}</span>
                    </div>
                    <ActionButton primary={!p.scheduled} disabled={p.scheduled} onClick={() => schedulePm(p.id)}>
                      {p.scheduled ? <Check size={16} aria-hidden /> : <CalendarDays size={16} aria-hidden />}
                      {p.scheduled ? T.actions.pmScheduled[lang] : T.actions.schedulePm[lang]}
                    </ActionButton>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </>
      )}

      {tab === "pipeline" && (
        <Panel
          title={T.tabs.pipeline[lang]}
          note={T.actions.todayNote[lang]}
          action={<div {...stylex.props(s.picker)}><Autocomplete lang={lang} label={T.actions.filterTeam[lang]} options={teamOptions} value={team} onChange={setTeam} /></div>}
        >
          <div {...stylex.props(s.boardScroll)}>
            <div {...stylex.props(s.board)}>
              {STAGES.map((st: Stage) => {
                const items = filteredDeals.filter((d) => d.stage === st);
                const colVal = items.reduce((a, b) => a + b.value, 0);
                return (
                  <div key={st} {...stylex.props(s.lane)}>
                    <div {...stylex.props(s.laneHead)}>
                      <strong>{T.stages[st][lang]}</strong>
                      <Pill tone={st === "quote" ? "warn" : st === "install" ? "good" : "info"}>{items.length}</Pill>
                    </div>
                    <span {...stylex.props(s.laneSum)}>{money(colVal, lang)}</span>
                    <div {...stylex.props(s.laneCards)}>
                      {items.map((d) => (
                        <article key={d.id} {...stylex.props(s.card, isRisk(d) && s.cardRisk)}>
                          <div {...stylex.props(s.rowTop)}>
                            <span {...stylex.props(s.code)}>{d.code}</span>
                            {isRisk(d) && <Pill tone="bad">{T.actions.overdueLabel[lang]}</Pill>}
                            {d.stage === "quote" && !d.followedUpToday && d.daysSinceFollowUp >= 3 && <Pill tone="warn">{d.daysSinceFollowUp}{T.actions.daysUnit[lang]}</Pill>}
                          </div>
                          <strong {...stylex.props(s.cardTitle)}>{d.title[lang]}</strong>
                          <span {...stylex.props(s.meta)}>{d.client[lang]}</span>
                          <span {...stylex.props(s.meta)}>{money(d.value, lang)} · {T.actions.duePrefix[lang]} {formatDateTime(d.dueDate, DEFAULT_FORMAT.date[lang])}</span>
                          <div {...stylex.props(s.cardActs)}>
                            {d.stage === "quote" && (
                              <ActionButton disabled={!!d.followedUpToday} onClick={() => markFollowed(d.id)}>
                                <Check size={14} aria-hidden />{d.followedUpToday ? T.actions.followed[lang] : T.actions.followUp[lang]}
                              </ActionButton>
                            )}
                            <ActionButton primary={d.stage !== "install"} disabled={d.stage === "install"} onClick={() => advanceDeal(d.id)}>
                              {d.stage === "install" ? T.actions.doneInstall[lang] : T.actions.advance[lang]}
                              {d.stage !== "install" && <ArrowRight size={14} aria-hidden />}
                            </ActionButton>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Panel>
      )}

      {tab === "pm" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={T.actions.riskPanel[lang]} note={T.kpi.riskNote[lang]}>
            {atRiskDeals.length === 0 ? <p {...stylex.props(s.empty)}>{T.actions.allClear[lang]}</p> : (
              <ul {...stylex.props(s.list)}>
                {atRiskDeals.map((d) => (
                  <li key={d.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowBody)}>
                      <div {...stylex.props(s.rowTop)}>
                        <strong {...stylex.props(s.code)}>{d.code}</strong>
                        <Pill tone="bad">{formatDateTime(d.dueDate, DEFAULT_FORMAT.date[lang])}</Pill>
                      </div>
                      <span>{d.title[lang]}</span>
                      <span {...stylex.props(s.meta)}>{T.stages[d.stage][lang]} · {T.teams[d.teamId][lang]}</span>
                    </div>
                    <ActionButton primary onClick={() => advanceDeal(d.id)}>
                      {T.actions.advance[lang]}<ArrowRight size={14} aria-hidden />
                    </ActionButton>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title={T.actions.pmPanel[lang]} note={T.kpi.pmNote[lang]}>
            <ul {...stylex.props(s.list)}>
              {pms.map((p) => (
                <li key={p.id} {...stylex.props(s.row)}>
                  <div {...stylex.props(s.rowBody)}>
                    <div {...stylex.props(s.rowTop)}>
                      <strong {...stylex.props(s.code)}>{p.code}</strong>
                      <Pill tone={p.scheduled ? "good" : "warn"}>{p.scheduled ? T.actions.pmScheduled[lang] : formatDateTime(p.nextDate, DEFAULT_FORMAT.date[lang])}</Pill>
                    </div>
                    <span>{p.client[lang]} — {p.asset[lang]}</span>
                    <span {...stylex.props(s.meta)}>{T.teams[p.teamId][lang]}</span>
                  </div>
                  <ActionButton primary={!p.scheduled} disabled={p.scheduled} onClick={() => schedulePm(p.id)}>
                    {p.scheduled ? T.actions.pmScheduled[lang] : T.actions.schedulePm[lang]}
                  </ActionButton>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}

      {tab === "schedule" && (
        <>
          <div {...stylex.props(s.twoCol)}>
            <Panel title={T.charts.stageQ[lang]} note={T.charts.stageAns(topStage.label, money(topStage.value, lang))[lang]}>
              <Bars label={T.charts.stageQ[lang]} rows={stageRows} format={(n) => money(n, lang)} />
            </Panel>
            <Panel title={T.charts.weekQ[lang]} note={T.charts.weekAns(maxWeek.label, maxWeek.value)[lang]}>
              <Columns label={T.charts.weekQ[lang]} rows={weekRows} />
            </Panel>
          </div>
          <Panel title={T.cal.title[lang]} note={T.cal.note[lang]}>
            <div {...stylex.props(s.twoCol)}>
              <Calendar lang={lang} value={activeDay} onSelect={setPickedDay} marks={marks} />
              <div {...stylex.props(s.dayBox)}>
                <strong>{activeDay ? formatDateTime(activeDay, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
                {dayDeals.length === 0 && dayPms.length === 0 ? <p {...stylex.props(s.empty)}>{T.cal.emptyDay[lang]}</p> : (
                  <ul {...stylex.props(s.list)}>
                    {dayDeals.map((d) => (
                      <li key={d.id} {...stylex.props(s.row)}>
                        <div {...stylex.props(s.rowBody)}>
                          <div {...stylex.props(s.rowTop)}><span {...stylex.props(s.code)}>{d.code}</span><Pill tone="info">{T.cal.deliveryTag[lang]}</Pill></div>
                          <span>{d.title[lang]}</span>
                        </div>
                      </li>
                    ))}
                    {dayPms.map((p) => (
                      <li key={p.id} {...stylex.props(s.row)}>
                        <div {...stylex.props(s.rowBody)}>
                          <div {...stylex.props(s.rowTop)}><span {...stylex.props(s.code)}>{p.code}</span><Pill tone={p.scheduled ? "good" : "warn"}>{T.cal.pmTag[lang]}</Pill></div>
                          <span>{p.client[lang]} — {p.asset[lang]}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Panel>
        </>
      )}
    </DashFrame>
  );
}

const s = stylex.create({
  twoCol: { display: "grid", gap: 16, gridTemplateColumns: { default: "1fr", "@media (min-width: 860px)": "1fr 1fr" }, alignItems: "start" },
  picker: { width: "min(280px, 100%)" },
  list: { display: "grid", gap: 10 },
  row: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, padding: 12, borderRadius: 6, backgroundColor: "var(--bg)", borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 3, borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid", borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--brand)" },
  rowBody: { display: "grid", gap: 3, minWidth: 0, flex: "1 1 200px", fontSize: 14 },
  rowTop: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 },
  code: { fontFamily: "ui-monospace, monospace", fontSize: 12, fontWeight: 700, color: "var(--brand)" },
  meta: { fontSize: 12, color: "var(--muted)" },
  empty: { fontSize: 14, color: "var(--muted)", paddingBlock: 12 },
  boardScroll: { overflowX: "auto", paddingBottom: 6 },
  board: { display: "grid", gap: 12, gridTemplateColumns: "repeat(5, minmax(220px, 1fr))", minWidth: 1120 },
  lane: { display: "grid", gap: 8, alignContent: "start", padding: 10, borderRadius: 6, backgroundColor: "var(--bg)", borderTopWidth: 3, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1, borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid", borderTopColor: "var(--brand)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--line)" },
  laneHead: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, fontSize: 14 },
  laneSum: { fontSize: 12, color: "var(--muted)", fontFamily: "ui-monospace, monospace" },
  laneCards: { display: "grid", gap: 8 },
  card: { display: "grid", gap: 6, padding: 10, borderRadius: 4, backgroundColor: "var(--surface)", borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 3, borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid", borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--brand)", transition: "transform 160ms" },
  cardRisk: { borderLeftColor: "#d13b3b" },
  cardTitle: { fontSize: 13 },
  cardActs: { display: "grid", gap: 6, marginTop: 4 },
  dayBox: { display: "grid", gap: 10, padding: 12, borderRadius: 6, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
});
