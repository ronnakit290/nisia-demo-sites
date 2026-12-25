import { l, type L } from "@/lib/i18n";
import { addDays } from "@/lib/datetime";
import { ROOMS, type RoomId } from "../content";

export type HousekeepingStatus = "dirty" | "cleaning" | "ready";
export type BookingStatus = "reserved" | "in_house" | "checked_out";
export type DepositStatus = "pending" | "paid";

export type PhysicalRoom = {
  code: string;
  roomTypeId: RoomId;
  floor: number;
};

export type HotelBookingRecord = {
  id: string;
  roomCode: string;
  guestName: L;
  phone: string;
  guests: number;
  checkIn: string;
  checkOut: string;
  nightlyRate: number;
  depositAmount: number;
  depositStatus: DepositStatus;
  status: BookingStatus;
};

export type HotelDashState = {
  housekeeping: Record<string, HousekeepingStatus>;
  bookings: HotelBookingRecord[];
};

export const PHYSICAL_ROOMS: PhysicalRoom[] = [
  { code: "101", roomTypeId: "mist-canopy", floor: 1 },
  { code: "102", roomTypeId: "mist-canopy", floor: 1 },
  { code: "103", roomTypeId: "river-veranda", floor: 1 },
  { code: "104", roomTypeId: "river-veranda", floor: 1 },
  { code: "201", roomTypeId: "cedar-pavilion", floor: 2 },
  { code: "202", roomTypeId: "cedar-pavilion", floor: 2 },
  { code: "203", roomTypeId: "ridge-loft", floor: 2 },
  { code: "204", roomTypeId: "ridge-loft", floor: 2 },
];

export const getRoomType = (id: RoomId) => ROOMS.find((r) => r.id === id) ?? ROOMS[0];

export function seedHotelDash(today: string): HotelDashState {
  return {
    housekeeping: {
      "101": "ready",
      "102": "dirty",
      "103": "ready",
      "104": "cleaning",
      "201": "ready",
      "202": "dirty",
      "203": "ready",
      "204": "cleaning",
    },
    bookings: [
      { id: "HB-01", roomCode: "101", guestName: l("กิตติ พงศ์เจริญ", "Kitti Pongjaroen", "吉提·蓬查伦"), phone: "081-000-0101", guests: 2, checkIn: addDays(today, -1), checkOut: addDays(today, 2), nightlyRate: 3200, depositAmount: 1500, depositStatus: "paid", status: "in_house" },
      { id: "HB-02", roomCode: "102", guestName: l("พิมพ์ชนก รัตนศรี", "Pimchanok Rattanasri", "萍查诺·拉达那西"), phone: "082-000-0102", guests: 2, checkIn: addDays(today, -2), checkOut: today, nightlyRate: 3200, depositAmount: 1500, depositStatus: "paid", status: "in_house" },
      { id: "HB-03", roomCode: "103", guestName: l("อเล็กซ์ คาร์เตอร์", "Alex Carter", "亚历克斯·卡特"), phone: "083-000-0103", guests: 2, checkIn: today, checkOut: addDays(today, 3), nightlyRate: 4800, depositAmount: 2400, depositStatus: "paid", status: "reserved" },
      { id: "HB-04", roomCode: "104", guestName: l("เหม่ยหลิน จาง", "Meilin Zhang", "张美琳"), phone: "084-000-0104", guests: 3, checkIn: addDays(today, 1), checkOut: addDays(today, 4), nightlyRate: 4800, depositAmount: 2400, depositStatus: "pending", status: "reserved" },
      { id: "HB-05", roomCode: "201", guestName: l("ธนพล วัฒนกุล", "Thanapol Wattanakul", "塔那蓬·瓦塔那坤"), phone: "085-000-0105", guests: 4, checkIn: addDays(today, -1), checkOut: addDays(today, 1), nightlyRate: 6500, depositAmount: 3000, depositStatus: "paid", status: "in_house" },
      { id: "HB-06", roomCode: "202", guestName: l("นลินี อารีย์", "Nalinee Aree", "娜琳妮·阿里"), phone: "086-000-0106", guests: 2, checkIn: today, checkOut: addDays(today, 2), nightlyRate: 6500, depositAmount: 3000, depositStatus: "pending", status: "reserved" },
      { id: "HB-07", roomCode: "203", guestName: l("โซระ ทานากะ", "Sora Tanaka", "田中空"), phone: "087-000-0107", guests: 2, checkIn: addDays(today, -3), checkOut: today, nightlyRate: 8200, depositAmount: 4000, depositStatus: "paid", status: "in_house" },
      { id: "HB-08", roomCode: "204", guestName: l("วรวุฒิ แสนดี", "Worawut Saendee", "沃拉武·善迪"), phone: "088-000-0108", guests: 4, checkIn: addDays(today, 2), checkOut: addDays(today, 5), nightlyRate: 8200, depositAmount: 4000, depositStatus: "pending", status: "reserved" },
      { id: "HB-09", roomCode: "101", guestName: l("ณัฐวดี ชัยมงคล", "Nattawadee Chaimongkol", "娜塔瓦迪·猜蒙坤"), phone: "089-000-0109", guests: 2, checkIn: addDays(today, 3), checkOut: addDays(today, 6), nightlyRate: 3200, depositAmount: 1600, depositStatus: "pending", status: "reserved" },
      { id: "HB-10", roomCode: "203", guestName: l("ดาเนียล ลี", "Daniel Lee", "丹尼尔·李"), phone: "081-000-0110", guests: 3, checkIn: addDays(today, 1), checkOut: addDays(today, 3), nightlyRate: 8200, depositAmount: 4100, depositStatus: "paid", status: "reserved" },
    ],
  };
}

export const HK_LABEL: Record<HousekeepingStatus, L> = {
  dirty: l("สกปรก", "Dirty", "待清洁"),
  cleaning: l("กำลังทำ", "Cleaning", "清洁中"),
  ready: l("พร้อม", "Ready", "已就绪"),
};

export const HK_NEXT: Record<HousekeepingStatus, HousekeepingStatus> = {
  dirty: "cleaning",
  cleaning: "ready",
  ready: "dirty",
};

export const BK_LABEL: Record<BookingStatus, L> = {
  reserved: l("จองแล้ว", "Reserved", "已预订"),
  in_house: l("เข้าพักอยู่", "In-house", "在住"),
  checked_out: l("เช็กเอาต์แล้ว", "Checked out", "已退房"),
};

export const HDT = {
  title: l("จัดการโรงแรมหลังบ้าน", "Hotel Operations", "酒店运营后台"),
  tabToday: l("วันนี้", "Today", "今日概览"),
  tabTimeline: l("ผังห้อง", "Room Timeline", "房态时间轴"),
  tabHousekeeping: l("แม่บ้าน", "Housekeeping", "客房清洁"),
  tabCalendar: l("ปฏิทิน", "Calendar", "日历"),
  kpiOcc: l("อัตราเข้าพักวันนี้", "Occupancy today", "今日入住率"),
  kpiIn: l("เช็กอินวันนี้", "Arrivals today", "今日入住"),
  kpiOut: l("เช็กเอาต์วันนี้", "Departures today", "今日退房"),
  kpiDeposit: l("มัดจำค้างรับ", "Pending deposits", "待收押金"),
  kpiDirty: l("ห้องรอทำความสะอาด", "Rooms to clean", "待清洁客房"),
  roomsUnit: l("ห้อง", "rooms", "间"),
  itemsUnit: l("รายการ", "items", "笔"),
  arrivalsTitle: l("เข้าพัก / ออกวันนี้", "Arrivals & Departures Today", "今日入住与退房"),
  arrivalsNote: l("กดเช็กอินหรือเช็กเอาต์เพื่ออัปเดตสถานะห้องทันที", "Update guest stay status and room turnover in one click.", "一键办理入住或退房并实时更新房态。"),
  checkInBtn: l("เช็กอิน", "Check in", "办理入住"),
  checkOutBtn: l("เช็กเอาต์", "Check out", "办理退房"),
  inBadge: l("เข้าวันนี้", "Arriving", "今日入住"),
  outBadge: l("ออกวันนี้", "Departing", "今日退房"),
  doneBadge: l("เรียบร้อย", "Done", "已完成"),
  emptyToday: l("ไม่มีรายการเข้าพักหรือออกในวันนี้", "No arrivals or departures scheduled today.", "今日无入住或退房记录。"),
  depositTitle: l("มัดจำค้างรับ", "Pending Deposits", "待收押金"),
  depositNote: l("ยืนยันเมื่อได้รับเงินมัดจำจากผู้เข้าพักแล้ว", "Mark received once guest transfer is verified.", "收到客人押金后点击确认。"),
  markPaid: l("รับแล้ว", "Mark paid", "已收款"),
  depositPaid: l("รับมัดจำแล้ว", "Deposit paid", "已收押金"),
  depositPending: l("ค้างมัดจำ", "Deposit due", "待付押金"),
  noDeposits: l("รับมัดจำครบทุกรายการแล้ว", "All deposits have been collected.", "所有押金已收齐。"),
  chartOccTitle: l("7 วันข้างหน้าวันไหนห้องถูกจองมากที่สุด?", "Which day over the next 7 days is busiest?", "未来 7 天哪一天房态最满？"),
  chartRevTitle: l("ประเภทห้องใดสร้างรายได้จากการจองรวมสูงสุด?", "Which room type brings the highest booked revenue?", "哪种房型贡献的预订收入最高？"),
  timelineTitle: l("ผังห้องกับวันที่ (7 วัน)", "Room & Date Timeline (7 days)", "未来 7 天房态时间轴"),
  timelineNote: l("แตะรายการจองเพื่อจัดการเช็กอิน/ออก หรือแตะสถานะแม่บ้านเพื่อเปลี่ยน", "Click a booking block to act, or tap a room status pill to cycle.", "点击预订条可快速办理入住退房，点击清洁标签可切换状态。"),
  filterRoomType: l("กรองประเภทห้อง", "Filter room type", "筛选房型"),
  filterHk: l("กรองสถานะแม่บ้าน", "Filter housekeeping", "筛选清洁状态"),
  allLabel: l("ทั้งหมด", "All", "全部"),
  roomCol: l("ห้อง", "Room", "房号"),
  todayTag: l("วันนี้", "Today", "今日"),
  nightsUnit: l("คืน", "nights", "晚"),
  guestsUnit: l("ท่าน", "guests", "位"),
  closeBtn: l("ปิด", "Close", "关闭"),
  hkTitle: l("กระดานสถานะแม่บ้าน", "Housekeeping Board", "客房清洁看板"),
  hkNote: l("กดปุ่มเพื่อเลื่อนสถานะห้องตามลำดับ สกปรก, กำลังทำ, พร้อม", "Advance rooms across Dirty, Cleaning, and Ready.", "一键推进清洁流程：待清洁、清洁中、已就绪。"),
  startClean: l("เริ่มทำ", "Start cleaning", "开始清洁"),
  markReady: l("พร้อมขาย", "Mark ready", "标记就绪"),
  flagDirty: l("แจ้งสกปรก", "Flag dirty", "标为待清洁"),
  arrivalSoon: l("มีแขกเข้าวันนี้", "Arrival today", "今日有客入住"),
  noneInCol: l("ไม่มีห้องในสถานะนี้", "No rooms in this state.", "当前无此状态客房。"),
  calTitle: l("ปฏิทินเข้าพักรายวัน", "Daily Occupancy Calendar", "每日房态日历"),
  calNote: l("เลือกวันที่เพื่อดูรายชื่อแขกที่เข้าพัก เช็กอิน และเช็กเอาต์", "Pick any date to review in-house guests, arrivals, and departures.", "选择日期查看在住、入住与退房清单。"),
  calSelected: l("รายการวันที่", "Activity on", "当日动态："),
  calEmpty: l("ไม่มีรายการจองในวันที่เลือก", "No bookings active on this date.", "该日期无活跃预订。"),
  calStayTag: l("พักอยู่", "Staying", "在住"),
  peakAnswer: (day: string, count: number) =>
    l(`หนาแน่นสุดวันที่ ${day} (${count} ห้อง)`, `Peak on ${day} (${count} rooms)`, `${day} 最满（${count} 间）`),
  revAnswer: (name: string, amt: string) =>
    l(`สูงสุดคือ ${name} (${amt})`, `Top earner is ${name} (${amt})`, `最高为 ${name}（${amt}）`),
};

export function bookingNights(b: HotelBookingRecord): number {
  const diff = Math.round((new Date(`${b.checkOut}T00:00:00`).getTime() - new Date(`${b.checkIn}T00:00:00`).getTime()) / 86_400_000);
  return Math.max(1, diff);
}

export function isRoomOccupiedOnDate(b: HotelBookingRecord, iso: string): boolean {
  return b.status !== "checked_out" && b.checkIn <= iso && iso < b.checkOut;
}

export function buildDateWindow(start: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => addDays(start, i));
}
