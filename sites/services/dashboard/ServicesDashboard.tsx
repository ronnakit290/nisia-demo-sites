"use client";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import {
  AlertCircle, ArrowRight, Banknote, CalendarDays, Check,
  FileWarning, Layers, LayoutDashboard, Users,
} from "lucide-react";
import { money, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, daysBetween, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { DashFrame } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats, type Tone } from "@/components/dash/kit";
import { Autocomplete } from "@/components/fields";
import { Calendar } from "@/components/Calendar";
import { JOB_STAGES, seedServices, SVC_DASH_TEXT, TRANSLATORS, type JobStage } from "./data";

const STAGE_TONE: Record<JobStage, Tone> = {
  waiting_docs: "bad",
  translating: "info",
  reviewing: "warn",
  ready: "good",
  delivered: "plain",
};

export function ServicesDashboard({ lang }: { lang: Lang }) {
  const T = SVC_DASH_TEXT;
  const { state, today, update, reset } = useDemoState("services", seedServices);
  const [tab, setTab] = useState("today");
  const [stageFilter, setStageFilter] = useState("all");
  const [pickedDay, setPickedDay] = useState("");

  const stageOptions = useMemo(() => [
    { value: "all", label: T.actions.allStages[lang] },
    ...JOB_STAGES.map((st) => ({ value: st, label: T.stages[st][lang] })),
  ], [lang, T.actions.allStages, T.stages]);

  const translatorOptions = useMemo(
    () => TRANSLATORS.map((tr) => ({ value: tr.id, label: tr.name[lang] })),
    [lang]
  );

  const trName = (id: string) => TRANSLATORS.find((t) => t.id === id)?.name[lang] ?? id;

  const advanceJob = (id: string) => update((s) => ({
    ...s,
    jobs: s.jobs.map((j) => {
      if (j.id !== id) return j;
      const idx = JOB_STAGES.indexOf(j.stage);
      if (idx < 0 || idx >= JOB_STAGES.length - 1) return j;
      const next = JOB_STAGES[idx + 1];
      return { ...j, stage: next, docsMissing: next === "waiting_docs" ? j.docsMissing : false };
    }),
  }));

  const markDocsReceived = (id: string) => update((s) => ({
    ...s,
    jobs: s.jobs.map((j) => (j.id === id ? { ...j, docsMissing: false, stage: j.stage === "waiting_docs" ? "translating" : j.stage } : j)),
  }));

  const assignTranslator = (id: string, translatorId: string) => update((s) => ({
    ...s,
    jobs: s.jobs.map((j) => (j.id === id ? { ...j, translatorId } : j)),
  }));

  const markPaid = (id: string) => update((s) => ({
    ...s,
    jobs: s.jobs.map((j) => (j.id === id ? { ...j, paid: true } : j)),
  }));

  const jobs = state?.jobs ?? [];
  const activeJobs = jobs.filter((j) => j.stage !== "delivered");
  const openPages = activeJobs.reduce((acc, j) => acc + j.pages, 0);
  const waitingDocs = jobs.filter((j) => j.docsMissing || j.stage === "waiting_docs");
  const dueSoon = today ? activeJobs.filter((j) => daysBetween(today, j.dueDate) <= 2) : [];
  const unpaidJobs = jobs.filter((j) => !j.paid);
  const unpaidSum = unpaidJobs.reduce((acc, j) => acc + j.fee, 0);

  const visibleJobs = stageFilter === "all" ? jobs : jobs.filter((j) => j.stage === stageFilter);

  const loadRows = TRANSLATORS.map((tr) => {
    const pages = activeJobs.filter((j) => j.translatorId === tr.id).reduce((a, b) => a + b.pages, 0);
    return { label: tr.name[lang], value: pages, tone: pages > tr.capacityPages * 0.8 ? "warn" as const : "info" as const };
  });
  const topLoad = loadRows.reduce((best, r) => (r.value > best.value ? r : best), loadRows[0]);

  const bucketCounts = [0, 0, 0, 0];
  if (today) {
    activeJobs.forEach((j) => {
      const diff = daysBetween(today, j.dueDate);
      if (diff <= 0) bucketCounts[0] += 1;
      else if (diff <= 2) bucketCounts[1] += 1;
      else if (diff <= 5) bucketCounts[2] += 1;
      else bucketCounts[3] += 1;
    });
  }
  const dueRows = T.charts.buckets.map((b, i) => ({
    label: b[lang],
    value: bucketCounts[i],
    highlight: i <= 1 && bucketCounts[i] > 0,
  }));
  const peakDue = dueRows.reduce((best, r) => (r.value > best.value ? r : best), dueRows[0]);

  const stageRows = JOB_STAGES.map((st) => ({
    label: T.stages[st][lang],
    value: jobs.filter((j) => j.stage === st).length,
    tone: STAGE_TONE[st],
  }));
  const topStage = stageRows.reduce((best, r) => (r.value > best.value ? r : best), stageRows[0]);

  const marks = useMemo(() => {
    const m: Record<string, string> = {};
    jobs.forEach((j) => {
      if (j.stage !== "delivered") m[j.dueDate] = T.cal.markDue[lang];
    });
    return m;
  }, [jobs, lang, T.cal.markDue]);

  const activeDay = pickedDay || today;
  const dayJobs = jobs.filter((j) => j.dueDate === activeDay);

  const tabs = [
    { id: "today", label: T.tabs.today[lang], icon: LayoutDashboard, badge: waitingDocs.length + dueSoon.length },
    { id: "workboard", label: T.tabs.workboard[lang], icon: Layers, badge: activeJobs.length },
    { id: "billing", label: T.tabs.billing[lang], icon: Banknote, badge: unpaidJobs.length },
    { id: "calendar", label: T.tabs.calendar[lang], icon: CalendarDays },
  ];

  return (
    <DashFrame lang={lang} site="services" title={T.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state} menu="side">
      {tab === "today" && (
        <>
          <Stats>
            <Stat label={T.kpi.activeJobs[lang]} value={activeJobs.length} note={`${openPages} ${T.kpi.pagesNote[lang]}`} tone="info" icon={Layers} />
            <Stat label={T.kpi.waitingDocs[lang]} value={waitingDocs.length} note={T.kpi.docsNote[lang]} tone={waitingDocs.length ? "bad" : "good"} icon={FileWarning} />
            <Stat label={T.kpi.dueSoon[lang]} value={dueSoon.length} note={T.kpi.dueNote[lang]} tone={dueSoon.length ? "warn" : "good"} icon={AlertCircle} />
            <Stat label={T.kpi.unpaid[lang]} value={money(unpaidSum, lang)} note={T.kpi.unpaidNote(unpaidJobs.length)[lang]} tone={unpaidJobs.length ? "warn" : "good"} icon={Banknote} />
          </Stats>

          <Panel title={T.actions.urgentTitle[lang]} note={T.actions.urgentNote[lang]}>
            {waitingDocs.length === 0 && dueSoon.length === 0 && unpaidJobs.length === 0 ? (
              <p {...stylex.props(s.muted)}>{T.actions.allClear[lang]}</p>
            ) : (
              <ul {...stylex.props(s.ledger)}>
                {jobs.filter((j) => j.docsMissing || !j.paid || (today && j.stage !== "delivered" && daysBetween(today, j.dueDate) <= 2)).map((j) => (
                  <li key={j.id} {...stylex.props(s.ledgerRow)}>
                    <div {...stylex.props(s.rowBody)}>
                      <div {...stylex.props(s.topLine)}>
                        <span {...stylex.props(s.code)}>{j.code}</span>
                        <Pill tone={STAGE_TONE[j.stage]}>{T.stages[j.stage][lang]}</Pill>
                        {j.docsMissing && <Pill tone="bad">{T.actions.missingDocsTag[lang]}</Pill>}
                        <Pill tone={j.paid ? "good" : "warn"}>{j.paid ? T.actions.paidBadge[lang] : T.actions.unpaidBadge[lang]}</Pill>
                      </div>
                      <strong>{j.title[lang]}</strong>
                      <span {...stylex.props(s.meta)}>{j.client[lang]} · {j.pairLabel[lang]} · {j.pages}{T.actions.pagesUnit[lang]} · {T.actions.dueLabel[lang]} {formatDateTime(j.dueDate, DEFAULT_FORMAT.date[lang])} · {money(j.fee, lang)}</span>
                    </div>
                    <div {...stylex.props(s.actRow)}>
                      {j.docsMissing && (
                        <ActionButton primary onClick={() => markDocsReceived(j.id)}>
                          <Check size={14} aria-hidden />{T.actions.docsIn[lang]}
                        </ActionButton>
                      )}
                      {!j.paid && (
                        <ActionButton onClick={() => markPaid(j.id)}>
                          <Banknote size={14} aria-hidden />{T.actions.markPaid[lang]}
                        </ActionButton>
                      )}
                      {!j.docsMissing && j.stage !== "delivered" && (
                        <ActionButton primary onClick={() => advanceJob(j.id)}>
                          {T.actions.nextStage[lang]}<ArrowRight size={14} aria-hidden />
                        </ActionButton>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </>
      )}

      {tab === "workboard" && (
        <Panel
          title={T.tabs.workboard[lang]}
          note={T.actions.workloadNote[lang]}
          action={<div {...stylex.props(s.picker)}><Autocomplete lang={lang} label={T.actions.filterStage[lang]} options={stageOptions} value={stageFilter} onChange={setStageFilter} /></div>}
        >
          <ul {...stylex.props(s.ledger)}>
            {visibleJobs.map((j) => {
              const urgent = !!today && j.stage !== "delivered" && daysBetween(today, j.dueDate) <= 2;
              return (
                <li key={j.id} {...stylex.props(s.workRow)}>
                  <div {...stylex.props(s.workMain)}>
                    <div {...stylex.props(s.topLine)}>
                      <span {...stylex.props(s.code)}>{j.code}</span>
                      <span {...stylex.props(s.svcTag)}>{j.serviceCode}</span>
                      <Pill tone={STAGE_TONE[j.stage]}>{T.stages[j.stage][lang]}</Pill>
                      {urgent && <Pill tone="warn">{T.actions.dueLabel[lang]} {formatDateTime(j.dueDate, DEFAULT_FORMAT.date[lang])}</Pill>}
                    </div>
                    <strong>{j.title[lang]}</strong>
                    <span {...stylex.props(s.meta)}>{j.client[lang]} · {j.pairLabel[lang]} · {j.pages} {T.actions.pagesUnit[lang]} · {money(j.fee, lang)}</span>
                  </div>

                  <div {...stylex.props(s.assignBox)}>
                    <Autocomplete
                      lang={lang}
                      label={T.actions.assignLabel[lang]}
                      options={translatorOptions}
                      value={j.translatorId}
                      onChange={(v) => assignTranslator(j.id, v)}
                    />
                  </div>

                  <div {...stylex.props(s.actRow)}>
                    {j.docsMissing && (
                      <ActionButton onClick={() => markDocsReceived(j.id)}>{T.actions.docsIn[lang]}</ActionButton>
                    )}
                    <ActionButton primary={j.stage !== "delivered"} disabled={j.stage === "delivered"} onClick={() => advanceJob(j.id)}>
                      {j.stage === "delivered" ? T.actions.deliveredLabel[lang] : T.actions.nextStage[lang]}
                      {j.stage !== "delivered" && <ArrowRight size={14} aria-hidden />}
                    </ActionButton>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}

      {tab === "billing" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={T.charts.loadQ[lang]} note={T.charts.loadAns(topLoad.label, topLoad.value)[lang]}>
            <Bars label={T.charts.loadQ[lang]} rows={loadRows} format={(n) => `${n} ${T.actions.pagesUnit[lang]}`} />
            <ul {...stylex.props(s.capList)}>
              {TRANSLATORS.map((tr) => {
                const pages = activeJobs.filter((j) => j.translatorId === tr.id).reduce((a, b) => a + b.pages, 0);
                return (
                  <li key={tr.id} {...stylex.props(s.capRow)}>
                    <Users size={15} aria-hidden />
                    <span><strong>{tr.name[lang]}</strong> — {tr.pairs[lang]}</span>
                    <span {...stylex.props(s.meta)}>{pages} / {tr.capacityPages}{T.actions.pagesUnit[lang]}</span>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title={T.actions.billingTitle[lang]} note={T.kpi.unpaidNote(unpaidJobs.length)[lang]}>
            <ul {...stylex.props(s.ledger)}>
              {jobs.map((j) => (
                <li key={j.id} {...stylex.props(s.ledgerRow)}>
                  <div {...stylex.props(s.rowBody)}>
                    <div {...stylex.props(s.topLine)}>
                      <span {...stylex.props(s.code)}>{j.code}</span>
                      <Pill tone={j.paid ? "good" : "warn"}>{j.paid ? T.actions.paidBadge[lang] : T.actions.unpaidBadge[lang]}</Pill>
                    </div>
                    <span>{j.client[lang]} — {j.title[lang]}</span>
                    <span {...stylex.props(s.meta)}>{money(j.fee, lang)} · {trName(j.translatorId)}</span>
                  </div>
                  <ActionButton primary={!j.paid} disabled={j.paid} onClick={() => markPaid(j.id)}>
                    {j.paid ? <Check size={14} aria-hidden /> : <Banknote size={14} aria-hidden />}
                    {j.paid ? T.actions.paidBadge[lang] : T.actions.markPaid[lang]}
                  </ActionButton>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}

      {tab === "calendar" && (
        <>
          <div {...stylex.props(s.twoCol)}>
            <Panel title={T.charts.dueQ[lang]} note={T.charts.dueAns(peakDue.label, peakDue.value)[lang]}>
              <Columns label={T.charts.dueQ[lang]} rows={dueRows} />
            </Panel>
            <Panel title={T.charts.stageQ[lang]} note={T.charts.stageAns(topStage.label, topStage.value)[lang]}>
              <Bars label={T.charts.stageQ[lang]} rows={stageRows} />
            </Panel>
          </div>

          <Panel title={T.cal.title[lang]} note={T.cal.note[lang]}>
            <div {...stylex.props(s.twoCol)}>
              <Calendar lang={lang} value={activeDay} onSelect={setPickedDay} marks={marks} />
              <div {...stylex.props(s.dayBox)}>
                <strong>{activeDay ? formatDateTime(activeDay, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
                {dayJobs.length === 0 ? <p {...stylex.props(s.muted)}>{T.cal.emptyDay[lang]}</p> : (
                  <ul {...stylex.props(s.ledger)}>
                    {dayJobs.map((j) => (
                      <li key={j.id} {...stylex.props(s.ledgerRow)}>
                        <div {...stylex.props(s.rowBody)}>
                          <div {...stylex.props(s.topLine)}>
                            <span {...stylex.props(s.code)}>{j.code}</span>
                            <Pill tone={STAGE_TONE[j.stage]}>{T.stages[j.stage][lang]}</Pill>
                          </div>
                          <span>{j.title[lang]}</span>
                          <span {...stylex.props(s.meta)}>{trName(j.translatorId)} · {j.pages}{T.actions.pagesUnit[lang]} · {money(j.fee, lang)}</span>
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
  picker: { width: "min(260px, 100%)" },
  ledger: { display: "grid", borderTopWidth: 2, borderTopStyle: "solid", borderTopColor: "var(--brand)" },
  ledgerRow: {
    display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10,
    paddingBlock: 12, paddingInline: 8,
    borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)",
  },
  workRow: {
    display: "grid", gap: 12,
    gridTemplateColumns: { default: "1fr", "@media (min-width: 900px)": "minmax(0, 1.3fr) minmax(210px, 0.7fr) auto" },
    alignItems: "end",
    paddingBlock: 14, paddingInline: 8,
    borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)",
  },
  workMain: { display: "grid", gap: 4, minWidth: 0 },
  assignBox: { minWidth: 0 },
  rowBody: { display: "grid", gap: 3, minWidth: 0, flex: "1 1 220px" },
  topLine: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 },
  code: { fontFamily: "ui-monospace, monospace", fontSize: 12, fontWeight: 700, color: "var(--accent)" },
  svcTag: { fontFamily: "ui-monospace, monospace", fontSize: 11, paddingInline: 6, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", color: "var(--muted)" },
  meta: { fontSize: 12, color: "var(--muted)" },
  muted: { fontSize: 14, color: "var(--muted)" },
  actRow: { display: "flex", flexWrap: "wrap", gap: 6 },
  capList: { display: "grid", gap: 8, paddingTop: 10, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: "var(--line)" },
  capRow: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, flexWrap: "wrap" },
  dayBox: {
    display: "grid", gap: 10, padding: 14,
    backgroundColor: "var(--bg)",
    borderTopWidth: 3, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--accent)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--line)",
  },
});
