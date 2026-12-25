/** Modules every business shares: customers, sales documents and the calendar. */
import { f, mod, statuses, type Module, type Field } from "./types";

export const customerRef = (label = "ลูกค้า|Customer|客户"): Field => f(`customer:ref:${label}`, { ref: "customers" });

export function customers(seed: [string, string][], title = "ลูกค้า|Customers|客户"): Module {
  return mod({
    id: "customers", group: "core", icon: "users", title: f(`x:text:${title}`).label,
    desc: f("x:text:ทะเบียนลูกค้าใช้ร่วมทุกโมดูล|One customer list shared by every module|各模块共用的客户档案").label,
    fields: [f("name:text:ชื่อ|Name|名称"), f("phone:text:เบอร์ติดต่อ|Phone|电话")],
    statuses: statuses(["ลูกค้าใหม่|New|新客户", "info"], ["ลูกค้าประจำ|Regular|常客", "good"]),
    seed: seed.map(([name, phone], i) => [i % 2, name, phone]),
  });
}

export function documents(seed: [number, string, string, string, string][]): Module {
  return mod({
    id: "documents", group: "core", icon: "receipt", title: f("x:text:เอกสารขาย|Sales documents|销售单据").label,
    desc: f("x:text:ใบเสนอราคา ใบแจ้งหนี้ ใบเสร็จ ต่อเนื่องในรายการเดียว|Quote, invoice and receipt in one flow|报价、账单、收据一条流程").label,
    fields: [f("no:text:เลขที่|No.|单号"), customerRef(), f("amount:money:ยอดเงิน|Amount|金额"), f("due:date:ครบกำหนด|Due date|到期日")],
    statuses: statuses(["ใบเสนอราคา|Quotation|报价单", "info"], ["ใบแจ้งหนี้|Invoice|账单", "warn"], ["ออกใบเสร็จแล้ว|Receipted|已开收据", "good"]),
    calendar: true, seed,
  });
}

export function events(seed: [number, string, string, string][]): Module {
  return mod({
    id: "calendar", group: "core", icon: "calendar", title: f("x:text:ปฏิทิน|Calendar|日历").label,
    desc: f("x:text:รวมวันนัดและกำหนดส่งจากทุกโมดูล|Appointments and due dates from all modules|汇总各模块的日程与期限").label,
    fields: [f("title:text:เรื่อง|Subject|事项"), f("date:date:วันที่|Date|日期"), f("who:text:ผู้รับผิดชอบ|Owner|负责人")],
    statuses: statuses(["นัดแล้ว|Planned|已安排", "info"], ["เสร็จแล้ว|Done|已完成", "good"]),
    calendar: true, seed,
  });
}

/** Simple income and expense book, the hand-off point to an accounting system. */
export function ledger(seed: [number, string, string, string, string][]): Module {
  return mod({
    id: "ledger", group: "addon", icon: "wallet", title: f("x:text:บัญชีรับจ่าย|Income and expenses|收支账").label,
    desc: f("x:text:บันทึกรายรับรายจ่ายเพื่อส่งต่อระบบบัญชี ตัวอย่างนี้ไม่ได้เชื่อมจริง|Cash book to hand over to accounting; nothing is connected|收支记录，演示未连接财务系统").label,
    fields: [f("title:text:รายการ|Item|项目"), { key: "kind", type: "select", label: f("x:text:ประเภท|Type|类型").label, options: [f("x:text:รายรับ|Income|收入").label, f("x:text:รายจ่าย|Expense|支出").label] }, f("amount:money:ยอดเงิน|Amount|金额"), f("date:date:วันที่|Date|日期")],
    statuses: statuses(["รอตรวจ|Pending|待确认", "warn"], ["ลงบัญชีแล้ว|Posted|已入账", "good"]),
    calendar: true, seed,
  });
}
