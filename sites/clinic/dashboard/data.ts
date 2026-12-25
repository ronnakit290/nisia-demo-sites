import { l, type L } from "@/lib/i18n";
import { addDays } from "@/lib/datetime";

export type ApptStatus = "booked" | "checked_in" | "done" | "no_show";
export const ROOMS = ["R1", "R2", "R3"] as const;
export type RoomId = (typeof ROOMS)[number];
export const TIME_SLOTS = ["10:00", "11:30", "13:30", "15:00", "16:30", "18:00"] as const;

export type Appointment = {
  id: string;
  code: string;
  nickname: L;
  serviceId: string;
  doctorId: string;
  room: RoomId;
  date: string;
  time: string;
  status: ApptStatus;
};

export type CoursePass = {
  id: string;
  code: string;
  nickname: L;
  serviceId: string;
  remaining: number;
  total: number;
  expiresOn: string;
  reminded: boolean;
};

export type FollowUpItem = {
  id: string;
  code: string;
  nickname: L;
  reason: L;
  dueDate: string;
  contacted: boolean;
};

export type ClinicDashState = {
  appointments: Appointment[];
  courses: CoursePass[];
  followUps: FollowUpItem[];
};

export const CLINIC_DASH_TEXT = {
  title: l("ตารางรับบริการคลินิก", "Clinic Reception Board", "诊所前台运营看板"),
  tabs: {
    today: l("วันนี้", "Today", "今日"),
    grid: l("ตารางห้อง × เวลา", "Rooms & Time Grid", "诊室与时段矩阵"),
    courses: l("คอร์สและติดตาม", "Courses & Follow-up", "疗程与回访"),
    insights: l("ปฏิทินและสรุป", "Calendar & Insights", "日历与分析"),
  },
  rooms: {
    R1: l("ห้อง 1 · ปรึกษา", "Room 1 · Consult", "1号室 · 问诊"),
    R2: l("ห้อง 2 · ผิวหน้า", "Room 2 · Facial", "2号室 · 护理"),
    R3: l("ห้อง 3 · แสง/ผ่อนคลาย", "Room 3 · Light/Body", "3号室 · 光电/舒缓"),
  } as Record<RoomId, L>,
  status: {
    booked: l("นัดไว้", "Booked", "待到院"),
    checked_in: l("เช็กอินแล้ว", "Checked In", "已签到"),
    done: l("เสร็จสิ้น", "Completed", "已完成"),
    no_show: l("ไม่มาตามนัด", "No-Show", "未到院"),
  } as Record<ApptStatus, L>,
  kpi: {
    todayCount: l("นัดหมายวันนี้", "Today's Visits", "今日预约"),
    checkedIn: l("เช็กอิน / เสร็จแล้ว", "Checked In / Done", "已签到 / 完成"),
    noShow: l("ไม่มาตามนัด", "No-Shows", "未到院"),
    courseWarn: l("คอร์สใกล้หมด / หมดอายุ", "Low / Expiring Courses", "余次少 / 临期疗程"),
    followNote: l("ใช้รหัส/ชื่อเล่นเท่านั้น", "Nicknames/codes only", "仅展示代号与昵称"),
    noShowNote: l("ต้องโทรติดตาม", "Needs rescheduling", "建议联系改期"),
    courseNote: l("เหลือ 1 ครั้ง หรือ ≤14 วัน", "1 left or ≤14 days", "剩1次或14天内到期"),
  },
  actions: {
    filterDoctor: l("กรองตามแพทย์", "Filter by Physician", "按医师筛选"),
    allDoctors: l("แพทย์ทุกท่าน", "All Physicians", "全部医师"),
    checkIn: l("เช็กอิน", "Check In", "签到"),
    complete: l("เสร็จสิ้น", "Done", "完成"),
    noShow: l("ไม่มา", "No-Show", "爽约"),
    reopen: l("ย้อนกลับ", "Reset", "重置"),
    useSession: l("ตัด 1 ครั้ง", "Redeem 1", "核销1次"),
    remind: l("บันทึกแจ้งแล้ว", "Mark Reminded", "已提醒"),
    reminded: l("แจ้งแล้ว", "Reminded", "已通知"),
    contacted: l("ติดต่อแล้ว", "Contacted", "已回访"),
    markContact: l("ตามลูกค้าแล้ว", "Mark Contacted", "标记已回访"),
    emptySlot: l("ว่าง", "Open", "空闲"),
    queueTitle: l("คิวนัดวันนี้ที่ต้องจัดการ", "Today's Reception Queue", "今日待处理预约"),
    queueNote: l("ข้อมูลตัวอย่างใช้ชื่อเล่น/รหัส ไม่เก็บรายละเอียดทางการแพทย์", "Demo uses nicknames/codes only; no detailed medical data.", "示例仅使用代号与昵称，不含详细病历信息。"),
    followTitle: l("ลูกค้าที่ควรติดตามซ้ำ", "Follow-Up List", "待回访顾客"),
    coursesTitle: l("คอร์สคงเหลือและใกล้หมดอายุ", "Remaining & Expiring Courses", "疗程余次与临期提醒"),
    leftLabel: l("คงเหลือ", "Left", "剩余"),
    expLabel: l("หมดอายุ", "Expires", "到期"),
    allClear: l("จัดการคิวเรียบร้อยแล้ว", "All items handled.", "今日事项已处理完毕。"),
    timeHeader: l("เวลา", "Time", "时段"),
  },
  charts: {
    roomQ: l("ห้องรับบริการไหนถูกใช้งานมากที่สุดวันนี้?", "Which room has the highest load today?", "今日哪间诊室预约最满？"),
    roomAns: (room: string, n: number) => l(
      `${room} มีนัดหนาแน่นที่สุด (${n} คิว)`,
      `${room} is busiest with ${n} bookings.`,
      `${room}最繁忙（${n} 单）。`
    ),
    statusQ: l("สถานะนัดหมายวันนี้กระจายตัวอย่างไร?", "How are today's appointments progressing?", "今日预约状态分布如何？"),
    statusAns: (done: number, total: number) => l(
      `เช็กอินหรือเสร็จสิ้นแล้ว ${done} จาก ${total} คิว`,
      `${done} of ${total} appointments checked in or completed.`,
      `已签到或完成 ${done} / ${total} 单。`
    ),
  },
  cal: {
    title: l("ปฏิทินนัดหมายและวันหมดอายุคอร์ส", "Appointments & Course Expiry Calendar", "预约与疗程到期日历"),
    note: l("แตะวันที่มีป้ายเพื่อดูรายการ", "Click a marked date to view items.", "点击标记日期查看详情。"),
    emptyDay: l("ไม่มีนัดหรือคอร์สหมดอายุในวันนี้", "No visits or expiries on this date.", "该日无预约或到期疗程。"),
    markAppt: l("นัด", "Appt", "约"),
    markExp: l("คอร์ส", "Exp", "期"),
    visitTag: l("นัดหมาย", "Visit", "预约"),
    expTag: l("คอร์สหมดอายุ", "Expiry", "到期"),
  },
};

export function seedClinic(today: string): ClinicDashState {
  return {
    appointments: [
      { id: "a1", code: "C-101", nickname: l("คุณนิดา", "K. Nida", "Nida"), serviceId: "cl-01", doctorId: "dr-nicha", room: "R1", date: today, time: "10:00", status: "done" },
      { id: "a2", code: "C-104", nickname: l("คุณต้น", "K. Ton", "Ton"), serviceId: "cl-02", doctorId: "dr-nicha", room: "R2", date: today, time: "11:30", status: "checked_in" },
      { id: "a3", code: "C-109", nickname: l("คุณมีนา", "K. Mina", "Mina"), serviceId: "cl-04", doctorId: "dr-pakorn", room: "R3", date: today, time: "11:30", status: "booked" },
      { id: "a4", code: "C-112", nickname: l("คุณก้อง", "K. Kong", "Kong"), serviceId: "cl-03", doctorId: "dr-meilin", room: "R2", date: today, time: "13:30", status: "booked" },
      { id: "a5", code: "C-115", nickname: l("คุณพลอย", "K. Ploy", "Ploy"), serviceId: "cl-05", doctorId: "dr-pakorn", room: "R3", date: today, time: "15:00", status: "no_show" },
      { id: "a6", code: "C-118", nickname: l("คุณลี่", "K. Lee", "Lee"), serviceId: "cl-01", doctorId: "dr-meilin", room: "R1", date: today, time: "16:30", status: "booked" },
      { id: "a7", code: "C-122", nickname: l("คุณภีม", "K. Peem", "Peem"), serviceId: "cl-06", doctorId: "dr-meilin", room: "R3", date: today, time: "18:00", status: "booked" },
      { id: "a8", code: "C-125", nickname: l("คุณฟ้า", "K. Fah", "Fah"), serviceId: "cl-02", doctorId: "dr-nicha", room: "R2", date: addDays(today, 2), time: "10:00", status: "booked" },
      { id: "a9", code: "C-128", nickname: l("คุณเจ", "K. Jay", "Jay"), serviceId: "cl-04", doctorId: "dr-pakorn", room: "R3", date: addDays(today, 4), time: "13:30", status: "booked" },
    ],
    courses: [
      { id: "cs1", code: "C-104", nickname: l("คุณต้น", "K. Ton", "Ton"), serviceId: "cl-02", remaining: 1, total: 3, expiresOn: addDays(today, 9), reminded: false },
      { id: "cs2", code: "C-130", nickname: l("คุณแนน", "K. Nan", "Nan"), serviceId: "cl-04", remaining: 2, total: 5, expiresOn: addDays(today, 12), reminded: false },
      { id: "cs3", code: "C-134", nickname: l("คุณโอม", "K. Ohm", "Ohm"), serviceId: "cl-06", remaining: 1, total: 3, expiresOn: addDays(today, 25), reminded: true },
    ],
    followUps: [
      { id: "f1", code: "C-115", nickname: l("คุณพลอย", "K. Ploy", "Ploy"), reason: l("เชิญนัดเวลาใหม่หลังไม่มาตามนัด", "Reschedule missed visit", "爽约后邀约改期"), dueDate: today, contacted: false },
      { id: "f2", code: "C-104", nickname: l("คุณต้น", "K. Ton", "Ton"), reason: l("สอบถามความสะดวกสำหรับรอบถัดไป", "Confirm next session window", "确认下次护理时间"), dueDate: addDays(today, 1), contacted: false },
      { id: "f3", code: "C-101", nickname: l("คุณนิดา", "K. Nida", "Nida"), reason: l("ติดตามผลหลังเข้าพบครั้งแรก", "Post-visit check-in", "首访后常规问候"), dueDate: addDays(today, 3), contacted: false },
    ],
  };
}
