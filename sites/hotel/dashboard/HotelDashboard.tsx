"use client";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import { ArrowRight, Banknote, BedDouble, CalendarDays, Check, Clock, LayoutDashboard, LogIn, LogOut, Sparkles, User } from "lucide-react";
import { money, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, formatDateTime, parseISODate } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { DashFrame, type DashTab } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats, type Tone } from "@/components/dash/kit";
import { Calendar } from "@/components/Calendar";
import { ask } from "@/components/Confirm";
import { Dialog, openDialog } from "@/components/Dialog";
import { Autocomplete } from "@/components/fields";
import { ROOMS } from "../content";
import {
  BK_LABEL,
  HDT,
  HK_LABEL,
  HK_NEXT,
  PHYSICAL_ROOMS,
  bookingNights,
  buildDateWindow,
  getRoomType,
  isRoomOccupiedOnDate,
  seedHotelDash,
  type BookingStatus,
  type HousekeepingStatus,
} from "./content";

const HK_TONE: Record<HousekeepingStatus, Tone> = { dirty: "bad", cleaning: "warn", ready: "good" };
const BK_TONE: Record<BookingStatus, Tone> = { reserved: "info", in_house: "good", checked_out: "plain" };

export function HotelDashboard({ lang }: { lang: Lang }) {
  const { state, today, update, reset } = useDemoState("hotel", seedHotelDash);
  const [tab, setTab] = useState("today");
  const [typeFilter, setTypeFilter] = useState("all");
  const [hkFilter, setHkFilter] = useState("all");
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [calDate, setCalDate] = useState("");

  const activeCalDate = calDate || today;
  const dateFmt = DEFAULT_FORMAT.date[lang];

  const derived = useMemo(() => {
    if (!state || !today) return null;
    const inHouseRooms = new Set(state.bookings.filter((b) => b.status === "in_house").map((b) => b.roomCode));
    const occRate = Math.round((inHouseRooms.size / PHYSICAL_ROOMS.length) * 100);
    const arrivals = state.bookings.filter((b) => b.checkIn === today);
    const departures = state.bookings.filter((b) => b.checkOut === today);
    const pendingDeposits = state.bookings.filter((b) => b.depositStatus === "pending");
    const pendingDepositTotal = pendingDeposits.reduce((s, b) => s + b.depositAmount, 0);
    const roomsToClean = PHYSICAL_ROOMS.filter((r) => state.housekeeping[r.code] !== "ready").length;
    const todoCount =
      arrivals.filter((b) => b.status === "reserved").length +
      departures.filter((b) => b.status === "in_house").length +
      pendingDeposits.length;

    const days = buildDateWindow(today, 7);
    const occSeries = days.map((iso) => {
      const count = new Set(state.bookings.filter((b) => isRoomOccupiedOnDate(b, iso)).map((b) => b.roomCode)).size;
      const d = parseISODate(iso);
      return { iso, label: `${d.getDate()}/${d.getMonth() + 1}`, value: count, highlight: iso === today };
    });
    const peakDay = occSeries.reduce((best, cur) => (cur.value > best.value ? cur : best), occSeries[0]);

    const revRows = ROOMS.map((rt) => {
      const codes = new Set(PHYSICAL_ROOMS.filter((r) => r.roomTypeId === rt.id).map((r) => r.code));
      const total = state.bookings
        .filter((b) => codes.has(b.roomCode))
        .reduce((sum, b) => sum + b.nightlyRate * bookingNights(b), 0);
      return { label: rt.name[lang], value: total, tone: "info" as Tone };
    }).sort((a, b) => b.value - a.value);

    const marks: Record<string, string> = {};
    buildDateWindow(today, 45).forEach((iso) => {
      const c = new Set(state.bookings.filter((b) => isRoomOccupiedOnDate(b, iso)).map((b) => b.roomCode)).size;
      if (c > 0) marks[iso] = `${c}/${PHYSICAL_ROOMS.length}`;
    });

    return {
      inHouseCount: inHouseRooms.size,
      occRate,
      arrivals,
      departures,
      pendingDeposits,
      pendingDepositTotal,
      roomsToClean,
      todoCount,
      days,
      occSeries,
      peakDay,
      revRows,
      marks,
    };
  }, [state, today, lang]);

  const tabs: DashTab[] = [
    { id: "today", label: HDT.tabToday[lang], icon: LayoutDashboard, badge: derived?.todoCount || undefined },
    { id: "timeline", label: HDT.tabTimeline[lang], icon: BedDouble },
    { id: "housekeeping", label: HDT.tabHousekeeping[lang], icon: Sparkles, badge: derived?.roomsToClean || undefined },
    { id: "calendar", label: HDT.tabCalendar[lang], icon: CalendarDays },
  ];

  const checkIn = (id: string) =>
    update((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status: "in_house" } : b)),
    }));

  const checkOut = (id: string, roomCode: string) =>
    update((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status: "checked_out" } : b)),
      housekeeping: { ...prev.housekeeping, [roomCode]: "dirty" },
    }));

  const markDepositPaid = (id: string) =>
    update((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, depositStatus: "paid" } : b)),
    }));

  const setHousekeeping = (roomCode: string, status: HousekeepingStatus) =>
    update((prev) => ({
      ...prev,
      housekeeping: { ...prev.housekeeping, [roomCode]: status },
    }));

  const roomTypeOptions = [
    { value: "all", label: HDT.allLabel[lang] },
    ...ROOMS.map((r) => ({ value: r.id, label: r.name[lang] })),
  ];
  const hkOptions = [
    { value: "all", label: HDT.allLabel[lang] },
    ...(["dirty", "cleaning", "ready"] as HousekeepingStatus[]).map((k) => ({ value: k, label: HK_LABEL[k][lang] })),
  ];

  const filteredRooms = state
    ? PHYSICAL_ROOMS.filter((r) => {
        if (typeFilter !== "all" && r.roomTypeId !== typeFilter) return false;
        if (hkFilter !== "all" && state.housekeeping[r.code] !== hkFilter) return false;
        return true;
      })
    : [];

  const selectedBooking = state?.bookings.find((b) => b.id === selectedBookingId) ?? null;
  const calBookings = state
    ? state.bookings.filter((b) => isRoomOccupiedOnDate(b, activeCalDate) || b.checkOut === activeCalDate || b.checkIn === activeCalDate)
    : [];

  return (
    <DashFrame lang={lang} site="hotel" title={HDT.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state && !!derived} menu="side">
      {state && derived && tab === "today" && (
        <>
          <Stats>
            <Stat label={HDT.kpiOcc[lang]} value={`${derived.occRate}%`} note={`${derived.inHouseCount}/${PHYSICAL_ROOMS.length} ${HDT.roomsUnit[lang]}`} tone={derived.occRate >= 60 ? "good" : "info"} icon={BedDouble} />
            <Stat label={HDT.kpiIn[lang]} value={derived.arrivals.length} note={`${derived.arrivals.filter((b) => b.status === "reserved").length} ${HDT.itemsUnit[lang]}`} tone="info" icon={LogIn} />
            <Stat label={HDT.kpiOut[lang]} value={derived.departures.length} note={`${derived.departures.filter((b) => b.status === "in_house").length} ${HDT.itemsUnit[lang]}`} tone="warn" icon={LogOut} />
            <Stat label={HDT.kpiDeposit[lang]} value={money(derived.pendingDepositTotal, lang)} note={`${derived.pendingDeposits.length} ${HDT.itemsUnit[lang]}`} tone={derived.pendingDeposits.length ? "bad" : "good"} icon={Banknote} />
            <Stat label={HDT.kpiDirty[lang]} value={derived.roomsToClean} note={`/ ${PHYSICAL_ROOMS.length} ${HDT.roomsUnit[lang]}`} tone={derived.roomsToClean ? "warn" : "good"} icon={Sparkles} />
          </Stats>

          <div {...stylex.props(s.twoCol)}>
            <Panel title={HDT.arrivalsTitle[lang]} note={HDT.arrivalsNote[lang]}>
              {derived.arrivals.length === 0 && derived.departures.length === 0 ? (
                <p {...stylex.props(s.muted)}>{HDT.emptyToday[lang]}</p>
              ) : (
                <div {...stylex.props(s.list)}>
                  {derived.arrivals.map((b) => (
                    <div key={`in-${b.id}`} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowInfo)}>
                        <div {...stylex.props(s.rowTop)}>
                          <Pill tone="info"><LogIn size={12} aria-hidden />{HDT.inBadge[lang]}</Pill>
                          <strong>{b.roomCode} · {getRoomType(PHYSICAL_ROOMS.find((r) => r.code === b.roomCode)!.roomTypeId).name[lang]}</strong>
                        </div>
                        <span {...stylex.props(s.muted)}><User size={13} aria-hidden /> {b.guestName[lang]} · {b.guests} {HDT.guestsUnit[lang]} · {bookingNights(b)} {HDT.nightsUnit[lang]}</span>
                      </div>
                      {b.status === "reserved" ? (
                        <ActionButton primary onClick={() => checkIn(b.id)}><LogIn size={15} aria-hidden />{HDT.checkInBtn[lang]}</ActionButton>
                      ) : (
                        <Pill tone="good"><Check size={12} aria-hidden />{BK_LABEL[b.status][lang]}</Pill>
                      )}
                    </div>
                  ))}
                  {derived.departures.map((b) => (
                    <div key={`out-${b.id}`} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowInfo)}>
                        <div {...stylex.props(s.rowTop)}>
                          <Pill tone="warn"><LogOut size={12} aria-hidden />{HDT.outBadge[lang]}</Pill>
                          <strong>{b.roomCode} · {getRoomType(PHYSICAL_ROOMS.find((r) => r.code === b.roomCode)!.roomTypeId).name[lang]}</strong>
                        </div>
                        <span {...stylex.props(s.muted)}><User size={13} aria-hidden /> {b.guestName[lang]} · {b.phone}</span>
                      </div>
                      {b.status === "in_house" ? (
                        <ActionButton onClick={() => checkOut(b.id, b.roomCode)}><LogOut size={15} aria-hidden />{HDT.checkOutBtn[lang]}</ActionButton>
                      ) : (
                        <Pill tone="plain"><Check size={12} aria-hidden />{HDT.doneBadge[lang]}</Pill>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Panel>

            <Panel title={HDT.depositTitle[lang]} note={HDT.depositNote[lang]}>
              {derived.pendingDeposits.length === 0 ? (
                <p {...stylex.props(s.muted)}>{HDT.noDeposits[lang]}</p>
              ) : (
                <div {...stylex.props(s.list)}>
                  {derived.pendingDeposits.map((b) => (
                    <div key={b.id} {...stylex.props(s.row)}>
                      <div {...stylex.props(s.rowInfo)}>
                        <strong>{b.roomCode} · {b.guestName[lang]}</strong>
                        <span {...stylex.props(s.muted)}><Clock size={12} aria-hidden /> {formatDateTime(b.checkIn, dateFmt)} · {money(b.depositAmount, lang)}</span>
                      </div>
                      <ActionButton primary onClick={() => markDepositPaid(b.id)}><Check size={15} aria-hidden />{HDT.markPaid[lang]}</ActionButton>
                    </div>
                  ))}
                </div>
              )}
            </Panel>
          </div>

          <Panel
            title={HDT.chartOccTitle[lang]}
            note={HDT.peakAnswer(derived.peakDay.label, derived.peakDay.value)[lang]}
          >
            <Columns label={HDT.chartOccTitle[lang]} rows={derived.occSeries} />
          </Panel>
        </>
      )}

      {state && derived && tab === "timeline" && (
        <Panel title={HDT.timelineTitle[lang]} note={HDT.timelineNote[lang]}>
          <div {...stylex.props(s.filterBar)}>
            <Autocomplete lang={lang} label={HDT.filterRoomType[lang]} options={roomTypeOptions} value={typeFilter} onChange={setTypeFilter} />
            <Autocomplete lang={lang} label={HDT.filterHk[lang]} options={hkOptions} value={hkFilter} onChange={setHkFilter} />
          </div>

          <div {...stylex.props(s.scroller)}>
            <div {...stylex.props(s.tape)}>
              <div {...stylex.props(s.tapeHeader, s.stickyCol)}>{HDT.roomCol[lang]}</div>
              {derived.days.map((iso) => {
                const d = parseISODate(iso);
                return (
                  <div key={iso} {...stylex.props(s.tapeHeader, iso === today && s.tapeToday)}>
                    <strong>{d.getDate()}/{d.getMonth() + 1}</strong>
                    {iso === today && <small>{HDT.todayTag[lang]}</small>}
                  </div>
                );
              })}

              {filteredRooms.map((room) => {
                const rt = getRoomType(room.roomTypeId);
                const hk = state.housekeeping[room.code];
                return (
                  <div key={room.code} {...stylex.props(s.tapeRow)}>
                    <div {...stylex.props(s.roomCell, s.stickyCol)}>
                      <div>
                        <strong>{room.code}</strong>
                        <div {...stylex.props(s.roomSub)}>{rt.name[lang]}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => ask({ title: `${room.code}: ${HK_LABEL[HK_NEXT[hk]][lang]}`, body: <strong>{rt.name[lang]} · {HK_LABEL[hk][lang]} → {HK_LABEL[HK_NEXT[hk]][lang]}</strong>, run: () => setHousekeeping(room.code, HK_NEXT[hk]) })}
                        {...stylex.props(s.hkBtn)}
                      >
                        <Pill tone={HK_TONE[hk]}>{HK_LABEL[hk][lang]}</Pill>
                      </button>
                    </div>
                    {derived.days.map((iso) => {
                      const hit = state.bookings.find((b) => b.roomCode === room.code && isRoomOccupiedOnDate(b, iso));
                      if (!hit) return <div key={iso} {...stylex.props(s.tapeCell)} />;
                      const isStart = hit.checkIn === iso || iso === derived.days[0];
                      return (
                        <button
                          key={iso}
                          type="button"
                          onClick={() => { setSelectedBookingId(hit.id); openDialog("stay"); }}
                          aria-label={`${room.code} ${hit.guestName[lang]}`}
                          {...stylex.props(
                            s.tapeBook,
                            hit.status === "in_house" ? s.bookInHouse : s.bookReserved,
                            selectedBookingId === hit.id && s.bookSelected,
                          )}
                        >
                          {isStart && <span {...stylex.props(s.bookText)}>{hit.guestName[lang]}</span>}
                          {isStart && hit.depositStatus === "pending" && <Banknote size={13} aria-hidden />}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <Dialog dialogKey="stay" lang={lang} title={selectedBooking ? `${selectedBooking.roomCode} · ${selectedBooking.guestName[lang]}` : ""}>
            {selectedBooking && (
              <>
                <div {...stylex.props(s.rowTop)}>
                  <Pill tone={BK_TONE[selectedBooking.status]}>{BK_LABEL[selectedBooking.status][lang]}</Pill>
                  <Pill tone={selectedBooking.depositStatus === "paid" ? "good" : "bad"}>
                    {selectedBooking.depositStatus === "paid" ? HDT.depositPaid[lang] : `${HDT.depositPending[lang]} ${money(selectedBooking.depositAmount, lang)}`}
                  </Pill>
                </div>
                <span {...stylex.props(s.muted)}>
                  {formatDateTime(selectedBooking.checkIn, dateFmt)} <ArrowRight size={13} aria-hidden /> {formatDateTime(selectedBooking.checkOut, dateFmt)} ({bookingNights(selectedBooking)} {HDT.nightsUnit[lang]}) · {selectedBooking.phone}
                </span>
                <div {...stylex.props(s.btnGroup)}>
                  {selectedBooking.status === "reserved" && (
                    <ActionButton primary onClick={() => checkIn(selectedBooking.id)}><LogIn size={15} aria-hidden />{HDT.checkInBtn[lang]}</ActionButton>
                  )}
                  {selectedBooking.status === "in_house" && (
                    <ActionButton onClick={() => checkOut(selectedBooking.id, selectedBooking.roomCode)}><LogOut size={15} aria-hidden />{HDT.checkOutBtn[lang]}</ActionButton>
                  )}
                  {selectedBooking.depositStatus === "pending" && (
                    <ActionButton primary onClick={() => markDepositPaid(selectedBooking.id)}><Banknote size={15} aria-hidden />{HDT.markPaid[lang]}</ActionButton>
                  )}
                </div>
              </>
            )}
          </Dialog>
        </Panel>
      )}

      {state && derived && tab === "housekeeping" && (
        <>
          <Panel title={HDT.hkTitle[lang]} note={HDT.hkNote[lang]}>
            <div {...stylex.props(s.threeCol)}>
              {(["dirty", "cleaning", "ready"] as HousekeepingStatus[]).map((status) => {
                const rooms = PHYSICAL_ROOMS.filter((r) => state.housekeeping[r.code] === status);
                return (
                  <div key={status} {...stylex.props(s.colBox)}>
                    <div {...stylex.props(s.colHead)}>
                      <Pill tone={HK_TONE[status]}>{HK_LABEL[status][lang]}</Pill>
                      <strong>{rooms.length}</strong>
                    </div>
                    {rooms.length === 0 ? (
                      <p {...stylex.props(s.muted)}>{HDT.noneInCol[lang]}</p>
                    ) : (
                      <div {...stylex.props(s.list)}>
                        {rooms.map((r) => {
                          const hasArrival = state.bookings.some((b) => b.roomCode === r.code && b.checkIn === today && b.status === "reserved");
                          return (
                            <div key={r.code} {...stylex.props(s.hkCard)}>
                              <div>
                                <strong>{r.code} · {getRoomType(r.roomTypeId).name[lang]}</strong>
                                {hasArrival && <div {...stylex.props(s.urgentTag)}><Clock size={12} aria-hidden /> {HDT.arrivalSoon[lang]}</div>}
                              </div>
                              <ActionButton primary={status !== "ready"} onClick={() => setHousekeeping(r.code, HK_NEXT[status])}>
                                {status === "dirty" ? HDT.startClean[lang] : status === "cleaning" ? HDT.markReady[lang] : HDT.flagDirty[lang]}
                              </ActionButton>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Panel>

          <Panel
            title={HDT.chartRevTitle[lang]}
            note={HDT.revAnswer(derived.revRows[0].label, money(derived.revRows[0].value, lang))[lang]}
          >
            <Bars label={HDT.chartRevTitle[lang]} rows={derived.revRows} format={(n) => money(n, lang)} />
          </Panel>
        </>
      )}

      {state && derived && tab === "calendar" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={HDT.calTitle[lang]} note={HDT.calNote[lang]}>
            <Calendar lang={lang} value={activeCalDate} marks={derived.marks} onSelect={setCalDate} />
          </Panel>
          <Panel title={`${HDT.calSelected[lang]} ${formatDateTime(activeCalDate, dateFmt)}`}>
            {calBookings.length === 0 ? (
              <p {...stylex.props(s.muted)}>{HDT.calEmpty[lang]}</p>
            ) : (
              <div {...stylex.props(s.list)}>
                {calBookings.map((b) => (
                  <div key={b.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowInfo)}>
                      <div {...stylex.props(s.rowTop)}>
                        <Pill tone={b.checkIn === activeCalDate ? "info" : b.checkOut === activeCalDate ? "warn" : "good"}>
                          {b.checkIn === activeCalDate ? HDT.inBadge[lang] : b.checkOut === activeCalDate ? HDT.outBadge[lang] : HDT.calStayTag[lang]}
                        </Pill>
                        <strong>{b.roomCode} · {b.guestName[lang]}</strong>
                      </div>
                      <span {...stylex.props(s.muted)}>{formatDateTime(b.checkIn, dateFmt)} <ArrowRight size={13} aria-hidden /> {formatDateTime(b.checkOut, dateFmt)}</span>
                    </div>
                    <div {...stylex.props(s.btnGroup)}>
                      {b.depositStatus === "pending" && (
                        <ActionButton onClick={() => markDepositPaid(b.id)}><Banknote size={14} aria-hidden />{HDT.markPaid[lang]}</ActionButton>
                      )}
                      {b.status === "reserved" && b.checkIn === today && (
                        <ActionButton primary onClick={() => checkIn(b.id)}>{HDT.checkInBtn[lang]}</ActionButton>
                      )}
                      {b.status === "in_house" && b.checkOut === today && (
                        <ActionButton onClick={() => checkOut(b.id, b.roomCode)}>{HDT.checkOutBtn[lang]}</ActionButton>
                      )}
                    </div>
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

const s = stylex.create({
  twoCol: { display: "grid", gap: 16, gridTemplateColumns: { default: "1fr", "@media (min-width: 960px)": "repeat(2, minmax(0, 1fr))" }, alignItems: "start" },
  threeCol: { display: "grid", gap: 14, gridTemplateColumns: { default: "1fr", "@media (min-width: 820px)": "repeat(3, minmax(0, 1fr))" }, alignItems: "start" },
  list: { display: "grid", gap: 10 },
  row: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, padding: 12, borderRadius: 12, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  rowInfo: { display: "grid", gap: 4, minWidth: 0 },
  rowTop: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 },
  muted: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 13, color: "var(--muted)" },
  filterBar: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))" },
  scroller: { overflowX: "auto", paddingBottom: 4 },
  tape: { minWidth: 740, display: "grid", gridTemplateColumns: "190px repeat(7, minmax(76px, 1fr))", gap: 4 },
  tapeHeader: { padding: 8, textAlign: "center", fontSize: 13, borderRadius: 8, backgroundColor: "var(--bg)", display: "flex", flexDirection: "column", justifyContent: "center" },
  tapeToday: { backgroundColor: "color-mix(in srgb, var(--accent) 28%, var(--surface))", color: "var(--ink)" },
  tapeRow: { display: "contents" },
  stickyCol: { position: "sticky", left: 0, zIndex: 2, backgroundColor: "var(--surface)" },
  roomCell: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, padding: 8, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  roomSub: { fontSize: 11, color: "var(--muted)", maxWidth: 94, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  hkBtn: { borderWidth: 0, padding: 0, backgroundColor: "transparent", flexShrink: 0 },
  tapeCell: { minHeight: 46, borderRadius: 8, borderWidth: 1, borderStyle: "dashed", borderColor: "var(--line)" },
  tapeBook: { minHeight: 46, paddingInline: 6, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "transparent", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4, overflow: "hidden", textAlign: "start", fontSize: 12, fontWeight: 600, transition: "transform 150ms" },
  bookInHouse: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  bookReserved: { backgroundColor: "#dbe8fd", color: "#173e86", borderColor: "#93c5fd" },
  bookSelected: { outline: "2px solid var(--accent)" },
  bookText: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  detailBar: { scrollMarginBottom: 96, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, padding: 14, borderRadius: 12, backgroundColor: "color-mix(in srgb, var(--brand) 8%, var(--surface))", borderWidth: 1, borderStyle: "solid", borderColor: "var(--brand)", animation: "fade 200ms both" },
  btnGroup: { display: "flex", flexWrap: "wrap", gap: 8 },
  colBox: { display: "grid", gap: 10, padding: 12, borderRadius: 14, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  colHead: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  hkCard: { display: "grid", gap: 8, padding: 12, borderRadius: 12, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  urgentTag: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: "#b45309", fontWeight: 600, marginTop: 4 },
});
