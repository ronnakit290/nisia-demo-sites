"use client";
import { Minus, Plus } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useMemo, useState } from "react";
import { money, type Lang } from "@/lib/i18n";
import { addDays, formatDateTime, DEFAULT_FORMAT, toISODate } from "@/lib/datetime";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { Calendar } from "@/components/Calendar";
import { FormDialog, openDialog } from "@/components/Dialog";
import { INDUSTRIAL_TEXT, type CategoryId } from "./content";
import { CatalogGlyph } from "./Artwork";
import { Photo } from "@/components/Photo";
import { itemImage } from "@/lib/dash/assets";

type QuoteRow = { id: string; qty: number };
type SavedSurvey = { ref: string; date: string; time: string; topic: string; company: string };
type SavedQuote = { ref: string; count: number; total: number; company: string };

const STORAGE_QUOTE = "goldcog-quote-v1";
const STORAGE_SURVEY = "goldcog-survey-v1";
const SLOTS = ["09:00", "13:30", "15:30"];

function isSurveyFull(iso: string): boolean {
  const day = Number(iso.slice(8, 10));
  return day % 7 === 3 || day % 11 === 5;
}

function isSunday(iso: string): boolean {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() === 0;
}

export function IndustrialCatalogClient({ lang }: { lang: Lang }) {
  const T = INDUSTRIAL_TEXT;
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<QuoteRow[]>([]);
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("chonburi");
  const [targetDate, setTargetDate] = useState("");
  const [notes, setNotes] = useState("");
  const [minDate, setMinDate] = useState("");
  const [lastQuote, setLastQuote] = useState<SavedQuote | null>(null);

  useEffect(() => {
    setMinDate(toISODate(new Date()));
    try {
      const raw = localStorage.getItem(STORAGE_QUOTE);
      if (raw) setSelected(JSON.parse(raw) as QuoteRow[]);
    } catch { /* ignore */ }
  }, []);

  const persist = (rows: QuoteRow[]) => {
    setSelected(rows);
    try { localStorage.setItem(STORAGE_QUOTE, JSON.stringify(rows)); } catch { /* ignore */ }
  };

  const categoryOptions = useMemo(() => [
    { value: "all", label: T.catalog.allCategories[lang] },
    ...(Object.keys(T.categories) as CategoryId[]).map((k) => ({ value: k, label: T.categories[k][lang] })),
  ], [lang, T.catalog.allCategories, T.categories]);

  const provinceOptions = useMemo(() => T.provinces.map((p) => ({ value: p.value, label: p.label[lang] })), [lang, T.provinces]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return T.items.filter((it) => {
      if (cat !== "all" && it.category !== cat) return false;
      if (!term) return true;
      return (
        it.sku.toLowerCase().includes(term) ||
        it.name[lang].toLowerCase().includes(term) ||
        it.spec[lang].toLowerCase().includes(term)
      );
    });
  }, [cat, q, lang, T.items]);

  const qtyOf = (id: string) => selected.find((r) => r.id === id)?.qty ?? 0;

  const toggleItem = (id: string) => {
    if (qtyOf(id) > 0) persist(selected.filter((r) => r.id !== id));
    else persist([...selected, { id, qty: 1 }]);
  };

  const setQty = (id: string, next: number) => {
    if (next <= 0) persist(selected.filter((r) => r.id !== id));
    else persist(selected.map((r) => (r.id === id ? { ...r, qty: next } : r)));
  };

  const selectedDetails = useMemo(
    () => selected.map((r) => ({ item: T.items.find((x) => x.id === r.id)!, qty: r.qty })).filter((x) => x.item),
    [selected, T.items]
  );

  const totalEstimate = selectedDetails.reduce((sum, x) => sum + x.item.refPrice * x.qty, 0);
  const provinceLabel = provinceOptions.find((p) => p.value === province)?.label ?? "-";

  const summaryRows: [string, React.ReactNode][] = [
    [T.quoteDialog.company[lang], company],
    [T.quoteDialog.contact[lang], contact],
    [T.quoteDialog.phone[lang], phone],
    [T.quoteDialog.province[lang], provinceLabel],
    [T.quoteDialog.targetDate[lang], targetDate ? formatDateTime(targetDate, DEFAULT_FORMAT.date[lang]) : "-"],
    [
      T.quoteDialog.selectedList[lang],
      selectedDetails.length
        ? selectedDetails.map((d) => `${d.item.sku} ${d.item.name[lang]} ×${d.qty}`).join("\n")
        : T.quoteDialog.noItemsHint[lang],
    ],
    [T.quoteDialog.subtotal[lang], selectedDetails.length ? money(totalEstimate, lang) : "-"],
    [T.quoteDialog.notes[lang], notes || "-"],
  ];

  const handleConfirmQuote = () => {
    const ref = `RFQ-${String(Date.now()).slice(-5)}`;
    setLastQuote({ ref, count: selectedDetails.length, total: totalEstimate, company });
  };

  return (
    <div {...stylex.props(s.wrap)}>
      <div {...stylex.props(s.toolbar)}>
        <Autocomplete
          lang={lang}
          label={T.catalog.filterCategory[lang]}
          options={categoryOptions}
          value={cat}
          onChange={setCat}
        />
        <TextField
          label={T.catalog.searchLabel[lang]}
          value={q}
          onChange={setQ}
          inputMode="search"
          placeholder={T.catalog.searchPlaceholder[lang]}
        />
      </div>

      {lastQuote && (
        <div role="status" {...stylex.props(s.notice)}>
          <strong>{T.quoteDialog.savedBanner[lang]} {lastQuote.ref}</strong>
          <span>{lastQuote.company} · {lastQuote.count} {T.catalog.trayItems[lang]} ({money(lastQuote.total, lang)})</span>
        </div>
      )}

      {selectedDetails.length > 0 && (
        <div {...stylex.props(s.tray)}>
          <div {...stylex.props(s.trayInfo)}>
            <span {...stylex.props(s.trayBadge)}>{selectedDetails.length}</span>
            <div>
              <strong {...stylex.props(s.trayHead)}>{T.catalog.trayTitle[lang]}</strong>
              <div {...stylex.props(s.trayMeta)}>
                {T.catalog.trayTotal[lang]}: <strong>{money(totalEstimate, lang)}</strong>
              </div>
            </div>
          </div>
          <div {...stylex.props(s.trayBtns)}>
            <button type="button" onClick={() => persist([])} {...stylex.props(s.btnGhost)}>{T.catalog.trayClear[lang]}</button>
            <button type="button" onClick={() => openDialog("industrial-quote")} {...stylex.props(s.btnPrimary)}>{T.catalog.trayOpen[lang]}</button>
          </div>
        </div>
      )}

      <div {...stylex.props(s.grid)}>
        {filtered.map((item) => {
          const qty = qtyOf(item.id);
          const picked = qty > 0;
          return (
            <article key={item.id} {...stylex.props(s.card, picked && s.cardPicked)}>
              <Photo src={itemImage("industrial", item.id)} alt={item.name[lang]} round />
              <div {...stylex.props(s.cardTop)}>
                <CatalogGlyph icon={item.icon} title={item.name[lang]} />
                <div {...stylex.props(s.cardMeta)}>
                  <span {...stylex.props(s.sku)}>{item.sku}</span>
                  <span {...stylex.props(s.catTag)}>{T.categories[item.category][lang]}</span>
                </div>
              </div>
              <h3 {...stylex.props(s.cardTitle)}>{item.name[lang]}</h3>
              <p {...stylex.props(s.cardSpec)}>{item.spec[lang]}</p>
              <div {...stylex.props(s.specRow)}>
                <span>{T.catalog.leadTime[lang]}: <strong>{item.leadDays} {T.catalog.days[lang]}</strong></span>
                <span {...stylex.props(s.price)}>{money(item.refPrice, lang)} / {item.unit[lang]}</span>
              </div>
              <div {...stylex.props(s.cardFoot)}>
                {picked ? (
                  <div {...stylex.props(s.qtyWrap)}>
                    <button type="button" aria-label="-" onClick={() => setQty(item.id, qty - 1)} {...stylex.props(s.stepBtn)}><Minus size={14} aria-hidden /></button>
                    <span {...stylex.props(s.qtyNum)}>{qty}</span>
                    <button type="button" aria-label="+" onClick={() => setQty(item.id, qty + 1)} {...stylex.props(s.stepBtn)}><Plus size={14} aria-hidden /></button>
                    <button type="button" onClick={() => toggleItem(item.id)} {...stylex.props(s.rmBtn)}>{T.catalog.removeItem[lang]}</button>
                  </div>
                ) : (
                  <button type="button" onClick={() => toggleItem(item.id)} {...stylex.props(s.addBtn)}>
                    <Plus size={16} aria-hidden /> {T.catalog.addToQuote[lang]}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div {...stylex.props(s.empty)}>
          <p>{T.catalog.emptyResult[lang]}</p>
          <button type="button" onClick={() => { setCat("all"); setQ(""); }} {...stylex.props(s.btnGhost)}>{T.catalog.resetFilter[lang]}</button>
        </div>
      )}

      <div {...stylex.props(s.openRow)}>
        <button type="button" onClick={() => openDialog("industrial-quote")} {...stylex.props(s.btnPrimary)}>
          {T.catalog.trayOpen[lang]} ({selectedDetails.length})
        </button>
      </div>

      <FormDialog
        dialogKey="industrial-quote"
        lang={lang}
        title={T.quoteDialog.title[lang]}
        missing={!company.trim() || !contact.trim() || !phone.trim() || selectedDetails.length === 0}
        summary={summaryRows}
        onConfirm={handleConfirmQuote}
      >
        <div {...stylex.props(s.dialogItems)}>
          <strong {...stylex.props(s.dialogSub)}>{T.quoteDialog.selectedList[lang]} ({selectedDetails.length})</strong>
          {selectedDetails.length === 0 ? (
            <p {...stylex.props(s.warnBox)}>{T.quoteDialog.emptyWarn[lang]}</p>
          ) : (
            <ul {...stylex.props(s.miniList)}>
              {selectedDetails.map((d) => (
                <li key={d.item.id} {...stylex.props(s.miniRow)}>
                  <span>{d.item.sku} · {d.item.name[lang]}</span>
                  <div {...stylex.props(s.miniCtrl)}>
                    <button type="button" onClick={() => setQty(d.item.id, d.qty - 1)} {...stylex.props(s.miniBtn)}><Minus size={14} aria-hidden /></button>
                    <span>{d.qty}</span>
                    <button type="button" onClick={() => setQty(d.item.id, d.qty + 1)} {...stylex.props(s.miniBtn)}><Plus size={14} aria-hidden /></button>
                  </div>
                </li>
              ))}
              <li {...stylex.props(s.miniTotal)}>
                <span>{T.quoteDialog.subtotal[lang]}</span>
                <strong>{money(totalEstimate, lang)}</strong>
              </li>
            </ul>
          )}
        </div>
        <TextField label={T.quoteDialog.company[lang]} value={company} onChange={setCompany} required />
        <TextField label={T.quoteDialog.contact[lang]} value={contact} onChange={setContact} required />
        <TextField label={T.quoteDialog.phone[lang]} value={phone} onChange={setPhone} required />
        <Autocomplete lang={lang} label={T.quoteDialog.province[lang]} options={provinceOptions} value={province} onChange={setProvince} />
        <DateTimeField lang={lang} label={T.quoteDialog.targetDate[lang]} type="date" value={targetDate} onChange={setTargetDate} min={minDate || undefined} />
        <TextField label={T.quoteDialog.notes[lang]} value={notes} onChange={setNotes} multiline />
      </FormDialog>
    </div>
  );
}

export function IndustrialSurveyClient({ lang }: { lang: Lang }) {
  const T = INDUSTRIAL_TEXT;
  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [topic, setTopic] = useState("conveyor");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("chonburi");
  const [saved, setSaved] = useState<SavedSurvey[]>([]);

  useEffect(() => {
    const today = toISODate(new Date());
    setMinDate(today);
    let candidate = addDays(today, 2);
    while (isSunday(candidate) || isSurveyFull(candidate)) candidate = addDays(candidate, 1);
    setDate(candidate);
    try {
      const raw = localStorage.getItem(STORAGE_SURVEY);
      if (raw) setSaved(JSON.parse(raw) as SavedSurvey[]);
    } catch { /* ignore */ }
  }, []);

  const marks = useMemo(() => {
    const map: Record<string, string> = {};
    if (!minDate) return map;
    for (let i = 0; i <= 45; i++) {
      const d = addDays(minDate, i);
      if (isSunday(d)) continue;
      if (saved.some((x) => x.date === d)) map[d] = T.survey.markBooked[lang];
      else if (isSurveyFull(d)) map[d] = T.survey.markFull[lang];
    }
    return map;
  }, [minDate, saved, lang, T.survey.markBooked, T.survey.markFull]);

  const topicOptions = useMemo(() => T.surveyTopics.map((t) => ({ value: t.value, label: t.label[lang] })), [lang, T.surveyTopics]);
  const provinceOptions = useMemo(() => T.provinces.map((p) => ({ value: p.value, label: p.label[lang] })), [lang, T.provinces]);
  const assignedTeam = date && Number(date.slice(8, 10)) % 2 === 0 ? T.survey.teams[0][lang] : T.survey.teams[1][lang];

  const handleConfirmSurvey = () => {
    const next: SavedSurvey = {
      ref: `SV-${String(Date.now()).slice(-4)}`,
      date,
      time,
      topic: topicOptions.find((t) => t.value === topic)?.label ?? topic,
      company,
    };
    const all = [next, ...saved].slice(0, 5);
    setSaved(all);
    try { localStorage.setItem(STORAGE_SURVEY, JSON.stringify(all)); } catch { /* ignore */ }
  };

  const dtValue = date ? `${date}T${time}` : "";

  return (
    <div {...stylex.props(s.surveyGrid)}>
      <div {...stylex.props(s.calBox)}>
        <Calendar
          lang={lang}
          value={date}
          onSelect={setDate}
          min={minDate || undefined}
          isDisabled={(d) => isSunday(d) || isSurveyFull(d)}
          marks={marks}
        />
        <div {...stylex.props(s.legend)}>
          <span><i {...stylex.props(s.dotOpen)} /> {T.survey.legendOpen[lang]}</span>
          <span><i {...stylex.props(s.dotFull)} /> {T.survey.legendFull[lang]}</span>
          <span><i {...stylex.props(s.dotBooked)} /> {T.survey.legendBooked[lang]}</span>
        </div>
      </div>

      <div {...stylex.props(s.slotBox)}>
        {!date ? (
          <p {...stylex.props(s.mutedText)}>{T.survey.pickPrompt[lang]}</p>
        ) : (
          <>
            <div {...stylex.props(s.dateBadge)}>
              <span>{T.survey.selectedDate[lang]}</span>
              <strong>{formatDateTime(date, DEFAULT_FORMAT.date[lang])}</strong>
            </div>
            <div {...stylex.props(s.teamRow)}>
              <span>{T.survey.teamLabel[lang]}</span>
              <strong>{assignedTeam}</strong>
            </div>
            <div>
              <span {...stylex.props(s.slotHeading)}>{T.survey.slotLabel[lang]}</span>
              <div {...stylex.props(s.slotList)}>
                {SLOTS.map((slot) => {
                  const taken = saved.some((x) => x.date === date && x.time === slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={taken}
                      onClick={() => setTime(slot)}
                      {...stylex.props(s.slotBtn, time === slot && !taken && s.slotOn, taken && s.slotOff)}
                    >
                      {slot} {taken ? `(${T.survey.markBooked[lang]})` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
            <button type="button" onClick={() => openDialog("industrial-survey")} {...stylex.props(s.btnPrimary)}>
              {T.survey.bookBtn[lang]}
            </button>
          </>
        )}

        {saved.length > 0 && (
          <div {...stylex.props(s.savedBox)}>
            <strong {...stylex.props(s.savedHead)}>{T.survey.savedList[lang]}</strong>
            <ul {...stylex.props(s.savedList)}>
              {saved.map((item) => (
                <li key={item.ref} {...stylex.props(s.savedItem)}>
                  <span {...stylex.props(s.sku)}>{item.ref}</span>
                  <span>{formatDateTime(item.date, DEFAULT_FORMAT.date[lang])} · {item.time} — {item.company}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <FormDialog
        dialogKey="industrial-survey"
        lang={lang}
        title={T.survey.dialogTitle[lang]}
        missing={!date || !time || !company.trim() || !phone.trim()}
        summary={[
          [T.survey.dateTimeLabel[lang], dtValue ? formatDateTime(dtValue, DEFAULT_FORMAT.datetime[lang]) : "-"],
          [T.survey.teamLabel[lang], assignedTeam],
          [T.survey.scopeLabel[lang], topicOptions.find((t) => t.value === topic)?.label ?? topic],
          [T.quoteDialog.company[lang], company],
          [T.quoteDialog.phone[lang], phone],
          [T.survey.provinceLabel[lang], provinceOptions.find((p) => p.value === province)?.label ?? province],
        ]}
        onConfirm={handleConfirmSurvey}
      >
        <DateTimeField
          lang={lang}
          label={T.survey.dateTimeLabel[lang]}
          type="datetime"
          value={dtValue}
          onChange={(v) => {
            if (v.includes("T")) {
              setDate(v.slice(0, 10));
              setTime(v.slice(11, 16));
            }
          }}
          min={minDate || undefined}
          isDisabled={(d) => isSunday(d) || isSurveyFull(d)}
          hours={[9, 16]}
          step={30}
          required
        />
        <Autocomplete lang={lang} label={T.survey.scopeLabel[lang]} options={topicOptions} value={topic} onChange={setTopic} />
        <Autocomplete lang={lang} label={T.survey.provinceLabel[lang]} options={provinceOptions} value={province} onChange={setProvince} />
        <TextField label={T.quoteDialog.company[lang]} value={company} onChange={setCompany} required />
        <TextField label={T.quoteDialog.phone[lang]} value={phone} onChange={setPhone} required />
      </FormDialog>
    </div>
  );
}

const s = stylex.create({
  wrap: { display: "grid", gap: 20 },
  toolbar: {
    display: "grid",
    gap: 16,
    gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 700px)": "1fr" },
    padding: 18,
    backgroundColor: "var(--surface)",
    borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 4,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--accent)",
  },
  notice: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "space-between",
    padding: 14,
    backgroundColor: "#eef6f0",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#8ec49e",
    color: "#154325",
    fontSize: 14,
  },
  tray: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    padding: 16,
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    borderLeftWidth: 5,
    borderLeftStyle: "solid",
    borderLeftColor: "var(--accent)",
    animation: "rise 220ms both",
  },
  trayInfo: { display: "flex", alignItems: "center", gap: 12 },
  trayBadge: {
    width: 36,
    height: 36,
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
    backgroundColor: "var(--accent)",
    color: "#101820",
  },
  trayHead: { fontSize: 15 },
  trayMeta: { fontSize: 13, opacity: 0.9 },
  trayBtns: { display: "flex", gap: 10, flexWrap: "wrap" },
  grid: {
    display: "grid",
    gap: 16,
    gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 18,
    backgroundColor: "var(--surface)",
    borderTopWidth: 3, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--brand)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--line)",
    transition: "transform 160ms, border-color 160ms",
    transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  cardPicked: {
    borderTopColor: "var(--accent)", borderRightColor: "var(--accent)", borderBottomColor: "var(--accent)", borderLeftColor: "var(--accent)",
    boxShadow: "0 0 0 2px color-mix(in srgb, var(--accent) 30%, transparent)",
  },
  cardTop: { display: "flex", gap: 12, alignItems: "center" },
  cardMeta: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  sku: { fontFamily: "ui-monospace, monospace", fontSize: 12, fontWeight: 700, color: "var(--brand)", letterSpacing: "0.04em" },
  catTag: { fontSize: 12, color: "var(--muted)" },
  cardTitle: { fontSize: "1.05rem", fontWeight: 700 },
  cardSpec: { fontSize: 14, color: "var(--muted)", flexGrow: 1 },
  specRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: "var(--line)",
    fontSize: 13,
  },
  price: { fontWeight: 700, color: "var(--brand)" },
  cardFoot: { marginTop: 4 },
  addBtn: {
    width: "100%",
    minHeight: 42,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--brand)",
    backgroundColor: { default: "transparent", ":hover": "var(--brand)" },
    color: { default: "var(--brand)", ":hover": "var(--brandInk)" },
    fontWeight: 700,
    fontSize: 14,
    transition: "background-color 150ms, color 150ms",
  },
  qtyWrap: { display: "flex", alignItems: "center", gap: 8 },
  stepBtn: {
    width: 38,
    height: 38,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--brand)",
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    fontWeight: 700,
  },
  qtyNum: { minWidth: 28, textAlign: "center", fontWeight: 700, fontFamily: "ui-monospace, monospace" },
  rmBtn: {
    marginInlineStart: "auto",
    minHeight: 38,
    paddingInline: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "transparent",
    color: "var(--muted)",
    fontSize: 13,
  },
  openRow: { display: "flex", justifyContent: "center", paddingTop: 6 },
  btnPrimary: {
    minHeight: 44,
    paddingInline: 20,
    borderWidth: 0,
    backgroundColor: "var(--accent)",
    color: "#101820",
    fontWeight: 800,
    fontSize: 14,
    transition: "transform 150ms",
    transform: { default: "none", ":hover": "translateY(-1px)" },
  },
  btnGhost: {
    minHeight: 44,
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "currentColor",
    backgroundColor: "transparent",
    fontWeight: 600,
    fontSize: 14,
  },
  empty: {
    textAlign: "center",
    padding: 36,
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "var(--line)",
    display: "grid",
    gap: 12,
    justifyItems: "center",
  },
  dialogItems: { display: "grid", gap: 6 },
  dialogSub: { fontSize: 14 },
  warnBox: { fontSize: 13, color: "#b35c00", backgroundColor: "#fff4e5", padding: 10, borderWidth: 1, borderStyle: "solid", borderColor: "#f2c98a" },
  miniList: { display: "grid", gap: 6, backgroundColor: "var(--bg)", padding: 10, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  miniRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, fontSize: 13 },
  miniCtrl: { display: "flex", alignItems: "center", gap: 6 },
  miniBtn: { width: 28, height: 28, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)" },
  miniTotal: { display: "flex", justifyContent: "space-between", paddingTop: 6, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", fontSize: 14 },
  surveyGrid: {
    display: "grid",
    gap: 24,
    gridTemplateColumns: { default: "minmax(0, 1.15fr) minmax(0, 1fr)", "@media (max-width: 820px)": "1fr" },
    alignItems: "start",
  },
  calBox: {
    padding: 20,
    backgroundColor: "var(--surface)",
    borderTopWidth: 4, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--brand)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--line)",
    display: "grid",
    gap: 14,
  },
  legend: { display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: "var(--muted)" },
  dotOpen: { display: "inline-block", width: 10, height: 10, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--brand)" },
  dotFull: { display: "inline-block", width: 10, height: 10, backgroundColor: "var(--line)" },
  dotBooked: { display: "inline-block", width: 10, height: 10, backgroundColor: "var(--accent)" },
  slotBox: {
    padding: 20,
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    display: "grid",
    gap: 16,
  },
  mutedText: { color: "var(--muted)", fontSize: 14 },
  dateBadge: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, backgroundColor: "var(--bg)", borderLeftWidth: 4, borderLeftStyle: "solid", borderLeftColor: "var(--brand)", fontSize: 14 },
  teamRow: { display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--muted)" },
  slotHeading: { display: "block", fontSize: 13, fontWeight: 700, marginBottom: 8 },
  slotList: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 },
  slotBtn: {
    minHeight: 42,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "transparent",
    fontWeight: 700,
    fontSize: 14,
  },
  slotOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  slotOff: { opacity: 0.4, cursor: "not-allowed" },
  savedBox: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", paddingTop: 12, display: "grid", gap: 8 },
  savedHead: { fontSize: 13 },
  savedList: { display: "grid", gap: 6 },
  savedItem: { display: "flex", flexWrap: "wrap", gap: 8, fontSize: 13, padding: 8, backgroundColor: "var(--bg)" },
});
