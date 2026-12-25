"use client";
import { ArrowRight } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useMemo, useState } from "react";
import { money, type Lang } from "@/lib/i18n";
import { addDays, DEFAULT_FORMAT, formatDateTime, parseISODate, toISODate } from "@/lib/datetime";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { Calendar } from "@/components/Calendar";
import { FormDialog, openDialog } from "@/components/Dialog";
import { SERVICES_TEXT, type DocTypeId, type PairId, type UrgencyId } from "./content";
import { Banknote, Clock, FileText, Files, Languages } from "lucide-react";
import { Tip } from "@/components/dash/widgets";

type SavedRequest = {
  ref: string;
  docType: string;
  pair: string;
  pages: number;
  estimate: number;
  deadline: string;
  name: string;
};

const STORAGE_REQ = "wordbridge-requests-v1";

function isStudioClosed(iso: string): boolean {
  const dow = parseISODate(iso).getDay();
  const day = Number(iso.slice(8, 10));
  return dow === 0 || day === 15 || day === 28;
}

function addBusinessDays(startIso: string, businessDays: number): string {
  let cur = startIso;
  let added = 0;
  while (added < businessDays) {
    cur = addDays(cur, 1);
    if (!isStudioClosed(cur)) added += 1;
  }
  return cur;
}

function calcEstimate(docType: DocTypeId, pair: PairId, pagesRaw: number, urgency: UrgencyId) {
  const doc = SERVICES_TEXT.docTypes.find((d) => d.value === docType) ?? SERVICES_TEXT.docTypes[0];
  const p = SERVICES_TEXT.languagePairs.find((x) => x.value === pair) ?? SERVICES_TEXT.languagePairs[0];
  const u = SERVICES_TEXT.urgencies.find((x) => x.value === urgency) ?? SERVICES_TEXT.urgencies[0];
  const pages = Math.max(1, Math.min(500, Math.round(pagesRaw || 1)));
  const unitRate = Math.round((doc.baseRate * p.mult * u.mult) / 10) * 10;
  const total = unitRate * pages;
  const extraPageDays = pages > 5 ? Math.ceil((pages - 5) / 5) : 0;
  const estDays = Math.max(1, Math.ceil((doc.baseDays + extraPageDays) * u.dayFactor));
  return { pages, unitRate, total, estDays };
}

export function ServiceSelectButton({ docType, label }: { docType: DocTypeId; label: string }) {
  const onClick = () => {
    window.dispatchEvent(new CustomEvent("wordbridge:select-type", { detail: docType }));
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <button type="button" onClick={onClick} {...stylex.props(s.rowBtn)}>
      {label} <ArrowRight size={16} aria-hidden />
    </button>
  );
}

export function ServicesWorkspaceClient({ lang }: { lang: Lang }) {
  const T = SERVICES_TEXT;
  const [docType, setDocType] = useState<DocTypeId>("official");
  const [pair, setPair] = useState<PairId>("th-en");
  const [pagesInput, setPagesInput] = useState("3");
  const [urgency, setUrgency] = useState<UrgencyId>("standard");
  const [minDate, setMinDate] = useState("");
  const [intakeDate, setIntakeDate] = useState("");
  const [deadline, setDeadline] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState<SavedRequest[]>([]);

  const est = useMemo(() => calcEstimate(docType, pair, Number(pagesInput), urgency), [docType, pair, pagesInput, urgency]);
  const stdDays = useMemo(() => calcEstimate(docType, pair, Number(pagesInput), "standard").estDays, [docType, pair, pagesInput]);
  const expDays = useMemo(() => calcEstimate(docType, pair, Number(pagesInput), "express").estDays, [docType, pair, pagesInput]);

  useEffect(() => {
    const today = toISODate(new Date());
    setMinDate(today);
    const start = isStudioClosed(today) ? addBusinessDays(today, 1) : today;
    setIntakeDate(start);
    const due = addBusinessDays(start, 2);
    setDeadline(`${due}T16:00`);
    try {
      const raw = localStorage.getItem(STORAGE_REQ);
      if (raw) setSaved(JSON.parse(raw) as SavedRequest[]);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const onType = (e: Event) => {
      const t = (e as CustomEvent<DocTypeId>).detail;
      if (t) setDocType(t);
    };
    window.addEventListener("wordbridge:select-type", onType);
    return () => window.removeEventListener("wordbridge:select-type", onType);
  }, []);

  const docOptions = useMemo(() => T.docTypes.map((d) => ({ value: d.value, label: `${d.label[lang]} (${money(d.baseRate, lang)})` })), [lang, T.docTypes]);
  const pairOptions = useMemo(() => T.languagePairs.map((p) => ({ value: p.value, label: p.label[lang] })), [lang, T.languagePairs]);
  const urgencyOptions = useMemo(() => T.urgencies.map((u) => ({ value: u.value, label: u.label[lang] })), [lang, T.urgencies]);

  const projectedStdDue = intakeDate ? addBusinessDays(intakeDate, stdDays) : "";
  const projectedExpDue = intakeDate ? addBusinessDays(intakeDate, expDays) : "";
  const activeDueDate = urgency === "standard" ? projectedStdDue : intakeDate ? addBusinessDays(intakeDate, est.estDays) : "";

  const marks = useMemo(() => {
    const m: Record<string, string> = {};
    if (!minDate) return m;
    for (let i = 0; i <= 45; i++) {
      const d = addDays(minDate, i);
      const day = Number(d.slice(8, 10));
      if (day === 15 || day === 28) m[d] = T.calendar.markHoliday[lang];
    }
    if (intakeDate) m[intakeDate] = T.calendar.markIntake[lang];
    if (activeDueDate && activeDueDate !== intakeDate) m[activeDueDate] = T.calendar.markDue[lang];
    return m;
  }, [minDate, intakeDate, activeDueDate, lang, T.calendar.markHoliday, T.calendar.markIntake, T.calendar.markDue]);

  const handleConfirm = () => {
    const docLabel = T.docTypes.find((d) => d.value === docType)?.label[lang] ?? docType;
    const pairLabel = T.languagePairs.find((p) => p.value === pair)?.label[lang] ?? pair;
    const rec: SavedRequest = {
      ref: `WB-${String(Date.now()).slice(-4)}`,
      docType: docLabel,
      pair: pairLabel,
      pages: est.pages,
      estimate: est.total,
      deadline,
      name,
    };
    const next = [rec, ...saved].slice(0, 5);
    setSaved(next);
    try { localStorage.setItem(STORAGE_REQ, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const docName = T.docTypes.find((d) => d.value === docType)?.label[lang] ?? "-";
  const pairName = T.languagePairs.find((p) => p.value === pair)?.label[lang] ?? "-";
  const urgName = T.urgencies.find((u) => u.value === urgency)?.label[lang] ?? "-";

  return (
    <>
      {/* II. Estimator */}
      <section id="pricing" {...stylex.props(s.sectionRule)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.roman)}>{T.pricing.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.pricing.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.pricing.lead[lang]}</p>
            </div>
          </div>

          <div {...stylex.props(s.estGrid)}>
            <div {...stylex.props(s.estControls)}>
              <Autocomplete
                lang={lang}
                label={T.pricing.docTypeLabel[lang]}
                options={docOptions}
                value={docType}
                onChange={(v) => setDocType(v as DocTypeId)}
                required
              />
              <Autocomplete
                lang={lang}
                label={T.pricing.pairLabel[lang]}
                options={pairOptions}
                value={pair}
                onChange={(v) => setPair(v as PairId)}
                required
              />
              <div {...stylex.props(s.row2)}>
                <div {...stylex.props(s.pageField)}>
                  <TextField
                    label={T.pricing.pagesLabel[lang]}
                    value={pagesInput}
                    onChange={(v) => setPagesInput(v.replace(/[^0-9]/g, ""))}
                    inputMode="numeric"
                    required
                  />
                  <div {...stylex.props(s.pageSteps)}>
                    <button type="button" aria-label="-" onClick={() => setPagesInput(String(Math.max(1, est.pages - 1)))} {...stylex.props(s.stepBtn)}>−</button>
                    <button type="button" aria-label="+" onClick={() => setPagesInput(String(Math.min(500, est.pages + 1)))} {...stylex.props(s.stepBtn)}>+</button>
                  </div>
                </div>
                <Autocomplete
                  lang={lang}
                  label={T.pricing.urgencyLabel[lang]}
                  options={urgencyOptions}
                  value={urgency}
                  onChange={(v) => setUrgency(v as UrgencyId)}
                />
              </div>
              <div {...stylex.props(s.urgPills)}>
                {T.urgencies.map((u) => (
                  <button
                    key={u.value}
                    type="button"
                    onClick={() => setUrgency(u.value)}
                    {...stylex.props(s.urgBtn, urgency === u.value && s.urgOn)}
                  >
                    {u.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            <aside {...stylex.props(s.ledgerCard)}>
              <div {...stylex.props(s.ledgerTop)}>
                <span {...stylex.props(s.ledgerEyebrow)}>{T.pricing.estimateTitle[lang]}</span>
                <strong {...stylex.props(s.ledgerPrice)}>{money(est.total, lang)}</strong>
              </div>
              <dl {...stylex.props(s.ledgerDl)}>
                <div {...stylex.props(s.ledgerRow)}><dt><Tip label={T.pricing.docTypeLabel[lang]}><FileText size={17} aria-hidden /></Tip></dt><dd>{docName}</dd></div>
                <div {...stylex.props(s.ledgerRow)}><dt><Tip label={T.pricing.pairLabel[lang]}><Languages size={17} aria-hidden /></Tip></dt><dd>{pairName}</dd></div>
                <div {...stylex.props(s.ledgerRow)}><dt><Tip label={T.pricing.pagesLabel[lang]}><Files size={17} aria-hidden /></Tip></dt><dd>{est.pages}</dd></div>
                <div {...stylex.props(s.ledgerRow)}><dt><Tip label={T.pricing.perPage[lang]}><Banknote size={17} aria-hidden /></Tip></dt><dd>{money(est.unitRate, lang)}</dd></div>
                <div {...stylex.props(s.ledgerRow)}><dt><Tip label={T.pricing.estDays[lang]}><Clock size={17} aria-hidden /></Tip></dt><dd>{est.estDays} {T.pricing.daysUnit[lang]}</dd></div>
              </dl>
              <button
                type="button"
                onClick={() => {
                  if (activeDueDate) setDeadline(`${activeDueDate}T16:00`);
                  openDialog("services-request");
                }}
                {...stylex.props(s.btnPrimary)}
              >
                {T.pricing.openDialogBtn[lang]}
              </button>
              <p {...stylex.props(s.disclaimer)}>{T.pricing.disclaimer[lang]}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* III. Process (rendered cleanly in server or passed via slot — kept below calendar by placing wrapper) */}
      <section id="calendar" {...stylex.props(s.sectionTint)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.roman)}>{T.calendar.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.calendar.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.calendar.lead[lang]}</p>
            </div>
          </div>

          <div {...stylex.props(s.calGrid)}>
            <div {...stylex.props(s.calCard)}>
              <Calendar
                lang={lang}
                value={intakeDate}
                onSelect={(d) => {
                  setIntakeDate(d);
                  setDeadline(`${addBusinessDays(d, est.estDays)}T16:00`);
                }}
                min={minDate || undefined}
                isDisabled={isStudioClosed}
                marks={marks}
                rangeStart={intakeDate || undefined}
                rangeEnd={activeDueDate || undefined}
              />
            </div>

            <div {...stylex.props(s.scheduleInfo)}>
              <div {...stylex.props(s.schedRow)}>
                <span {...stylex.props(s.schedLabel)}>{T.calendar.intakeLabel[lang]}</span>
                <strong {...stylex.props(s.schedVal)}>{intakeDate ? formatDateTime(intakeDate, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
              </div>
              <div {...stylex.props(s.schedRow)}>
                <span {...stylex.props(s.schedLabel)}>{T.calendar.stdDueLabel[lang]}</span>
                <strong {...stylex.props(s.schedVal)}>{projectedStdDue ? formatDateTime(projectedStdDue, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
              </div>
              <div {...stylex.props(s.schedRowGold)}>
                <span {...stylex.props(s.schedLabel)}>{T.calendar.expDueLabel[lang]}</span>
                <strong {...stylex.props(s.schedVal)}>{projectedExpDue ? formatDateTime(projectedExpDue, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
              </div>
              <p {...stylex.props(s.mutedText)}>{T.calendar.cutoffNote[lang]}</p>
              <button
                type="button"
                onClick={() => {
                  if (activeDueDate) setDeadline(`${activeDueDate}T16:00`);
                  openDialog("services-request");
                }}
                {...stylex.props(s.btnPrimary)}
              >
                {T.calendar.bookFromCal[lang]}
              </button>

              {saved.length > 0 && (
                <div {...stylex.props(s.savedBox)}>
                  <strong {...stylex.props(s.savedHead)}>{T.pricing.recentTitle[lang]}</strong>
                  <ul {...stylex.props(s.savedList)}>
                    {saved.map((r) => (
                      <li key={r.ref} {...stylex.props(s.savedItem)}>
                        <strong>{r.ref} · {r.name}</strong>
                        <span>{r.docType} · {r.pair} ×{r.pages} ({money(r.estimate, lang)})</span>
                        <span>{r.deadline ? formatDateTime(r.deadline, DEFAULT_FORMAT.datetime[lang]) : "-"}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <FormDialog
        dialogKey="services-request"
        lang={lang}
        title={T.pricing.dialogTitle[lang]}
        missing={!name.trim() || !contact.trim() || !deadline || est.pages < 1}
        summary={[
          [T.pricing.docTypeLabel[lang], docName],
          [T.pricing.pairLabel[lang], pairName],
          [T.pricing.pagesLabel[lang], String(est.pages)],
          [T.pricing.urgencyLabel[lang], urgName],
          [T.pricing.deadlineLabel[lang], deadline ? formatDateTime(deadline, DEFAULT_FORMAT.datetime[lang]) : "-"],
          [T.pricing.estimateTitle[lang], money(est.total, lang)],
          [T.pricing.nameLabel[lang], name],
          [T.pricing.contactLabel[lang], contact],
          [T.pricing.notesLabel[lang], notes || "-"],
        ]}
        onConfirm={handleConfirm}
      >
        <div {...stylex.props(s.inlineEst)}>
          <span>{T.pricing.estimateTitle[lang]}</span>
          <strong>{money(est.total, lang)} ({est.estDays} {T.pricing.daysUnit[lang]})</strong>
        </div>
        <Autocomplete lang={lang} label={T.pricing.docTypeLabel[lang]} options={docOptions} value={docType} onChange={(v) => setDocType(v as DocTypeId)} required />
        <Autocomplete lang={lang} label={T.pricing.pairLabel[lang]} options={pairOptions} value={pair} onChange={(v) => setPair(v as PairId)} required />
        <TextField label={T.pricing.pagesLabel[lang]} value={pagesInput} onChange={(v) => setPagesInput(v.replace(/[^0-9]/g, ""))} inputMode="numeric" required />
        <Autocomplete lang={lang} label={T.pricing.urgencyLabel[lang]} options={urgencyOptions} value={urgency} onChange={(v) => setUrgency(v as UrgencyId)} />
        <DateTimeField
          lang={lang}
          label={T.pricing.deadlineLabel[lang]}
          type="datetime"
          value={deadline}
          onChange={setDeadline}
          min={minDate || undefined}
          isDisabled={isStudioClosed}
          hours={[9, 18]}
          step={30}
          required
        />
        <TextField label={T.pricing.nameLabel[lang]} value={name} onChange={setName} required />
        <TextField label={T.pricing.contactLabel[lang]} value={contact} onChange={setContact} required />
        <TextField label={T.pricing.notesLabel[lang]} value={notes} onChange={setNotes} multiline />
      </FormDialog>
    </>
  );
}

const s = stylex.create({
  sectionRule: {
    paddingBlock: { default: 68, "@media (max-width: 700px)": 44 },
    paddingInline: 20,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
  },
  sectionTint: {
    paddingBlock: { default: 68, "@media (max-width: 700px)": 44 },
    paddingInline: 20,
    backgroundColor: "#efece2",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
  },
  wrap: { maxWidth: 1100, marginInline: "auto" },
  secHead: { display: "flex", gap: 14, alignItems: "baseline", marginBottom: 28, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", paddingBottom: 14 },
  roman: { fontSize: "1.4rem", fontWeight: 700, color: "var(--accent)", fontFamily: "Georgia, serif", flexShrink: 0 },
  h2: { fontSize: "clamp(1.45rem, 3.2vw, 2.15rem)", fontWeight: 700, marginBottom: 4 },
  lead: { color: "var(--muted)", maxWidth: 640 },
  rowBtn: {
    minHeight: 38,
    paddingInline: 14,
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--brand)",
    backgroundColor: { default: "transparent", ":hover": "var(--brand)" },
    color: { default: "var(--brand)", ":hover": "var(--brandInk)" },
    fontWeight: 600,
    fontSize: 13,
    whiteSpace: "nowrap",
    transition: "background-color 160ms, color 160ms",
  },
  estGrid: {
    display: "grid",
    gap: 28,
    gridTemplateColumns: { default: "minmax(0, 1.15fr) minmax(0, 0.85fr)", "@media (max-width: 820px)": "1fr" },
    alignItems: "start",
  },
  estControls: { display: "grid", gap: 16 },
  row2: { display: "grid", gap: 14, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 600px)": "1fr" }, alignItems: "end" },
  pageField: { display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "end" },
  pageSteps: { display: "flex", gap: 6 },
  stepBtn: { width: 42, height: 46, borderRadius: 6, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", fontWeight: 700, fontSize: 16 },
  urgPills: { display: "flex", flexWrap: "wrap", gap: 8 },
  urgBtn: {
    minHeight: 40,
    paddingInline: 14,
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "var(--surface)",
    fontSize: 13,
    fontWeight: 600,
  },
  urgOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  ledgerCard: {
    backgroundColor: "var(--surface)",
    borderTopWidth: 5, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--accent)", borderRightColor: "var(--brand)", borderBottomColor: "var(--brand)", borderLeftColor: "var(--brand)",
    padding: 24,
    display: "grid",
    gap: 16,
  },
  ledgerTop: { display: "grid", gap: 4, paddingBottom: 12, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  ledgerEyebrow: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--muted)", fontWeight: 700 },
  ledgerPrice: { fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--brand)" },
  ledgerDl: { margin: 0, display: "grid", gap: 8, fontSize: 14 },
  ledgerRow: { display: "flex", justifyContent: "space-between", gap: 12, borderBottomWidth: 1, borderBottomStyle: "dotted", borderBottomColor: "var(--line)", paddingBottom: 6 },
  btnPrimary: {
    minHeight: 46,
    paddingInline: 20,
    borderRadius: 4,
    borderWidth: 0,
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    fontWeight: 700,
    fontSize: 14,
    transition: "transform 150ms",
    transform: { default: "none", ":hover": "translateY(-1px)" },
  },
  disclaimer: { fontSize: 12, color: "var(--muted)" },
  calGrid: {
    display: "grid",
    gap: 24,
    gridTemplateColumns: { default: "minmax(0, 1.1fr) minmax(0, 0.9fr)", "@media (max-width: 820px)": "1fr" },
    alignItems: "start",
  },
  calCard: {
    padding: 20,
    backgroundColor: "var(--surface)",
    borderTopWidth: 4, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--brand)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--line)",
  },
  scheduleInfo: { display: "grid", gap: 12 },
  schedRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center", padding: 14,
    backgroundColor: "var(--surface)",
    borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 4,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--brand)",
  },
  schedRowGold: {
    display: "flex", justifyContent: "space-between", alignItems: "center", padding: 14,
    backgroundColor: "var(--surface)",
    borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 4,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--accent)",
  },
  schedLabel: { fontSize: 14, color: "var(--muted)" },
  schedVal: { fontSize: 15, color: "var(--ink)" },
  mutedText: { fontSize: 13, color: "var(--muted)" },
  savedBox: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", paddingTop: 12, display: "grid", gap: 8 },
  savedHead: { fontSize: 13, color: "var(--brand)" },
  savedList: { display: "grid", gap: 8 },
  savedItem: { display: "grid", gap: 2, fontSize: 13, padding: 10, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  inlineEst: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, backgroundColor: "#efece2", borderLeftWidth: 3, borderLeftStyle: "solid", borderLeftColor: "var(--accent)", fontSize: 14 },
});
