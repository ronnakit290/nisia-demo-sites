import { t, type Business } from "../types";
import { customerRef, customers, documents, events, ledger } from "../shared";
import { flow, m } from "./short";

const G1 = "คุณพลอย (สมมติ)|Ploy (fictional)|Ploy（虚构）";
const G2 = "Mr. Lee (สมมติ)|Mr. Lee (fictional)|李先生（虚构）";
const guest = () => customerRef("แขก|Guest|住客");
const rooms = [t("ห้อง 101|Room 101|101房"), t("ห้อง 102|Room 102|102房"), t("ห้อง 201|Room 201|201房")];
const room = () => ({ key: "room", type: "select" as const, label: t("ห้อง|Room|房间"), options: rooms });
const [r1, r2, r3] = ["ห้อง 101|Room 101|101房", "ห้อง 102|Room 102|102房", "ห้อง 201|Room 201|201房"];

/** 5 floors of 8 rooms. Status: 0 ready, 1 occupied, 2 to clean. */
const ROOM_MAP = ["11110111", "11211011", "11111121", "10111111", "11110111"];
const TYPES: [string, string][] = [["เตียงคู่วิวสวน|Garden double|花园双床房", "1400"], ["เตียงใหญ่|King|大床房", "1600"], ["ครอบครัว|Family|家庭房", "2400"]];
const roomSeed: [number, string, string, string][] = ROOM_MAP.flatMap((floor, f) => [...floor].map((s, i): [number, string, string, string] => {
  const n = `${f + 1}0${i + 1}`;
  return [Number(s), `ห้อง ${n}|Room ${n}|${n}房`, ...TYPES[i < 4 ? 0 : i < 7 ? 1 : 2]];
}));

export const hotel: Business = {
  footer: ["overview", "bookings", "rooms", "calendar"],
  roles: [
    { id: "owner", label: t("ผู้จัดการ|Manager|经理"), modules: "*" },
    { id: "front", label: t("ต้อนรับ|Reception|前台"), modules: ["overview", "customers", "bookings", "rooms", "folio", "documents", "arrivals", "calendar"] },
    { id: "hk", label: t("แม่บ้าน|Housekeeping|客房部"), modules: ["overview", "rooms", "housekeeping", "calendar"] },
  ],
  modules: [
    customers([[G1, "08x-000-0011"], [G2, "08x-000-0012"]], "ทะเบียนแขก|Guests|住客档案"),
    m("core", "bookings|bed", "การจองและเช็กอิน|Bookings and check-in|预订与入住", "จอง เช็กอิน เช็กเอาต์|Book, check in, check out|预订、入住、退房",
      [guest(), room(), "checkin:date:วันเข้าพัก|Check-in|入住日", "checkout:date:วันออก|Check-out|退房日"], [{ label: t("จองแล้ว|Booked|已预订"), tone: "info" }, { label: t("เช็กอินแล้ว|Checked in|已入住"), tone: "warn" }, { label: t("เช็กเอาต์แล้ว|Checked out|已退房"), tone: "good" }],
      [[0, G2, r2, "@1", "@3"], [1, G1, r1, "@0", "@2"]]),
    m("core", "rooms|door", "สถานะห้องพัก|Room status|房态", "ห้องพร้อมขาย มีแขก หรือต้องทำความสะอาด|Ready, occupied or needs cleaning|可售、在住或待清扫",
      ["name:text:ห้อง|Room|房间", "type:text:ประเภท|Type|房型", "price:money:ราคาต่อคืน|Nightly rate|每晚房价"], [{ label: t("พร้อมขาย|Ready|可售"), tone: "good" }, { label: t("มีแขกพัก|Occupied|在住"), tone: "info" }, { label: t("รอทำความสะอาด|Needs cleaning|待清扫"), tone: "warn" }],
      roomSeed),
    m("core", "channels|globe", "ช่องทางจอง|Booking channels|渠道管理", "สถานะการซิงก์ห้องว่าง ตัวอย่างนี้ไม่ได้เชื่อมจริง|Availability sync status; no real channel is connected|房态同步状态，演示未连接真实渠道",
      ["channel:text:ช่องทาง|Channel|渠道", "open:number:ห้องที่เปิดขาย|Rooms open|开放房数"], flow.check,
      [[1, "เว็บจองตรง|Direct website|官网直订", "3"], [0, "ตัวแทนจองออนไลน์ A|Online agent A|在线代理A", "2"]]),
    m("core", "folio|receipt", "ค่าใช้จ่ายของแขก|Guest folio|住客账单", "ค่าห้องและบริการเสริมรายห้อง|Room and extra charges|房费与附加消费",
      [guest(), "item:text:รายการ|Item|项目", "amount:money:ยอดเงิน|Amount|金额"], flow.pay, [[0, G1, "ค่าห้อง 2 คืน|2 nights|住宿2晚", "2800"], [1, G1, "อาหารเช้า|Breakfast|早餐", "240"]]),
    m("core", "arrivals|clipboard", "ทะเบียนแขกต่างชาติ|Foreign guest register|外籍住客登记", "รายการเตรียมส่งรายงาน ตัวอย่างนี้ไม่ได้ส่งให้หน่วยงานใด|Report preparation list; nothing is submitted anywhere|报表准备清单，演示不会提交给任何机构",
      [guest(), "nation:text:สัญชาติ|Nationality|国籍", "date:date:วันเข้าพัก|Arrival|抵达日"], flow.check, [[0, G2, "จีน|Chinese|中国", "@1"]]),
    documents([[1, "INV-H90", G1, "3040", "@2"], [2, "RC-H88", G2, "1600", "@-12"]]),
    events([[0, "ล้างแอร์ชั้น 2|2nd floor AC cleaning|二楼空调清洗", "@4", "ช่างอาคาร|Maintenance|工程部"]]),
    m("addon", "direct|globe", "จองตรงผ่านเว็บ|Direct booking engine|官网预订", "คำขอจองจากหน้าเว็บของโรงแรม|Booking requests from your own site|来自官网的预订请求",
      [guest(), "date:date:วันที่ต้องการ|Requested date|期望日期"], flow.check, [[0, G2, "@9"]]),
    m("addon", "housekeeping|sparkles", "งานแม่บ้าน|Housekeeping|客房清洁", "จ่ายงานทำความสะอาดรายห้อง|Assign room cleaning|分配房间清扫",
      [room(), "staff:text:ผู้รับผิดชอบ|Staff|负责人", "date:date:วันที่|Date|日期"], flow.todo, [[0, r3, "พี่แดง (สมมติ)|Daeng (fictional)|Daeng（虚构）", "@0"]]),
    m("addon", "dining|utensils", "ห้องอาหารในที่พัก|In-house dining|店内餐饮", "ออเดอร์อาหารลงบิลห้อง|Food orders charged to the room|餐饮挂房账",
      [room(), "item:text:รายการ|Order|菜品", "amount:money:ยอดเงิน|Amount|金额"], flow.todo, [[0, r1, "ข้าวต้มปลา|Fish rice soup|鱼肉粥", "150"]]),
    m("addon", "pricing|percent", "ปรับราคาตามช่วง|Rate planner|价格日历", "ราคาพิเศษตามวันที่|Special rates by date|按日期设置特价",
      ["name:text:ชื่อช่วง|Season|时段", "price:money:ราคาต่อคืน|Nightly rate|每晚房价", "date:date:เริ่มใช้|Starts|开始日期"], flow.on, [[0, "วันหยุดยาว|Long weekend|长假", "1900", "@10"]]),
    m("addon", "keycards|door", "คีย์การ์ด|Key cards|房卡", "ออกและรับคืนบัตรห้อง ตัวอย่างนี้ไม่ได้สั่งประตูจริง|Issue and return cards; no lock is connected|发放与回收房卡，演示未连接门锁",
      ["room:text:ห้อง|Room|房间", "guest:text:ผู้ถือ|Holder|持卡人", "date:date:หมดอายุ|Expires|失效日"], flow.check, [[0, "101", "คุณกิตติ (สมมติ)|Kitti (fictional)|Kitti（虚构）", "@2"]]),
    m("addon", "nightaudit|clock", "ปิดยอดประจำวัน|Night audit|夜审", "ตรวจยอดก่อนขึ้นวันใหม่|Balance the day before rolling over|过账前核对当日营收",
      ["item:text:รายการตรวจ|Check|核对项", "amount:money:ยอดเงิน|Amount|金额", "date:date:วันที่|Date|日期"], flow.check, [[0, "เงินสดหน้าเคาน์เตอร์|Front desk cash|前台现金", "5400", "@0"]]),
    ledger([[1, "ค่าห้องจากช่องทางจอง|Room revenue from booking channel|渠道房费收入", "รายรับ|Income|收入", "24000", "@-1"], [0, "ค่าซักผ้าปูที่นอน|Linen laundry|布草洗涤费", "รายจ่าย|Expense|支出", "7800", "@0"]]),
  ],
};
