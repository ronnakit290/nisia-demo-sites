"use client";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Building2,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns3,
  LayoutDashboard,
  MapPin,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { money, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { DashFrame, type DashTab } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats, type Tone } from "@/components/dash/kit";
import { Calendar } from "@/components/Calendar";
import { Autocomplete } from "@/components/fields";
import { DISTRICT_LABELS, PROPERTIES, type DistrictId } from "../content";
import {
  LEAD_STAGES,
  LISTING_STATUS_LABEL,
  LISTING_STATUS_NEXT,
  PDT,
  STAGE_LABEL,
  VIEWING_STATUS_LABEL,
  districtName,
  getProp,
  matchPropertiesForLead,
  seedPropertyDash,
  type LeadStage,
  type ListingStatus,
  type ViewingStatus,
} from "./content";

const STATUS_TONE: Record<ListingStatus, Tone> = { available: "good", reserved: "warn", sold: "plain" };
const VIEW_TONE: Record<ViewingStatus, Tone> = { scheduled: "warn", confirmed: "info", done: "good", cancelled: "bad" };
const STAGE_TONE: Record<LeadStage, Tone> = { new: "info", viewing: "warn", negotiating: "bad", closed: "good" };

export function PropertyDashboard({ lang }: { lang: Lang }) {
  const { state, today, update, reset } = useDemoState("property", seedPropertyDash);
  const [tab, setTab] = useState("today");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [matcherLeadId, setMatcherLeadId] = useState("LD-1");
  const [calDate, setCalDate] = useState("");

  const activeCalDate = calDate || today;
  const dateFmt = DEFAULT_FORMAT.date[lang];

  const derived = useMemo(() => {
    if (!state || !today) return null;
    const activeListings = PROPERTIES.filter((p) => state.listingStatus[p.id] === "available");
    const openLeads = state.leads.filter((ld) => ld.stage !== "closed");
    const pipelineValue = openLeads.reduce((sum, ld) => sum + ld.budgetMax, 0);
    const todayViewings = state.viewings.filter((v) => v.date === today);
    const staleListings = activeListings
      .filter((p) => (state.daysOnMarket[p.id] ?? 0) > 30 && !state.boostedIds.includes(p.id))
      .sort((a, b) => (state.daysOnMarket[b.id] ?? 0) - (state.daysOnMarket[a.id] ?? 0));

    const stageRows = LEAD_STAGES.map((st) => ({
      label: STAGE_LABEL[st][lang],
      value: state.leads.filter((ld) => ld.stage === st).length,
      tone: STAGE_TONE[st],
    }));
    const topStage = stageRows.reduce((best, cur) => (cur.value > best.value ? cur : best), stageRows[0]);

    const distKeys = Object.keys(DISTRICT_LABELS) as DistrictId[];
    const distRows = distKeys.map((dk) => {
      const val = activeListings.filter((p) => p.district === dk).reduce((s, p) => s + p.price, 0);
      return { key: dk, label: DISTRICT_LABELS[dk][lang], value: Math.round(val / 1_000_000 * 10) / 10, raw: val };
    });
    const maxRaw = Math.max(...distRows.map((d) => d.raw));
    const topDist = distRows.reduce((best, cur) => (cur.raw > best.raw ? cur : best), distRows[0]);
    const distCols = distRows.map((d) => ({ label: d.label, value: d.value, highlight: d.raw === maxRaw && maxRaw > 0 }));

    const marks: Record<string, string> = {};
    state.viewings.forEach((v) => {
      if (v.status === "cancelled") return;
      marks[v.date] = String((Number(marks[v.date] ?? 0)) + 1);
    });

    const todoBadge =
      todayViewings.filter((v) => v.status === "scheduled" || v.status === "confirmed").length + staleListings.length;

    return {
      activeListings,
      openLeads,
      pipelineValue,
      todayViewings,
      staleListings,
      stageRows,
      topStage,
      distCols,
      topDist,
      marks,
      todoBadge,
    };
  }, [state, today, lang]);

  const tabs: DashTab[] = [
    { id: "today", label: PDT.tabToday[lang], icon: LayoutDashboard, badge: derived?.todoBadge || undefined },
    { id: "pipeline", label: PDT.tabPipeline[lang], icon: Columns3, badge: derived?.openLeads.length || undefined },
    { id: "listings", label: PDT.tabListings[lang], icon: Building2 },
    { id: "calendar", label: PDT.tabCalendar[lang], icon: CalendarDays },
  ];

  const moveLead = (leadId: string, delta: -1 | 1) =>
    update((prev) => ({
      ...prev,
      leads: prev.leads.map((ld) => {
        if (ld.id !== leadId) return ld;
        const idx = LEAD_STAGES.indexOf(ld.stage);
        const nextIdx = Math.max(0, Math.min(LEAD_STAGES.length - 1, idx + delta));
        return { ...ld, stage: LEAD_STAGES[nextIdx] };
      }),
    }));

  const setViewingStatus = (id: string, status: ViewingStatus) =>
    update((prev) => ({
      ...prev,
      viewings: prev.viewings.map((v) => (v.id === id ? { ...v, status } : v)),
    }));

  const setListingStatus = (id: string, status: ListingStatus) =>
    update((prev) => ({
      ...prev,
      listingStatus: { ...prev.listingStatus, [id]: status },
    }));

  const boostListing = (id: string) =>
    update((prev) => ({
      ...prev,
      boostedIds: prev.boostedIds.includes(id) ? prev.boostedIds : [...prev.boostedIds, id],
    }));

  const districtOptions = [
    { value: "all", label: PDT.allDistricts[lang] },
    ...(Object.keys(DISTRICT_LABELS) as DistrictId[]).map((k) => ({ value: k, label: DISTRICT_LABELS[k][lang] })),
  ];

  const buyerOptions = state
    ? state.leads.map((ld) => ({ value: ld.id, label: `${ld.name[lang]} (${money(ld.budgetMax, lang)})` }))
    : [];

  const matchedLead = state?.leads.find((ld) => ld.id === matcherLeadId) ?? state?.leads[0] ?? null;
  const matches = state && matchedLead ? matchPropertiesForLead(matchedLead, state.listingStatus) : [];
  const calViewings = state ? state.viewings.filter((v) => v.date === activeCalDate) : [];

  return (
    <DashFrame lang={lang} site="property" title={PDT.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state && !!derived} menu="top">
      {state && derived && tab === "today" && (
        <>
          <Stats>
            <Stat label={PDT.kpiActive[lang]} value={derived.activeListings.length} note={`/ ${PROPERTIES.length} ${PDT.unitItem[lang]}`} tone="good" icon={Building2} />
            <Stat label={PDT.kpiLeads[lang]} value={derived.openLeads.length} note={PDT.unitLead[lang]} tone="info" icon={Users} />
            <Stat label={PDT.kpiValue[lang]} value={money(derived.pipelineValue, lang)} tone="info" icon={TrendingUp} />
            <Stat label={PDT.kpiViewings[lang]} value={derived.todayViewings.length} note={PDT.unitItem[lang]} tone="warn" icon={CalendarDays} />
            <Stat label={PDT.kpiStale[lang]} value={derived.staleListings.length} note={PDT.unitItem[lang]} tone={derived.staleListings.length ? "bad" : "good"} icon={AlertTriangle} />
          </Stats>

          <div {...stylex.props(s.twoCol)}>
            <Panel title={PDT.todayViewTitle[lang]} note={PDT.todayViewNote[lang]}>
              {derived.todayViewings.length === 0 ? (
                <p {...stylex.props(s.muted)}>{PDT.noViewToday[lang]}</p>
              ) : (
                <div {...stylex.props(s.list)}>
                  {derived.todayViewings.map((v) => {
                    const prop = getProp(v.propertyId);
                    const lead = state.leads.find((l) => l.id === v.leadId);
                    return (
                      <div key={v.id} {...stylex.props(s.row)}>
                        <div {...stylex.props(s.rowInfo)}>
                          <div {...stylex.props(s.rowTop)}>
                            <Pill tone={VIEW_TONE[v.status]}>{VIEWING_STATUS_LABEL[v.status][lang]}</Pill>
                            <strong>{v.time} · {prop.code}</strong>
                          </div>
                          <span {...stylex.props(s.muted)}>{lead?.name[lang]} · {prop.title[lang]}</span>
                        </div>
                        <div {...stylex.props(s.btnGroup)}>
                          {v.status === "scheduled" && (
                            <ActionButton primary onClick={() => setViewingStatus(v.id, "confirmed")}><Check size={14} aria-hidden />{PDT.confirmBtn[lang]}</ActionButton>
                          )}
                          {(v.status === "scheduled" || v.status === "confirmed") && (
                            <ActionButton onClick={() => setViewingStatus(v.id, "done")}>{PDT.doneBtn[lang]}</ActionButton>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Panel>

            <Panel title={PDT.staleTitle[lang]} note={PDT.staleNote[lang]}>
              {derived.staleListings.length === 0 ? (
                <p {...stylex.props(s.muted)}>{PDT.noStale[lang]}</p>
              ) : (
                <div {...stylex.props(s.list)}>
                  {derived.staleListings.map((p) => (
                    <div key={p.id} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowInfo)}>
                        <div {...stylex.props(s.rowTop)}>
                          <Pill tone="bad">{state.daysOnMarket[p.id]} {PDT.daysUnit[lang]}</Pill>
                          <strong>{p.code} · {districtName(p.district)[lang]}</strong>
                        </div>
                        <span {...stylex.props(s.muted)}>{p.title[lang]} · {money(p.price, lang)}</span>
                      </div>
                      <div {...stylex.props(s.btnGroup)}>
                        <ActionButton primary onClick={() => boostListing(p.id)}><Sparkles size={14} aria-hidden />{PDT.boostBtn[lang]}</ActionButton>
                        <ActionButton onClick={() => setListingStatus(p.id, "reserved")}>{PDT.reserveBtn[lang]}</ActionButton>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Panel>
          </div>

          <Panel
            title={PDT.chartStageTitle[lang]}
            note={PDT.stageAnswer(derived.topStage.label, derived.topStage.value)[lang]}
          >
            <Bars label={PDT.chartStageTitle[lang]} rows={derived.stageRows} />
          </Panel>
        </>
      )}

      {state && derived && tab === "pipeline" && (
        <Panel title={PDT.pipelineTitle[lang]} note={PDT.pipelineNote[lang]}>
          <div {...stylex.props(s.filterWrap)}>
            <Autocomplete lang={lang} label={PDT.filterDistrict[lang]} options={districtOptions} value={districtFilter} onChange={setDistrictFilter} />
          </div>

          <div {...stylex.props(s.boardScroll)}>
            <div {...stylex.props(s.board)}>
              {LEAD_STAGES.map((stage, sIdx) => {
                const leads = state.leads.filter(
                  (ld) => ld.stage === stage && (districtFilter === "all" || ld.district === districtFilter),
                );
                return (
                  <div key={stage} {...stylex.props(s.colBox)}>
                    <div {...stylex.props(s.colHead)}>
                      <Pill tone={STAGE_TONE[stage]}>{STAGE_LABEL[stage][lang]}</Pill>
                      <strong>{leads.length}</strong>
                    </div>
                    {leads.length === 0 ? (
                      <p {...stylex.props(s.muted)}>{PDT.emptyStage[lang]}</p>
                    ) : (
                      <div {...stylex.props(s.list)}>
                        {leads.map((ld) => {
                          const matchCount = matchPropertiesForLead(ld, state.listingStatus).length;
                          return (
                            <article key={ld.id} {...stylex.props(s.leadCard)}>
                              <strong>{ld.name[lang]}</strong>
                              <span {...stylex.props(s.muted)}>{money(ld.budgetMin, lang)} – {money(ld.budgetMax, lang)}</span>
                              <span {...stylex.props(s.muted)}><MapPin size={12} aria-hidden /> {districtName(ld.district)[lang]} · {matchCount} {PDT.unitItem[lang]}</span>
                              <div {...stylex.props(s.stageActions)}>
                                <ActionButton disabled={sIdx === 0} aria-label={PDT.prevStage[lang]} onClick={() => moveLead(ld.id, -1)}>
                                  <ChevronLeft size={15} aria-hidden />{PDT.prevStage[lang]}
                                </ActionButton>
                                <ActionButton primary={sIdx < LEAD_STAGES.length - 1} disabled={sIdx === LEAD_STAGES.length - 1} aria-label={PDT.nextStage[lang]} onClick={() => moveLead(ld.id, 1)}>
                                  {PDT.nextStage[lang]}<ChevronRight size={15} aria-hidden />
                                </ActionButton>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Panel>
      )}

      {state && derived && tab === "listings" && (
        <>
          <Panel title={PDT.matcherTitle[lang]} note={PDT.matcherNote[lang]}>
            <div {...stylex.props(s.filterWrap)}>
              <Autocomplete lang={lang} label={PDT.pickBuyer[lang]} options={buyerOptions} value={matchedLead?.id ?? ""} onChange={setMatcherLeadId} />
            </div>
            {matches.length === 0 ? (
              <p {...stylex.props(s.muted)}>{PDT.noMatch[lang]}</p>
            ) : (
              <div {...stylex.props(s.list)}>
                {matches.slice(0, 5).map((m) => (
                  <div key={m.property.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowInfo)}>
                      <div {...stylex.props(s.rowTop)}>
                        <Pill tone={m.score === 3 ? "good" : m.score === 2 ? "info" : "plain"}>{m.score}/3</Pill>
                        <strong>{m.property.code} · {m.property.title[lang]}</strong>
                      </div>
                      <div {...stylex.props(s.pillRow)}>
                        <span {...stylex.props(s.muted)}>{money(m.property.price, lang)} · {districtName(m.property.district)[lang]}</span>
                        {m.budgetOk && <Pill tone="good"><Check size={11} aria-hidden />{PDT.matchBudget[lang]}</Pill>}
                        {m.districtOk && <Pill tone="info"><Check size={11} aria-hidden />{PDT.matchDistrict[lang]}</Pill>}
                        {m.typeOk && <Pill tone="warn"><Check size={11} aria-hidden />{PDT.matchType[lang]}</Pill>}
                      </div>
                    </div>
                    <Pill tone={STATUS_TONE[state.listingStatus[m.property.id]]}>{LISTING_STATUS_LABEL[state.listingStatus[m.property.id]][lang]}</Pill>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          <Panel
            title={PDT.chartDistTitle[lang]}
            note={PDT.distAnswer(derived.topDist.label, money(derived.topDist.raw, lang))[lang]}
          >
            <Columns label={PDT.chartDistTitle[lang]} rows={derived.distCols} format={(n) => `${n}M`} />
          </Panel>

          <Panel title={PDT.listingsTitle[lang]} note={PDT.listingsNote[lang]}>
            <div {...stylex.props(s.list)}>
              {PROPERTIES.map((p) => {
                const st = state.listingStatus[p.id];
                const dom = state.daysOnMarket[p.id] ?? 0;
                const boosted = state.boostedIds.includes(p.id);
                return (
                  <div key={p.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowInfo)}>
                      <div {...stylex.props(s.rowTop)}>
                        <strong>{p.code}</strong>
                        <span>{p.title[lang]}</span>
                        {boosted && <Pill tone="info"><Sparkles size={11} aria-hidden />{PDT.boostedTag[lang]}</Pill>}
                        {st === "available" && dom > 30 && !boosted && <Pill tone="bad">{dom} {PDT.daysUnit[lang]}</Pill>}
                      </div>
                      <span {...stylex.props(s.muted)}>{districtName(p.district)[lang]} · {money(p.price, lang)} · {dom} {PDT.daysUnit[lang]}</span>
                    </div>
                    <ActionButton onClick={() => setListingStatus(p.id, LISTING_STATUS_NEXT[st])}>
                      <Pill tone={STATUS_TONE[st]}>{LISTING_STATUS_LABEL[st][lang]}</Pill>
                    </ActionButton>
                  </div>
                );
              })}
            </div>
          </Panel>
        </>
      )}

      {state && derived && tab === "calendar" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={PDT.calTitle[lang]} note={PDT.calNote[lang]}>
            <Calendar lang={lang} value={activeCalDate} marks={derived.marks} onSelect={setCalDate} />
          </Panel>
          <Panel title={`${PDT.calDayPrefix[lang]} ${formatDateTime(activeCalDate, dateFmt)}`}>
            {calViewings.length === 0 ? (
              <p {...stylex.props(s.muted)}>{PDT.calEmpty[lang]}</p>
            ) : (
              <div {...stylex.props(s.list)}>
                {calViewings.map((v) => {
                  const prop = getProp(v.propertyId);
                  const lead = state.leads.find((l) => l.id === v.leadId);
                  return (
                    <div key={v.id} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowInfo)}>
                        <div {...stylex.props(s.rowTop)}>
                          <Pill tone={VIEW_TONE[v.status]}>{VIEWING_STATUS_LABEL[v.status][lang]}</Pill>
                          <strong>{v.time} · {prop.code}</strong>
                        </div>
                        <span {...stylex.props(s.muted)}>{lead?.name[lang]} · {prop.title[lang]}</span>
                      </div>
                      <div {...stylex.props(s.btnGroup)}>
                        {v.status === "scheduled" && (
                          <ActionButton primary onClick={() => setViewingStatus(v.id, "confirmed")}><Check size={14} aria-hidden />{PDT.confirmBtn[lang]}</ActionButton>
                        )}
                        {(v.status === "scheduled" || v.status === "confirmed") && (
                          <>
                            <ActionButton onClick={() => setViewingStatus(v.id, "done")}>{PDT.doneBtn[lang]}</ActionButton>
                            <ActionButton aria-label={PDT.cancelBtn[lang]} onClick={() => setViewingStatus(v.id, "cancelled")}><X size={14} aria-hidden /></ActionButton>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Panel>
        </div>
      )}
    </DashFrame>
  );
}

const s = stylex.create({
  twoCol: { display: "grid", gap: 16, gridTemplateColumns: { default: "1fr", "@media (min-width: 960px)": "repeat(2, minmax(0, 1fr))" }, alignItems: "start" },
  list: { display: "grid", gap: 10 },
  row: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, padding: 12, borderRadius: 12, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  rowInfo: { display: "grid", gap: 4, minWidth: 0 },
  rowTop: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 },
  pillRow: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 },
  muted: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, color: "var(--muted)" },
  btnGroup: { display: "flex", flexWrap: "wrap", gap: 8 },
  filterWrap: { maxWidth: 380 },
  boardScroll: { overflowX: "auto", paddingBottom: 6 },
  board: { minWidth: 880, display: "grid", gap: 12, gridTemplateColumns: "repeat(4, minmax(210px, 1fr))", alignItems: "start" },
  colBox: { display: "grid", gap: 10, padding: 12, borderRadius: 14, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  colHead: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  leadCard: { display: "grid", gap: 6, padding: 12, borderRadius: 12, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", transition: "transform 160ms" },
  stageActions: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 },
});
