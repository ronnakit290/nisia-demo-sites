"use client";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import {
  CalendarDays, Check, Clock, LayoutDashboard, LayoutGrid,
  PhoneCall, RotateCcw, Sparkles, UserCheck, UserX,
} from "lucide-react";
import { type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, daysBetween, formatDateTime } from "@/lib/datetime";
import { useDemoState } from "@/lib/demo-store";
import { DashFrame } from "@/components/dash/DashFrame";
import { ActionButton, Bars, Columns, Panel, Pill, Stat, Stats, type Tone } from "@/components/dash/kit";
import { Autocomplete } from "@/components/fields";
import { Calendar } from "@/components/Calendar";
import { CLINIC_TEXT } from "../content";
import { CLINIC_DASH_TEXT, ROOMS, seedClinic, TIME_SLOTS, type ApptStatus } from "./data";

const STATUS_TONE: Record<ApptStatus, Tone> = {
  booked: "info",
  checked_in: "warn",
  done: "good",
  no_show: "bad",
};

export function ClinicDashboard({ lang }: { lang: Lang }) {
  const T = CLINIC_DASH_TEXT;
  const { state, today, update, reset } = useDemoState("clinic", seedClinic);
  const [tab, setTab] = useState("today");
  const [doctorFilter, setDoctorFilter] = useState("all");
  const [pickedDay, setPickedDay] = useState("");

  const svcName = (id: string) => CLINIC_TEXT.services.items.find((x) => x.id === id)?.name[lang] ?? id;
  const docName = (id: string) => CLINIC_TEXT.doctors.items.find((x) => x.id === id)?.name[lang] ?? id;

  const doctorOptions = useMemo(() => [
    { value: "all", label: T.actions.allDoctors[lang] },
    ...CLINIC_TEXT.doctors.items.map((d) => ({ value: d.id, label: d.name[lang] })),
  ], [lang, T.actions.allDoctors]);

  const setApptStatus = (id: string, status: ApptStatus) => update((s) => ({
    ...s,
    appointments: s.appointments.map((a) => (a.id === id ? { ...a, status } : a)),
  }));

  const redeemCourse = (id: string) => update((s) => ({
    ...s,
    courses: s.courses.map((c) => (c.id === id && c.remaining > 0 ? { ...c, remaining: c.remaining - 1 } : c)),
  }));

  const remindCourse = (id: string) => update((s) => ({
    ...s,
    courses: s.courses.map((c) => (c.id === id ? { ...c, reminded: true } : c)),
  }));

  const markFollowUp = (id: string) => update((s) => ({
    ...s,
    followUps: s.followUps.map((f) => (f.id === id ? { ...f, contacted: true } : f)),
  }));

  const appts = state?.appointments ?? [];
  const courses = state?.courses ?? [];
  const followUps = state?.followUps ?? [];

  const todayAppts = appts.filter((a) => a.date === today);
  const gridAppts = doctorFilter === "all" ? todayAppts : todayAppts.filter((a) => a.doctorId === doctorFilter);
  const checkedOrDone = todayAppts.filter((a) => a.status === "checked_in" || a.status === "done").length;
  const noShows = todayAppts.filter((a) => a.status === "no_show").length;
  const warnCourses = today ? courses.filter((c) => c.remaining <= 1 || daysBetween(today, c.expiresOn) <= 14) : [];
  const openFollowUps = followUps.filter((f) => !f.contacted);

  const roomRows = ROOMS.map((rm) => ({
    label: T.rooms[rm][lang],
    value: todayAppts.filter((a) => a.room === rm).length,
    tone: "info" as const,
  }));
  const busiestRoom = roomRows.reduce((best, r) => (r.value > best.value ? r : best), roomRows[0]);

  const statusRows = (["booked", "checked_in", "done", "no_show"] as ApptStatus[]).map((st) => ({
    label: T.status[st][lang],
    value: todayAppts.filter((a) => a.status === st).length,
    highlight: st === "done" || st === "checked_in",
  }));

  const marks = useMemo(() => {
    const m: Record<string, string> = {};
    appts.forEach((a) => { m[a.date] = T.cal.markAppt[lang]; });
    courses.forEach((c) => { m[c.expiresOn] = m[c.expiresOn] ? `${T.cal.markAppt[lang]}+${T.cal.markExp[lang]}` : T.cal.markExp[lang]; });
    return m;
  }, [appts, courses, lang, T.cal.markAppt, T.cal.markExp]);

  const activeDay = pickedDay || today;
  const dayAppts = appts.filter((a) => a.date === activeDay);
  const dayCourses = courses.filter((c) => c.expiresOn === activeDay);

  const tabs = [
    { id: "today", label: T.tabs.today[lang], icon: LayoutDashboard, badge: todayAppts.filter((a) => a.status === "booked").length + noShows },
    { id: "grid", label: T.tabs.grid[lang], icon: LayoutGrid, badge: todayAppts.length },
    { id: "courses", label: T.tabs.courses[lang], icon: Sparkles, badge: warnCourses.filter((c) => !c.reminded).length + openFollowUps.length },
    { id: "insights", label: T.tabs.insights[lang], icon: CalendarDays },
  ];

  return (
    <DashFrame lang={lang} site="clinic" title={T.title[lang]} tabs={tabs} tab={tab} onTab={setTab} onReset={reset} ready={!!state} menu="top">
      {tab === "today" && (
        <>
          <Stats>
            <Stat label={T.kpi.todayCount[lang]} value={todayAppts.length} note={T.kpi.followNote[lang]} tone="info" icon={Clock} />
            <Stat label={T.kpi.checkedIn[lang]} value={checkedOrDone} note={`${todayAppts.length ? Math.round((checkedOrDone / todayAppts.length) * 100) : 0}%`} tone="good" icon={UserCheck} />
            <Stat label={T.kpi.noShow[lang]} value={noShows} note={T.kpi.noShowNote[lang]} tone={noShows ? "bad" : "good"} icon={UserX} />
            <Stat label={T.kpi.courseWarn[lang]} value={warnCourses.length} note={T.kpi.courseNote[lang]} tone={warnCourses.length ? "warn" : "good"} icon={Sparkles} />
          </Stats>

          <Panel title={T.actions.queueTitle[lang]} note={T.actions.queueNote[lang]}>
            <ul {...stylex.props(s.list)}>
              {todayAppts.map((a) => (
                <li key={a.id} {...stylex.props(s.row)}>
                  <div {...stylex.props(s.rowInfo)}>
                    <div {...stylex.props(s.topLine)}>
                      <strong {...stylex.props(s.timeTag)}>{a.time}</strong>
                      <span {...stylex.props(s.code)}>{a.code} · {a.nickname[lang]}</span>
                      <Pill tone={STATUS_TONE[a.status]}>{T.status[a.status][lang]}</Pill>
                    </div>
                    <span {...stylex.props(s.sub)}>{svcName(a.serviceId)} · {docName(a.doctorId)} · {T.rooms[a.room][lang]}</span>
                  </div>
                  <div {...stylex.props(s.actRow)}>
                    {a.status === "booked" && (
                      <>
                        <ActionButton primary onClick={() => setApptStatus(a.id, "checked_in")}><UserCheck size={14} aria-hidden />{T.actions.checkIn[lang]}</ActionButton>
                        <ActionButton onClick={() => setApptStatus(a.id, "no_show")}><UserX size={14} aria-hidden />{T.actions.noShow[lang]}</ActionButton>
                      </>
                    )}
                    {a.status === "checked_in" && (
                      <ActionButton primary onClick={() => setApptStatus(a.id, "done")}><Check size={14} aria-hidden />{T.actions.complete[lang]}</ActionButton>
                    )}
                    {(a.status === "done" || a.status === "no_show") && (
                      <ActionButton onClick={() => setApptStatus(a.id, "booked")}><RotateCcw size={14} aria-hidden />{T.actions.reopen[lang]}</ActionButton>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </>
      )}

      {tab === "grid" && (
        <Panel
          title={T.tabs.grid[lang]}
          note={T.actions.queueNote[lang]}
          action={<div {...stylex.props(s.picker)}><Autocomplete lang={lang} label={T.actions.filterDoctor[lang]} options={doctorOptions} value={doctorFilter} onChange={setDoctorFilter} /></div>}
        >
          <div {...stylex.props(s.gridScroll)}>
            <div {...stylex.props(s.matrix)}>
              <div {...stylex.props(s.matrixHead)}>{T.actions.timeHeader[lang]}</div>
              {ROOMS.map((rm) => (
                <div key={rm} {...stylex.props(s.matrixHead)}>{T.rooms[rm][lang]}</div>
              ))}
              {TIME_SLOTS.map((slot) => (
                <div key={slot} {...stylex.props(s.matrixRowWrap)}>
                  <div {...stylex.props(s.timeCell)}>{slot}</div>
                  {ROOMS.map((rm) => {
                    const hit = gridAppts.find((a) => a.time === slot && a.room === rm);
                    if (!hit) {
                      return <div key={`${slot}-${rm}`} {...stylex.props(s.emptyCell)}>{T.actions.emptySlot[lang]}</div>;
                    }
                    return (
                      <article key={hit.id} {...stylex.props(s.slotCard)}>
                        <div {...stylex.props(s.topLine)}>
                          <strong {...stylex.props(s.code)}>{hit.code} · {hit.nickname[lang]}</strong>
                          <Pill tone={STATUS_TONE[hit.status]}>{T.status[hit.status][lang]}</Pill>
                        </div>
                        <span {...stylex.props(s.sub)}>{svcName(hit.serviceId)}</span>
                        <span {...stylex.props(s.sub)}>{docName(hit.doctorId)}</span>
                        <div {...stylex.props(s.cellBtns)}>
                          {hit.status === "booked" && (
                            <>
                              <ActionButton primary onClick={() => setApptStatus(hit.id, "checked_in")}>{T.actions.checkIn[lang]}</ActionButton>
                              <ActionButton onClick={() => setApptStatus(hit.id, "no_show")}>{T.actions.noShow[lang]}</ActionButton>
                            </>
                          )}
                          {hit.status === "checked_in" && (
                            <ActionButton primary onClick={() => setApptStatus(hit.id, "done")}>{T.actions.complete[lang]}</ActionButton>
                          )}
                          {(hit.status === "done" || hit.status === "no_show") && (
                            <ActionButton onClick={() => setApptStatus(hit.id, "booked")}>{T.actions.reopen[lang]}</ActionButton>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Panel>
      )}

      {tab === "courses" && (
        <div {...stylex.props(s.twoCol)}>
          <Panel title={T.actions.coursesTitle[lang]} note={T.kpi.courseNote[lang]}>
            <ul {...stylex.props(s.list)}>
              {courses.map((c) => {
                const daysLeft = today ? daysBetween(today, c.expiresOn) : 99;
                const warn = c.remaining <= 1 || daysLeft <= 14;
                return (
                  <li key={c.id} {...stylex.props(s.row)}>
                    <div {...stylex.props(s.rowInfo)}>
                      <div {...stylex.props(s.topLine)}>
                        <strong {...stylex.props(s.code)}>{c.code} · {c.nickname[lang]}</strong>
                        <Pill tone={warn ? "warn" : "good"}>{T.actions.leftLabel[lang]} {c.remaining}/{c.total}</Pill>
                      </div>
                      <span {...stylex.props(s.sub)}>{svcName(c.serviceId)} · {T.actions.expLabel[lang]} {formatDateTime(c.expiresOn, DEFAULT_FORMAT.date[lang])}</span>
                    </div>
                    <div {...stylex.props(s.actRow)}>
                      <ActionButton disabled={c.remaining === 0} onClick={() => redeemCourse(c.id)}>{T.actions.useSession[lang]}</ActionButton>
                      <ActionButton primary={!c.reminded} disabled={c.reminded} onClick={() => remindCourse(c.id)}>
                        {c.reminded ? T.actions.reminded[lang] : T.actions.remind[lang]}
                      </ActionButton>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title={T.actions.followTitle[lang]} note={T.kpi.followNote[lang]}>
            <ul {...stylex.props(s.list)}>
              {followUps.map((f) => (
                <li key={f.id} {...stylex.props(s.row)}>
                  <div {...stylex.props(s.rowInfo)}>
                    <div {...stylex.props(s.topLine)}>
                      <strong {...stylex.props(s.code)}>{f.code} · {f.nickname[lang]}</strong>
                      <Pill tone={f.contacted ? "good" : "info"}>{f.contacted ? T.actions.contacted[lang] : formatDateTime(f.dueDate, DEFAULT_FORMAT.date[lang])}</Pill>
                    </div>
                    <span {...stylex.props(s.sub)}>{f.reason[lang]}</span>
                  </div>
                  <ActionButton primary={!f.contacted} disabled={f.contacted} onClick={() => markFollowUp(f.id)}>
                    <PhoneCall size={14} aria-hidden />{f.contacted ? T.actions.contacted[lang] : T.actions.markContact[lang]}
                  </ActionButton>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}

      {tab === "insights" && (
        <>
          <div {...stylex.props(s.twoCol)}>
            <Panel title={T.charts.roomQ[lang]} note={T.charts.roomAns(busiestRoom.label, busiestRoom.value)[lang]}>
              <Bars label={T.charts.roomQ[lang]} rows={roomRows} />
            </Panel>
            <Panel title={T.charts.statusQ[lang]} note={T.charts.statusAns(checkedOrDone, todayAppts.length)[lang]}>
              <Columns label={T.charts.statusQ[lang]} rows={statusRows} />
            </Panel>
          </div>

          <Panel title={T.cal.title[lang]} note={T.cal.note[lang]}>
            <div {...stylex.props(s.twoCol)}>
              <Calendar lang={lang} value={activeDay} onSelect={setPickedDay} marks={marks} />
              <div {...stylex.props(s.dayBox)}>
                <strong>{activeDay ? formatDateTime(activeDay, DEFAULT_FORMAT.date[lang]) : "-"}</strong>
                {dayAppts.length === 0 && dayCourses.length === 0 ? <p {...stylex.props(s.sub)}>{T.cal.emptyDay[lang]}</p> : (
                  <ul {...stylex.props(s.list)}>
                    {dayAppts.map((a) => (
                      <li key={a.id} {...stylex.props(s.row)}>
                        <div {...stylex.props(s.rowInfo)}>
                          <div {...stylex.props(s.topLine)}><span {...stylex.props(s.timeTag)}>{a.time}</span><Pill tone={STATUS_TONE[a.status]}>{T.cal.visitTag[lang]}</Pill></div>
                          <span {...stylex.props(s.sub)}>{a.code} · {a.nickname[lang]} — {svcName(a.serviceId)}</span>
                        </div>
                      </li>
                    ))}
                    {dayCourses.map((c) => (
                      <li key={c.id} {...stylex.props(s.row)}>
                        <div {...stylex.props(s.rowInfo)}>
                          <div {...stylex.props(s.topLine)}><strong {...stylex.props(s.code)}>{c.code} · {c.nickname[lang]}</strong><Pill tone="warn">{T.cal.expTag[lang]}</Pill></div>
                          <span {...stylex.props(s.sub)}>{svcName(c.serviceId)} ({c.remaining}/{c.total})</span>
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
  row: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, padding: 14, borderRadius: 20, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  rowInfo: { display: "grid", gap: 4, minWidth: 0, flex: "1 1 200px" },
  topLine: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 },
  timeTag: { fontSize: 13, fontWeight: 700, paddingInline: 8, paddingBlock: 2, borderRadius: 999, backgroundColor: "#f7e7e2", color: "var(--brand)" },
  code: { fontSize: 13, fontWeight: 700 },
  sub: { fontSize: 13, color: "var(--muted)" },
  actRow: { display: "flex", flexWrap: "wrap", gap: 6 },
  gridScroll: { overflowX: "auto", paddingBottom: 6 },
  matrix: { display: "grid", gridTemplateColumns: "78px repeat(3, minmax(220px, 1fr))", gap: 8, minWidth: 760 },
  matrixRowWrap: { display: "contents" },
  matrixHead: { paddingBlock: 10, paddingInline: 12, borderRadius: 16, backgroundColor: "#faf1ee", color: "var(--brand)", fontWeight: 700, fontSize: 13, textAlign: "center" },
  timeCell: { display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13, color: "var(--brand)", borderRadius: 16, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  emptyCell: { display: "grid", placeItems: "center", minHeight: 74, borderRadius: 18, borderWidth: 1, borderStyle: "dashed", borderColor: "var(--line)", color: "var(--muted)", fontSize: 12 },
  slotCard: { display: "grid", gap: 6, padding: 12, borderRadius: 20, backgroundColor: "#fdf7f5", borderWidth: 1, borderStyle: "solid", borderColor: "#e9b7a6" },
  cellBtns: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 },
  dayBox: { display: "grid", gap: 10, padding: 16, borderRadius: 20, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
});
