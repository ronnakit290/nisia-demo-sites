"use client";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useMemo, useState } from "react";
import { money, type Lang } from "@/lib/i18n";
import { addDays, DEFAULT_FORMAT, formatDateTime, parseISODate, toISODate } from "@/lib/datetime";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { Calendar } from "@/components/Calendar";
import { FormDialog, openDialog } from "@/components/Dialog";
import { CLINIC_TEXT, type ClinicCategory } from "./content";
import { Banknote, Clock, StickyNote } from "lucide-react";
import { Tip } from "@/components/dash/widgets";

type SavedBooking = {
  ref: string;
  serviceId: string;
  doctorId: string;
  date: string;
  time: string;
  patientName: string;
};

const STORAGE_BOOKING = "lamoon-bookings-v1";
const ALL_SLOTS = ["10:00", "11:30", "13:30", "15:00", "16:30", "18:00"];

function getDoctor(id: string) {
  return CLINIC_TEXT.doctors.items.find((d) => d.id === id) ?? CLINIC_TEXT.doctors.items[0];
}

function isDoctorOff(iso: string, doctorId: string): boolean {
  const doc = getDoctor(doctorId);
  const dow = parseISODate(iso).getDay();
  return !doc.workDays.includes(dow);
}

function isDayFull(iso: string, doctorId: string): boolean {
  const day = Number(iso.slice(8, 10));
  const salt = doctorId.length % 3;
  return (day + salt) % 8 === 0;
}

function isPresetBusySlot(iso: string, doctorId: string, slot: string): boolean {
  const day = Number(iso.slice(8, 10));
  const idx = ALL_SLOTS.indexOf(slot);
  return (day + doctorId.charCodeAt(3) + idx) % 5 === 0;
}

export function ClinicPriceTableClient({ lang }: { lang: Lang }) {
  const T = CLINIC_TEXT;
  const [cat, setCat] = useState("all");

  const options = useMemo(() => [
    { value: "all", label: T.prices.all[lang] },
    ...(Object.keys(T.categories) as ClinicCategory[]).map((k) => ({ value: k, label: T.categories[k][lang] })),
  ], [lang, T.prices.all, T.categories]);

  const rows = useMemo(
    () => T.services.items.filter((it) => cat === "all" || it.category === cat),
    [cat, T.services.items]
  );

  const pickForBooking = (serviceId: string) => {
    window.dispatchEvent(new CustomEvent("lamoon:select-service", { detail: serviceId }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div {...stylex.props(s.tableWrap)}>
      <div {...stylex.props(s.filterBar)}>
        <Autocomplete lang={lang} label={T.prices.filterLabel[lang]} options={options} value={cat} onChange={setCat} />
      </div>
      <div {...stylex.props(s.scrollX)}>
        <table {...stylex.props(s.table)}>
          <thead>
            <tr>
              <th {...stylex.props(s.th)}>{T.prices.colService[lang]}</th>
              <th {...stylex.props(s.th)}>{T.prices.colCategory[lang]}</th>
              <th {...stylex.props(s.th)}><Tip label={T.prices.colDuration[lang]}><Clock size={17} aria-hidden /></Tip></th>
              <th {...stylex.props(s.thRight)}><Tip label={T.prices.colPrice[lang]}><Banknote size={17} aria-hidden /></Tip></th>
              <th {...stylex.props(s.th)}><Tip label={T.prices.colNote[lang]}><StickyNote size={17} aria-hidden /></Tip></th>
              <th {...stylex.props(s.thCenter)}>{T.prices.colAction[lang]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.id} {...stylex.props(s.tr)}>
                <td {...stylex.props(s.tdBold)}>{item.name[lang]}</td>
                <td {...stylex.props(s.tdMuted)}>{T.categories[item.category][lang]}</td>
                <td {...stylex.props(s.tdMuted)}>{item.durationMin} {T.services.durationUnit[lang]}</td>
                <td {...stylex.props(s.tdPrice)}>{money(item.price, lang)}</td>
                <td {...stylex.props(s.tdMuted)}>{item.courseNote[lang]}</td>
                <td {...stylex.props(s.tdCenter)}>
                  <button type="button" onClick={() => pickForBooking(item.id)} {...stylex.props(s.tableBtn)}>
                    {T.services.bookThis[lang]}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p {...stylex.props(s.disclaimer)}>{T.prices.disclaimer[lang]}</p>
    </div>
  );
}

export function ClinicBookQuickButton({ lang, serviceId, doctorId, label }: { lang: Lang; serviceId?: string; doctorId?: string; label: string }) {
  const onClick = () => {
    if (serviceId) window.dispatchEvent(new CustomEvent("lamoon:select-service", { detail: serviceId }));
    if (doctorId) window.dispatchEvent(new CustomEvent("lamoon:select-doctor", { detail: doctorId }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <button type="button" onClick={onClick} aria-label={label} data-lang={lang} {...stylex.props(s.quickBtn)}>
      {label}
    </button>
  );
}

export function ClinicBookingClient({ lang }: { lang: Lang }) {
  const T = CLINIC_TEXT;
  const [serviceId, setServiceId] = useState(T.services.items[0].id);
  const [doctorId, setDoctorId] = useState(T.doctors.items[0].id);
  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitType, setVisitType] = useState("new");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState<SavedBooking[]>([]);

  const nextAvailableDate = (baseIso: string, docId: string) => {
    let cur = addDays(baseIso, 1);
    for (let i = 0; i < 30; i++) {
      if (!isDoctorOff(cur, docId) && !isDayFull(cur, docId)) return cur;
      cur = addDays(cur, 1);
    }
    return cur;
  };

  useEffect(() => {
    const today = toISODate(new Date());
    setMinDate(today);
    const first = nextAvailableDate(today, doctorId);
    setDate(first);
    try {
      const raw = localStorage.getItem(STORAGE_BOOKING);
      if (raw) setSaved(JSON.parse(raw) as SavedBooking[]);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const onSvc = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) setServiceId(id);
    };
    const onDoc = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) {
        setDoctorId(id);
        setTime("");
        if (minDate) setDate(nextAvailableDate(minDate, id));
      }
    };
    window.addEventListener("lamoon:select-service", onSvc);
    window.addEventListener("lamoon:select-doctor", onDoc);
    return () => {
      window.removeEventListener("lamoon:select-service", onSvc);
      window.removeEventListener("lamoon:select-doctor", onDoc);
    };
  }, [minDate]);

  const serviceOptions = useMemo(
    () => T.services.items.map((x) => ({ value: x.id, label: `${x.name[lang]} (${money(x.price, lang)})` })),
    [lang, T.services.items]
  );

  const doctorOptions = useMemo(
    () => T.doctors.items.map((d) => ({ value: d.id, label: `${d.name[lang]} — ${d.workDaysLabel[lang]}` })),
    [lang, T.doctors.items]
  );

  const visitOptions = useMemo(() => [
    { value: "new", label: T.booking.visitNew[lang] },
    { value: "return", label: T.booking.visitReturn[lang] },
  ], [lang, T.booking.visitNew, T.booking.visitReturn]);

  const currentService = T.services.items.find((x) => x.id === serviceId) ?? T.services.items[0];
  const currentDoctor = getDoctor(doctorId);

  const handleDoctorChange = (nextDoc: string) => {
    setDoctorId(nextDoc);
    setTime("");
    if (date && (isDoctorOff(date, nextDoc) || isDayFull(date, nextDoc)) && minDate) {
      setDate(nextAvailableDate(minDate, nextDoc));
    }
  };

  const marks = useMemo(() => {
    const out: Record<string, string> = {};
    if (!minDate) return out;
    for (let i = 0; i <= 45; i++) {
      const d = addDays(minDate, i);
      if (isDoctorOff(d, doctorId)) continue;
      if (saved.some((b) => b.date === d && b.doctorId === doctorId)) out[d] = T.booking.markMine[lang];
      else if (isDayFull(d, doctorId)) out[d] = T.booking.markFull[lang];
    }
    return out;
  }, [minDate, doctorId, saved, lang, T.booking.markMine, T.booking.markFull]);

  const dtValue = date && time ? `${date}T${time}` : date || "";

  const handleConfirm = () => {
    const rec: SavedBooking = {
      ref: `LM-${String(Date.now()).slice(-4)}`,
      serviceId,
      doctorId,
      date,
      time: time || ALL_SLOTS[0],
      patientName,
    };
    const next = [rec, ...saved].slice(0, 6);
    setSaved(next);
    try { localStorage.setItem(STORAGE_BOOKING, JSON.stringify(next)); } catch { /* ignore */ }
  };

  return (
    <div {...stylex.props(s.bookShell)}>
      <div {...stylex.props(s.pickers)}>
        <Autocomplete lang={lang} label={T.booking.serviceLabel[lang]} options={serviceOptions} value={serviceId} onChange={setServiceId} required />
        <Autocomplete lang={lang} label={T.booking.doctorLabel[lang]} options={doctorOptions} value={doctorId} onChange={handleDoctorChange} required />
      </div>

      <div {...stylex.props(s.bookGrid)}>
        <div {...stylex.props(s.calPanel)}>
          <h3 {...stylex.props(s.subHead)}>{T.booking.calendarTitle[lang]}</h3>
          <Calendar
            lang={lang}
            value={date}
            onSelect={(d) => { setDate(d); setTime(""); }}
            min={minDate || undefined}
            isDisabled={(d) => isDoctorOff(d, doctorId) || isDayFull(d, doctorId)}
            marks={marks}
          />
          <p {...stylex.props(s.hint)}>{T.booking.offDayHint[lang]}</p>
        </div>

        <div {...stylex.props(s.slotPanel)}>
          <h3 {...stylex.props(s.subHead)}>{T.booking.slotTitle[lang]}</h3>
          {!date ? (
            <p {...stylex.props(s.hint)}>{T.booking.noDate[lang]}</p>
          ) : (
            <div {...stylex.props(s.slots)}>
              {ALL_SLOTS.map((slot) => {
                const mine = saved.some((b) => b.date === date && b.doctorId === doctorId && b.time === slot);
                const busy = isPresetBusySlot(date, doctorId, slot);
                const disabled = mine || busy;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={disabled}
                    onClick={() => setTime(slot)}
                    {...stylex.props(s.slotBtn, time === slot && !disabled && s.slotOn, disabled && s.slotOff)}
                  >
                    <span>{slot}</span>
                    {mine && <small {...stylex.props(s.slotTag)}>{T.booking.slotMine[lang]}</small>}
                    {!mine && busy && <small {...stylex.props(s.slotTag)}>{T.booking.slotFull[lang]}</small>}
                  </button>
                );
              })}
            </div>
          )}

          <div {...stylex.props(s.selectionCard)}>
            <strong {...stylex.props(s.selTitle)}>{T.booking.summaryTitle[lang]}</strong>
            <div {...stylex.props(s.selRow)}><span>{currentService.name[lang]}</span><strong>{money(currentService.price, lang)}</strong></div>
            <div {...stylex.props(s.selRow)}><span>{currentDoctor.name[lang]}</span><span>{currentDoctor.workDaysLabel[lang]}</span></div>
            <div {...stylex.props(s.selRow)}>
              <span>{date ? formatDateTime(date, DEFAULT_FORMAT.date[lang]) : "-"}</span>
              <strong>{time || "-"}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openDialog("clinic-booking")}
            disabled={!date || !time}
            {...stylex.props(s.ctaBtn, (!date || !time) && s.ctaDisabled)}
          >
            {T.booking.openForm[lang]}
          </button>

          <p {...stylex.props(s.calmNote)}>{T.booking.calmNotice[lang]}</p>

          {saved.length > 0 && (
            <div {...stylex.props(s.recentBox)}>
              <strong {...stylex.props(s.recentTitle)}>{T.booking.recentTitle[lang]}</strong>
              <ul {...stylex.props(s.recentList)}>
                {saved.map((b) => {
                  const sv = T.services.items.find((x) => x.id === b.serviceId);
                  const dr = getDoctor(b.doctorId);
                  return (
                    <li key={b.ref} {...stylex.props(s.recentItem)}>
                      <strong>{b.ref} · {formatDateTime(b.date, DEFAULT_FORMAT.date[lang])} {b.time}</strong>
                      <span>{sv?.name[lang]} · {dr.name[lang]}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>

      <FormDialog
        dialogKey="clinic-booking"
        lang={lang}
        title={T.booking.dialogTitle[lang]}
        missing={!patientName.trim() || !phone.trim() || !date || !time}
        summary={[
          [T.booking.serviceLabel[lang], `${currentService.name[lang]} (${money(currentService.price, lang)})`],
          [T.booking.doctorLabel[lang], currentDoctor.name[lang]],
          [T.booking.dateTime[lang], dtValue ? formatDateTime(dtValue, DEFAULT_FORMAT.datetime[lang]) : "-"],
          [T.booking.patientName[lang], patientName],
          [T.booking.phone[lang], phone],
          [T.booking.firstVisit[lang], visitOptions.find((v) => v.value === visitType)?.label ?? "-"],
          [T.booking.notes[lang], notes || "-"],
        ]}
        onConfirm={handleConfirm}
      >
        <DateTimeField
          lang={lang}
          label={T.booking.dateTime[lang]}
          type="datetime"
          value={dtValue}
          onChange={(v) => {
            if (v.includes("T")) {
              setDate(v.slice(0, 10));
              setTime(v.slice(11, 16));
            }
          }}
          min={minDate || undefined}
          isDisabled={(d) => isDoctorOff(d, doctorId) || isDayFull(d, doctorId)}
          hours={[10, 18]}
          step={30}
          required
        />
        <TextField label={T.booking.patientName[lang]} value={patientName} onChange={setPatientName} required />
        <TextField label={T.booking.phone[lang]} value={phone} onChange={setPhone} inputMode="tel" required />
        <Autocomplete lang={lang} label={T.booking.firstVisit[lang]} options={visitOptions} value={visitType} onChange={setVisitType} />
        <TextField label={T.booking.notes[lang]} value={notes} onChange={setNotes} multiline />
      </FormDialog>
    </div>
  );
}

const s = stylex.create({
  tableWrap: { display: "grid", gap: 18 },
  filterBar: { maxWidth: 340 },
  scrollX: { overflowX: "auto", backgroundColor: "var(--surface)", borderRadius: 24, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: 660, fontSize: 14 },
  th: { textAlign: "start", paddingBlock: 14, paddingInline: 16, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", color: "var(--muted)", fontWeight: 600, backgroundColor: "#faf1ee" },
  thRight: { textAlign: "end", paddingBlock: 14, paddingInline: 16, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", color: "var(--muted)", fontWeight: 600, backgroundColor: "#faf1ee" },
  thCenter: { textAlign: "center", paddingBlock: 14, paddingInline: 16, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", color: "var(--muted)", fontWeight: 600, backgroundColor: "#faf1ee" },
  tr: { borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  tdBold: { paddingBlock: 14, paddingInline: 16, fontWeight: 600 },
  tdMuted: { paddingBlock: 14, paddingInline: 16, color: "var(--muted)" },
  tdPrice: { paddingBlock: 14, paddingInline: 16, textAlign: "end", fontWeight: 700, color: "var(--brand)", whiteSpace: "nowrap" },
  tdCenter: { paddingBlock: 12, paddingInline: 14, textAlign: "center" },
  tableBtn: {
    minHeight: 36,
    paddingInline: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--brand)",
    backgroundColor: { default: "transparent", ":hover": "var(--brand)" },
    color: { default: "var(--brand)", ":hover": "var(--brandInk)" },
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    transition: "background-color 160ms, color 160ms",
  },
  disclaimer: { fontSize: 13, color: "var(--muted)" },
  quickBtn: {
    alignSelf: "flex-start",
    minHeight: 38,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--brand)",
    backgroundColor: { default: "transparent", ":hover": "var(--brand)" },
    color: { default: "var(--brand)", ":hover": "var(--brandInk)" },
    fontSize: 13,
    fontWeight: 600,
    transition: "background-color 160ms, color 160ms",
  },
  bookShell: {
    backgroundColor: "var(--surface)",
    borderRadius: 30,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    padding: { default: 28, "@media (max-width: 700px)": 18 },
    display: "grid",
    gap: 24,
    boxShadow: "0 18px 46px rgba(156,74,95,0.08)",
  },
  pickers: {
    display: "grid",
    gap: 16,
    gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 700px)": "1fr" },
  },
  bookGrid: {
    display: "grid",
    gap: 24,
    gridTemplateColumns: { default: "minmax(0, 1.1fr) minmax(0, 1fr)", "@media (max-width: 820px)": "1fr" },
    alignItems: "start",
  },
  calPanel: { display: "grid", gap: 12, padding: 18, borderRadius: 24, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  slotPanel: { display: "grid", gap: 16 },
  subHead: { fontSize: "1.05rem", color: "var(--ink)" },
  hint: { fontSize: 13, color: "var(--muted)" },
  slots: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 },
  slotBtn: {
    minHeight: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "var(--bg)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
    transition: "background-color 150ms, border-color 150ms",
  },
  slotOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  slotOff: { opacity: 0.42, cursor: "not-allowed" },
  slotTag: { fontSize: 10, opacity: 0.85 },
  selectionCard: { padding: 16, borderRadius: 20, backgroundColor: "#faf1ee", display: "grid", gap: 6, fontSize: 14 },
  selTitle: { color: "var(--brand)", fontSize: 13 },
  selRow: { display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  ctaBtn: {
    minHeight: 48,
    borderRadius: 999,
    borderWidth: 0,
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    fontWeight: 700,
    fontSize: 15,
    transition: "transform 160ms",
    transform: { default: "none", ":hover": "translateY(-1px)" },
  },
  ctaDisabled: { opacity: 0.45, cursor: "not-allowed" },
  calmNote: { fontSize: 12, color: "var(--muted)", textAlign: "center" },
  recentBox: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", paddingTop: 12, display: "grid", gap: 8 },
  recentTitle: { fontSize: 13, color: "var(--brand)" },
  recentList: { display: "grid", gap: 8 },
  recentItem: { display: "grid", gap: 2, fontSize: 13, padding: 10, borderRadius: 14, backgroundColor: "var(--bg)" },
});
