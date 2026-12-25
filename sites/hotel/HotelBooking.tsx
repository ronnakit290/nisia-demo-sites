"use client";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useMemo, useState } from "react";
import { money, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, addDays, formatDateTime, toISODate } from "@/lib/datetime";
import { Calendar } from "@/components/Calendar";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { FormDialog, openDialog } from "@/components/Dialog";
import { Button } from "@/components/ui";
import {
  ADDONS,
  HT,
  ROOMS,
  calculateStayCost,
  formatNightlyShort,
  getSoldOutSet,
  isRangeBlocked,
  isWeekendNight,
  type RoomId,
} from "./content";

const STORAGE_KEY = "nisia-demo-hotel-bookings";

type SavedBooking = {
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: string;
  total: number;
  guestName: string;
};

export function HotelRoomPickerButton({ roomId, label }: { roomId: RoomId; label: string }) {
  return (
    <Button
      onClick={() => {
        window.dispatchEvent(new CustomEvent("hotel:select-room", { detail: roomId }));
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {label}
    </Button>
  );
}

export function HotelBooking({ lang }: { lang: Lang }) {
  const [today, setToday] = useState("");
  const [roomId, setRoomId] = useState<string>(ROOMS[0].id);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["breakfast"]);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [arrivalTime, setArrivalTime] = useState("15:00");
  const [requests, setRequests] = useState("");
  const [lastBooking, setLastBooking] = useState<SavedBooking | null>(null);

  useEffect(() => {
    const t = toISODate(new Date());
    setToday(t);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedBooking;
        if (parsed?.guestName) setLastBooking(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onSelectRoom = (ev: Event) => {
      const id = (ev as CustomEvent<string>).detail;
      if (ROOMS.some((r) => r.id === id)) {
        setRoomId(id);
        setCheckIn("");
        setCheckOut("");
      }
    };
    window.addEventListener("hotel:select-room", onSelectRoom);
    return () => window.removeEventListener("hotel:select-room", onSelectRoom);
  }, []);

  const room = useMemo(() => ROOMS.find((r) => r.id === roomId) ?? ROOMS[0], [roomId]);
  const soldOut = useMemo(() => getSoldOutSet(room, today), [room, today]);

  useEffect(() => {
    if (Number(guests) > room.maxGuests) setGuests(String(room.maxGuests));
  }, [room.maxGuests, guests]);

  const marks = useMemo(() => {
    if (!today) return undefined;
    const out: Record<string, string> = {};
    for (let i = 0; i < 95; i += 1) {
      const iso = addDays(today, i);
      if (soldOut.has(iso)) {
        out[iso] = HT.fullTag[lang];
      } else {
        const nightly = room.price + (isWeekendNight(iso) ? room.weekendExtra : 0);
        out[iso] = formatNightlyShort(nightly);
      }
    }
    return out;
  }, [today, soldOut, room, lang]);

  const blocked = useMemo(() => isRangeBlocked(checkIn, checkOut, soldOut), [checkIn, checkOut, soldOut]);
  const calc = useMemo(
    () => (blocked ? { nights: 0, weekendNights: 0, baseSubtotal: 0, weekendFee: 0, addonsSubtotal: 0, total: 0 } : calculateStayCost(room, checkIn, checkOut, selectedAddons)),
    [blocked, room, checkIn, checkOut, selectedAddons],
  );

  const onCalendarSelect = (iso: string) => {
    if (soldOut.has(iso)) return;
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(iso);
      setCheckOut("");
      return;
    }
    if (iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut("");
      return;
    }
    setCheckOut(iso);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const roomOptions = useMemo(
    () => ROOMS.map((r) => ({ value: r.id, label: `${r.name[lang]} — ${money(r.price, lang)}${HT.perNight[lang]}` })),
    [lang],
  );

  const guestOptions = useMemo(
    () => Array.from({ length: room.maxGuests }, (_, i) => ({ value: String(i + 1), label: `${i + 1} ${HT.people[lang]}` })),
    [room.maxGuests, lang],
  );

  const dateFmt = DEFAULT_FORMAT.date[lang];
  const stayLabel = checkIn && checkOut ? `${formatDateTime(checkIn, dateFmt)} – ${formatDateTime(checkOut, dateFmt)} (${calc.nights} ${HT.nightUnit[lang]})` : "";
  const addonsSummary = ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label[lang]).join(", ") || HT.summaryNone[lang];
  const canOpenBooking = !!checkIn && !!checkOut && !blocked && calc.nights > 0;
  const missing = !guestName.trim() || !guestPhone.trim() || !guestEmail.trim() || !canOpenBooking;

  const handleConfirm = () => {
    const rec: SavedBooking = {
      roomName: room.name[lang],
      checkIn,
      checkOut,
      nights: calc.nights,
      guests: `${guests} ${HT.people[lang]}`,
      total: calc.total,
      guestName: guestName.trim(),
    };
    setLastBooking(rec);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div {...stylex.props(s.layout)}>
      {/* Calendar Column */}
      <div className={`reveal ${stylex.props(s.panel).className ?? ""}`}>
        <div {...stylex.props(s.pickerTop)}>
          <Autocomplete
            lang={lang}
            label={HT.roomLabel[lang]}
            options={roomOptions}
            value={roomId}
            onChange={(v) => {
              setRoomId(v);
              setCheckIn("");
              setCheckOut("");
            }}
          />
        </div>
        <div {...stylex.props(s.calWrap)}>
          <Calendar
            lang={lang}
            min={today || undefined}
            isDisabled={(iso) => soldOut.has(iso)}
            marks={marks}
            rangeStart={checkIn || undefined}
            rangeEnd={checkOut || undefined}
            onSelect={onCalendarSelect}
          />
        </div>
        <div {...stylex.props(s.legend)}>
          <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot, s.dotAvail)} />{HT.legendAvail[lang]}</span>
          <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot, s.dotRange)} />{HT.legendRange[lang]}</span>
          <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot, s.dotFull)} />{HT.legendFull[lang]}</span>
          <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot, s.dotToday)} />{HT.legendToday[lang]}</span>
        </div>
      </div>

      {/* Summary & Estimator Column */}
      <div className={`reveal ${stylex.props(s.panel, s.summaryPanel).className ?? ""}`}>
        <div {...stylex.props(s.stayGrid)}>
          <div {...stylex.props(s.stayBox)}>
            <span {...stylex.props(s.stayLabel)}>{HT.checkIn[lang]}</span>
            <strong {...stylex.props(s.stayVal)}>{checkIn ? formatDateTime(checkIn, dateFmt) : HT.pickCheckIn[lang]}</strong>
          </div>
          <div {...stylex.props(s.stayBox)}>
            <span {...stylex.props(s.stayLabel)}>{HT.checkOut[lang]}</span>
            <strong {...stylex.props(s.stayVal)}>{checkOut ? formatDateTime(checkOut, dateFmt) : HT.pickCheckOut[lang]}</strong>
          </div>
        </div>

        <Autocomplete lang={lang} label={HT.guestsLabel[lang]} options={guestOptions} value={guests} onChange={setGuests} />

        <div {...stylex.props(s.addonsBlock)}>
          <span {...stylex.props(s.blockTitle)}>{HT.addonsLabel[lang]}</span>
          <div {...stylex.props(s.addonList)}>
            {ADDONS.map((a) => {
              const on = selectedAddons.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleAddon(a.id)}
                  {...stylex.props(s.addonBtn, on && s.addonBtnOn)}
                >
                  <span {...stylex.props(s.addonText)}>
                    <strong>{a.label[lang]}</strong>
                    <small {...stylex.props(s.addonDesc)}>{a.desc[lang]}</small>
                  </span>
                  <span {...stylex.props(s.addonPrice)}>+{money(a.price, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div {...stylex.props(s.breakdown)}>
          <div {...stylex.props(s.row)}>
            <span>{HT.nightsLabel[lang]}</span>
            <strong>{calc.nights > 0 ? `${calc.nights} ${HT.nightUnit[lang]}` : "—"}</strong>
          </div>
          <div {...stylex.props(s.row)}>
            <span>{HT.baseSubtotal[lang]}</span>
            <span>{money(calc.baseSubtotal, lang)}</span>
          </div>
          {calc.weekendNights > 0 && (
            <div {...stylex.props(s.row)}>
              <span>{HT.weekendFee[lang]} ({calc.weekendNights})</span>
              <span>+{money(calc.weekendFee, lang)}</span>
            </div>
          )}
          <div {...stylex.props(s.row)}>
            <span>{HT.addonsSubtotal[lang]}</span>
            <span>{money(calc.addonsSubtotal, lang)}</span>
          </div>
          <div {...stylex.props(s.totalRow)}>
            <span>{HT.totalLabel[lang]}</span>
            <strong {...stylex.props(s.totalAmt)}>{money(calc.total, lang)}</strong>
          </div>
        </div>

        {blocked && <p role="alert" {...stylex.props(s.error)}>{HT.rangeBlocked[lang]}</p>}
        {!blocked && !canOpenBooking && <p {...stylex.props(s.hint)}>{HT.needDates[lang]}</p>}

        <Button disabled={!canOpenBooking} onClick={() => openDialog("hotel-book")}>
          {HT.proceedBook[lang]}
        </Button>

        {lastBooking && (
          <div {...stylex.props(s.savedBox)}>
            <div {...stylex.props(s.savedHead)}>
              <span {...stylex.props(s.savedTitle)}>{HT.lastBooking[lang]}</span>
              <button
                type="button"
                onClick={() => {
                  setLastBooking(null);
                  try {
                    localStorage.removeItem(STORAGE_KEY);
                  } catch {
                    // ignore
                  }
                }}
                {...stylex.props(s.clearBtn)}
              >
                {HT.clearHistory[lang]}
              </button>
            </div>
            <p {...stylex.props(s.savedMeta)}>
              {lastBooking.roomName} • {formatDateTime(lastBooking.checkIn, dateFmt)} – {formatDateTime(lastBooking.checkOut, dateFmt)} ({lastBooking.nights} {HT.nightUnit[lang]}) • {money(lastBooking.total, lang)}
            </p>
          </div>
        )}
      </div>

      {/* Booking Form Dialog */}
      <FormDialog
        dialogKey="hotel-book"
        lang={lang}
        title={HT.dialogTitle[lang]}
        missing={missing}
        onConfirm={handleConfirm}
        summary={[
          [HT.summaryRoom[lang], room.name[lang]],
          [HT.summaryStay[lang], stayLabel],
          [HT.summaryGuests[lang], `${guests} ${HT.people[lang]}`],
          [HT.summaryAddons[lang], addonsSummary],
          [HT.arrivalTime[lang], arrivalTime],
          [HT.guestName[lang], guestName],
          [HT.guestPhone[lang], guestPhone],
          [HT.guestEmail[lang], guestEmail],
          [HT.specialReq[lang], requests || HT.summaryNone[lang]],
          [HT.summaryTotal[lang], money(calc.total, lang)],
        ]}
      >
        <p {...stylex.props(s.dialogChip)}>{room.name[lang]} • {stayLabel} • {money(calc.total, lang)}</p>
        <TextField label={HT.guestName[lang]} value={guestName} onChange={setGuestName} placeholder={HT.guestPlaceholder[lang]} required />
        <TextField label={HT.guestPhone[lang]} value={guestPhone} onChange={setGuestPhone} inputMode="tel" placeholder={HT.phonePlaceholder} required />
        <TextField label={HT.guestEmail[lang]} value={guestEmail} onChange={setGuestEmail} inputMode="email" placeholder={HT.emailPlaceholder} required />
        <DateTimeField lang={lang} label={HT.arrivalTime[lang]} type="time" value={arrivalTime} onChange={setArrivalTime} hours={[13, 22]} step={30} />
        <TextField label={HT.specialReq[lang]} value={requests} onChange={setRequests} placeholder={HT.reqPlaceholder[lang]} multiline />
      </FormDialog>
    </div>
  );
}

const s = stylex.create({
  layout: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1.25fr) minmax(0, 0.95fr)", "@media (max-width: 900px)": "1fr" },
    gap: 24,
    alignItems: "start",
  },
  panel: {
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 24,
    padding: { default: 24, "@media (max-width: 520px)": 16 },
    display: "grid",
    gap: 18,
    minWidth: 0,
  },
  summaryPanel: {
    boxShadow: "0 18px 40px color-mix(in srgb, var(--brand) 8%, transparent)",
  },
  pickerTop: { maxWidth: 460 },
  calWrap: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
  },
  legend: {
    display: "flex",
    flexWrap: "wrap",
    gap: 14,
    fontSize: 13,
    color: "var(--muted)",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: "var(--line)",
  },
  legendItem: { display: "inline-flex", alignItems: "center", gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 99, display: "inline-block" },
  dotAvail: { backgroundColor: "transparent", borderWidth: 1, borderStyle: "solid", borderColor: "var(--muted)" },
  dotRange: { backgroundColor: "var(--brand)" },
  dotFull: { backgroundColor: "color-mix(in srgb, var(--muted) 35%, transparent)" },
  dotToday: { backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "var(--accent)" },
  stayGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  stayBox: {
    backgroundColor: "var(--bg)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 14,
    padding: 12,
    display: "grid",
    gap: 4,
    minWidth: 0,
  },
  stayLabel: { fontSize: 12, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" },
  stayVal: { fontSize: 14, overflowWrap: "anywhere" },
  addonsBlock: { display: "grid", gap: 8 },
  blockTitle: { fontSize: 14, fontWeight: 600 },
  addonList: { display: "grid", gap: 8 },
  addonBtn: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    textAlign: "start",
    paddingBlock: 10,
    paddingInline: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "transparent",
    transition: "background-color 180ms, border-color 180ms",
  },
  addonBtnOn: {
    backgroundColor: "color-mix(in srgb, var(--brand) 10%, var(--surface))",
    borderColor: "var(--brand)",
  },
  addonText: { display: "grid", gap: 2, minWidth: 0 },
  addonDesc: { fontSize: 12, color: "var(--muted)" },
  addonPrice: { fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", color: "var(--brand)" },
  breakdown: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
    paddingTop: 14,
    display: "grid",
    gap: 8,
    fontSize: 14,
  },
  row: { display: "flex", justifyContent: "space-between", gap: 12, color: "var(--muted)" },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: "var(--line)",
    fontSize: 16,
  },
  totalAmt: { fontSize: "1.45rem", color: "var(--brand)", fontVariantNumeric: "tabular-nums" },
  error: { fontSize: 13, color: "#b42318", backgroundColor: "#fef3f2", padding: 10, borderRadius: 12 },
  hint: { fontSize: 13, color: "var(--muted)" },
  savedBox: {
    padding: 12,
    borderRadius: 14,
    backgroundColor: "color-mix(in srgb, var(--accent) 16%, var(--surface))",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "color-mix(in srgb, var(--accent) 45%, transparent)",
    display: "grid",
    gap: 4,
  },
  savedHead: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  savedTitle: { fontSize: 12, fontWeight: 700 },
  savedMeta: { fontSize: 13 },
  clearBtn: {
    borderWidth: 0,
    backgroundColor: "transparent",
    textDecoration: "underline",
    fontSize: 12,
    color: "var(--muted)",
    padding: 0,
  },
  dialogChip: {
    fontSize: 13,
    paddingBlock: 8,
    paddingInline: 12,
    borderRadius: 12,
    backgroundColor: "var(--bg)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    fontWeight: 600,
  },
});
