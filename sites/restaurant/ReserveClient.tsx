"use client";
import { ArrowRight, Circle } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Calendar } from "@/components/Calendar";
import { FormDialog, openDialog } from "@/components/Dialog";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { Button } from "@/components/ui";
import { DEFAULT_FORMAT, addDays, formatDateTime, parseISODate, toISODate } from "@/lib/datetime";
import type { Lang } from "@/lib/i18n";
import { pathOf } from "@/lib/seo";
import { REST_COPY, REST_PARTY_OPTIONS, REST_SLOTS, REST_ZONES } from "./content";

const RESERVE_DIALOG = "restaurant-reserve-form";
const STORAGE_KEY = "nisia-demo-restaurant-bookings";

type DemoBooking = {
  ref: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  party: string;
  zoneLabel: string;
  note: string;
};

function tableStatus(iso: string, today: string): "closed" | "full" | "few" | "open" {
  const dow = parseISODate(iso).getDay();
  if (dow === 1) return "closed";
  if (!today) return "open";
  const seed = Number(iso.replaceAll("-", "")) % 13;
  if (iso === addDays(today, 2) || seed === 0) return "full";
  if (dow === 5 || dow === 6 || seed === 3) return "few";
  return "open";
}

export function HomeHoursCalendar({ lang }: { lang: Lang }) {
  const [today, setToday] = useState("");
  useEffect(() => { setToday(toISODate(new Date())); }, []);

  const marks = useMemo(() => {
    if (!today) return {};
    const out: Record<string, string> = {};
    for (let i = 0; i < 40; i++) {
      const d = addDays(today, i);
      const st = tableStatus(d, today);
      out[d] =
        st === "closed" ? REST_COPY.calLegendClosed[lang]
          : st === "full" ? REST_COPY.calLegendFull[lang]
            : st === "few" ? REST_COPY.calLegendFew[lang]
              : REST_COPY.calLegendOpen[lang];
    }
    return out;
  }, [today, lang]);

  return (
    <div {...stylex.props(s.homeCalBox)}>
      <div {...stylex.props(s.calPanel)}>
        <Calendar
          lang={lang}
          min={today || undefined}
          isDisabled={(iso) => tableStatus(iso, today) === "closed"}
          marks={marks}
        />
      </div>
      <div {...stylex.props(s.homeCalSide)}>
        <h3 {...stylex.props(s.sideHeading)}>{REST_COPY.hoursLabel[lang]}</h3>
        <p>{REST_COPY.hoursLunch[lang]}</p>
        <p>{REST_COPY.hoursDinner[lang]}</p>
        <p {...stylex.props(s.muted)}>{REST_COPY.hoursClosed[lang]}</p>
        <Link href={pathOf(lang, "restaurant", "reserve")} {...stylex.props(s.goldLink)}>
          {REST_COPY.ctaReserve[lang]} <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export function ReserveClient({ lang }: { lang: Lang }) {
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:30");
  const [party, setParty] = useState("2");
  const [zone, setZone] = useState("main");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState<DemoBooking | null>(null);

  useEffect(() => {
    const t = toISODate(new Date());
    setToday(t);
    const first = parseISODate(t).getDay() === 1 ? addDays(t, 1) : t;
    setDate(first);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSaved(JSON.parse(raw) as DemoBooking);
    } catch {
      // ignore
    }
  }, []);

  const marks = useMemo(() => {
    if (!today) return {};
    const out: Record<string, string> = {};
    for (let i = 0; i < 60; i++) {
      const d = addDays(today, i);
      const st = tableStatus(d, today);
      out[d] =
        st === "closed" ? REST_COPY.calLegendClosed[lang]
          : st === "full" ? REST_COPY.calLegendFull[lang]
            : st === "few" ? REST_COPY.calLegendFew[lang]
              : REST_COPY.calLegendOpen[lang];
    }
    return out;
  }, [today, lang]);

  const zoneOptions = useMemo(() => REST_ZONES.map((z) => ({ value: z.value, label: z.label[lang] })), [lang]);
  const partyOptions = useMemo(() => REST_PARTY_OPTIONS.map((p) => ({ value: p.value, label: p.label[lang] })), [lang]);
  const activeZoneLabel = REST_ZONES.find((z) => z.value === zone)?.label[lang] ?? "-";
  const dayState = date ? tableStatus(date, today) : "open";
  const missing = !name.trim() || !phone.trim() || !date || !time || !party || !zone;

  const confirm = () => {
    const booking: DemoBooking = {
      ref: `FLK-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      party,
      zoneLabel: activeZoneLabel,
      note: note.trim(),
    };
    setSaved(booking);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // ignore
    }
  };

  const clearSaved = () => {
    setSaved(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  };

  return (
    <div {...stylex.props(s.grid)}>
      <div {...stylex.props(s.calPanel)}>
        <div {...stylex.props(s.legend)}>
          <span><Circle size={10} fill="currentColor" aria-hidden /> {REST_COPY.calLegendOpen[lang]}</span>
          <span {...stylex.props(s.legendGold)}><Circle size={10} fill="currentColor" aria-hidden /> {REST_COPY.calLegendFew[lang]}</span>
          <span {...stylex.props(s.legendRed)}><Circle size={10} fill="currentColor" aria-hidden /> {REST_COPY.calLegendFull[lang]}</span>
          <span {...stylex.props(s.muted)}><Circle size={10} fill="currentColor" aria-hidden /> {REST_COPY.calLegendClosed[lang]}</span>
        </div>
        <Calendar
          lang={lang}
          value={date}
          min={today || undefined}
          isDisabled={(iso) => tableStatus(iso, today) === "closed"}
          marks={marks}
          onSelect={(d) => setDate(d)}
        />
      </div>

      <div {...stylex.props(s.formPanel)}>
        <div {...stylex.props(s.summaryBar)}>
          <span {...stylex.props(s.muted)}>{REST_COPY.selectDateLabel[lang]}</span>
          <strong>{date ? formatDateTime(date, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
        </div>

        {dayState === "closed" ? (
          <p {...stylex.props(s.warnBox)}>{REST_COPY.closedMsg[lang]}</p>
        ) : dayState === "full" ? (
          <p {...stylex.props(s.warnBox)}>{REST_COPY.fullMsg[lang]}</p>
        ) : (
          <>
            <div {...stylex.props(s.slotGroup)}>
              <span {...stylex.props(s.groupLabel)}>{REST_COPY.lunchLabel[lang]}</span>
              <div {...stylex.props(s.slotRow)}>
                {REST_SLOTS.lunch.map((t) => (
                  <button key={t} type="button" onClick={() => setTime(t)} {...stylex.props(s.slotBtn, time === t && s.slotOn)}>{t}</button>
                ))}
              </div>
            </div>

            <div {...stylex.props(s.slotGroup)}>
              <span {...stylex.props(s.groupLabel)}>{REST_COPY.dinnerLabel[lang]}</span>
              <div {...stylex.props(s.slotRow)}>
                {REST_SLOTS.dinner.map((t) => (
                  <button key={t} type="button" onClick={() => setTime(t)} {...stylex.props(s.slotBtn, time === t && s.slotOn)}>{t}</button>
                ))}
              </div>
            </div>
          </>
        )}

        <div {...stylex.props(s.pair)}>
          <Autocomplete
            lang={lang}
            label={REST_COPY.partySizeLabel[lang]}
            options={partyOptions}
            value={party}
            onChange={setParty}
            required
          />
          <Autocomplete
            lang={lang}
            label={REST_COPY.zoneLabel[lang]}
            options={zoneOptions}
            value={zone}
            onChange={setZone}
            required
          />
        </div>

        <Button disabled={dayState === "closed" || dayState === "full"} onClick={() => openDialog(RESERVE_DIALOG)}>
          {REST_COPY.openReserveDialog[lang]}
        </Button>
      </div>

      {saved && (
        <div {...stylex.props(s.savedCard)}>
          <div {...stylex.props(s.savedHead)}>
            <div>
              <span {...stylex.props(s.muted)}>{REST_COPY.latestBookingTitle[lang]}</span>
              <h3 {...stylex.props(s.savedRef)}>{REST_COPY.bookingRef[lang]}: {saved.ref}</h3>
            </div>
            <button type="button" onClick={clearSaved} {...stylex.props(s.clearBtn)}>
              {REST_COPY.clearBooking[lang]}
            </button>
          </div>
          <p>
            <strong>{saved.name}</strong> ({saved.phone}) · {formatDateTime(`${saved.date}T${saved.time}`, DEFAULT_FORMAT.datetime[lang])} · {saved.party} {REST_COPY.guestUnit[lang]} · {saved.zoneLabel}
          </p>
          {saved.note && <p {...stylex.props(s.muted)}>{saved.note}</p>}
        </div>
      )}

      <FormDialog
        dialogKey={RESERVE_DIALOG}
        lang={lang}
        title={REST_COPY.reserveDialogTitle[lang]}
        missing={missing}
        onConfirm={confirm}
        summary={[
          [REST_COPY.fieldGuestName[lang], name],
          [REST_COPY.fieldPhone[lang], phone],
          [REST_COPY.fieldDate[lang], date ? formatDateTime(date, DEFAULT_FORMAT.date[lang]) : "-"],
          [REST_COPY.fieldTime[lang], time],
          [REST_COPY.partySizeLabel[lang], `${party} ${REST_COPY.guestUnit[lang]}`],
          [REST_COPY.zoneLabel[lang], activeZoneLabel],
          [REST_COPY.fieldNote[lang], note],
        ]}
      >
        <TextField label={REST_COPY.fieldGuestName[lang]} value={name} onChange={setName} required />
        <TextField label={REST_COPY.fieldPhone[lang]} value={phone} onChange={setPhone} inputMode="tel" placeholder="02-000-0000" required />
        <DateTimeField
          lang={lang}
          label={REST_COPY.fieldDate[lang]}
          type="date"
          value={date}
          onChange={setDate}
          min={today || undefined}
          isDisabled={(iso) => tableStatus(iso, today) === "closed" || tableStatus(iso, today) === "full"}
          required
        />
        <DateTimeField
          lang={lang}
          label={REST_COPY.fieldTime[lang]}
          type="time"
          value={time}
          onChange={setTime}
          hours={[11, 21]}
          step={30}
          required
        />
        <Autocomplete lang={lang} label={REST_COPY.partySizeLabel[lang]} options={partyOptions} value={party} onChange={setParty} required />
        <Autocomplete lang={lang} label={REST_COPY.zoneLabel[lang]} options={zoneOptions} value={zone} onChange={setZone} required />
        <TextField label={REST_COPY.fieldNote[lang]} value={note} onChange={setNote} multiline placeholder={REST_COPY.fieldNotePh[lang]} />
      </FormDialog>
    </div>
  );
}

const s = stylex.create({
  homeCalBox: { display: "grid", gap: 20, gridTemplateColumns: { default: "1.1fr 0.9fr", "@media (max-width: 780px)": "1fr" }, alignItems: "stretch" },
  homeCalSide: { padding: 24, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "flex", flexDirection: "column", gap: 10, justifyContent: "center" },
  sideHeading: { fontSize: "1.25rem", color: "var(--accent)", marginBottom: 4 },
  goldLink: {
    alignSelf: "flex-start", marginTop: 10, paddingBlock: 10, paddingInline: 20,
    backgroundColor: "var(--brand)", color: "var(--brandInk)", fontWeight: 700,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)",
  },
  grid: { display: "grid", gap: 20, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 820px)": "1fr" } },
  calPanel: { padding: 20, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "grid", gap: 12 },
  legend: { display: "flex", flexWrap: "wrap", gap: 12, fontSize: 12 },
  legendGold: { color: "var(--accent)" },
  legendRed: { color: "#e06d53" },
  muted: { color: "var(--muted)", fontSize: 14 },
  formPanel: { padding: 22, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "grid", gap: 16, alignContent: "start" },
  summaryBar: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  warnBox: { padding: 14, backgroundColor: "#3a221c", borderWidth: 1, borderStyle: "solid", borderColor: "#b23a1e", color: "#f8efe2" },
  slotGroup: { display: "grid", gap: 8 },
  groupLabel: { fontSize: 13, color: "var(--muted)", fontWeight: 600 },
  slotRow: { display: "flex", flexWrap: "wrap", gap: 8 },
  slotBtn: {
    minHeight: 40, paddingInline: 14, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    backgroundColor: "transparent", color: "var(--ink)", fontWeight: 600,
  },
  slotOn: { backgroundColor: "var(--accent)", borderColor: "var(--accent)", color: "#1d1712" },
  pair: { display: "grid", gap: 12, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 520px)": "1fr" } },
  savedCard: { gridColumn: "1 / -1", padding: 20, backgroundColor: "#2d241b", borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)", display: "grid", gap: 8 },
  savedHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" },
  savedRef: { fontSize: "1.2rem", color: "var(--accent)" },
  clearBtn: { backgroundColor: "transparent", borderWidth: 0, color: "var(--muted)", textDecoration: "underline", fontSize: 13 },
});
