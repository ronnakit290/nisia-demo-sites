import { num, patchRow, t, type Business } from "../types";
import { customerRef, customers, documents, events, ledger } from "../shared";
import { flow, m } from "./short";

const C1 = "คุณบอส (สมมติ)|Boss (fictional)|Boss（虚构）";
const C2 = "คุณแพร (สมมติ)|Prae (fictional)|Prae（虚构）";
const D1 = "ต้มยำกุ้ง|Tom yum prawns|冬阴功虾汤";
const D2 = "ผัดกะเพราไก่|Basil chicken|打抛鸡";
const dish = () => ({ key: "dish", type: "ref" as const, ref: "menu", label: t("เมนู|Dish|菜品") });
const tables = Array.from({ length: 10 }, (_, i) => t(`โต๊ะ ${i + 1}|Table ${i + 1}|${i + 1}号桌`));
const table = () => ({ key: "table", type: "select" as const, label: t("โต๊ะ|Table|桌号"), options: tables });
const [t1, t4] = ["โต๊ะ 1|Table 1|1号桌", "โต๊ะ 4|Table 4|4号桌"];

export const restaurant: Business = {
  footer: ["overview", "orders", "kitchen", "calendar"],
  roles: [
    { id: "owner", label: t("ผู้จัดการร้าน|Restaurant manager|店长"), modules: "*" },
    { id: "waiter", label: t("พนักงานบริการ|Server|服务员"), modules: ["overview", "orders", "menu", "reservations", "calendar", "queue"] },
    { id: "chef", label: t("ครัว|Kitchen|后厨"), modules: ["overview", "kitchen", "stock", "calendar", "recipes"] },
  ],
  modules: [
    customers([[C1, "08x-000-0041"], [C2, "08x-000-0042"]]),
    m("core", "orders|card", "รับออเดอร์และคิดเงิน|Orders and billing|点单与结账", "เปิดบิลต่อโต๊ะและรับชำระ|Open a bill per table and take payment|按桌开单收款",
      [table(), dish(), "qty:number:จำนวน|Qty|数量", "amount:money:ยอดเงิน|Amount|金额"], flow.pay, [[0, t4, D1, "1", "220"], [0, t1, D2, "2", "180"]]),
    m("core", "kitchen|chef", "จอครัว|Kitchen display|厨房屏", "ลำดับงานทำอาหาร|Cooking queue|出餐队列",
      [table(), dish(), "note:text:หมายเหตุ|Note|备注"], [{ label: t("รอทำ|Waiting|待制作"), tone: "warn" }, { label: t("กำลังทำ|Cooking|制作中"), tone: "info" }, { label: t("เสิร์ฟแล้ว|Served|已上菜"), tone: "good" }],
      [[1, t4, D1, "เผ็ดน้อย|Mild|微辣"], [0, t1, D2, "ไข่ดาว|Fried egg|加煎蛋"]]),
    m("core", "menu|utensils", "เมนูและราคา|Menu|菜单", "เปิดหรือปิดการขายรายเมนู|Turn dishes on or off|控制菜品上下架",
      ["name:text:ชื่อเมนู|Dish|菜名", "price:money:ราคา|Price|价格"], flow.on, [[1, D1, "220"], [1, D2, "90"]]),
    m("core", "stock|boxes", "สต็อกวัตถุดิบ|Ingredient stock|食材库存", "ปริมาณคงเหลือของวัตถุดิบหลัก|Quantities of key ingredients|主要食材余量",
      ["name:text:วัตถุดิบ|Ingredient|食材", "qty:number:คงเหลือ (กก.)|On hand (kg)|现存（公斤）"], flow.check, [[0, "กุ้ง|Prawns|鲜虾", "6"], [1, "ข้าวสาร|Rice|大米", "45"]],
      { actions: [{ id: "in", label: t("รับเข้า 5|Receive 5|入库5"), run: (rows, r) => patchRow(rows, "stock", r.id, (x) => ({ ...x, v: { ...x.v, qty: String(num(x.v.qty) + 5) } })) }] }),
    m("core", "reservations|clock", "จองโต๊ะ|Reservations|订位", "รายการจองรายวัน|Daily table bookings|每日订位",
      [customerRef(), table(), "people:number:จำนวนคน|Guests|人数", "date:date:วันที่|Date|日期"], flow.appoint, [[0, C1, t4, "4", "@0"], [0, C2, t1, "2", "@1"]]),
    m("core", "reports|chart", "สรุปยอดขายรายวัน|Daily sales summary|每日营业汇总", "ยอดขายและการตรวจปิดวัน|Sales and end-of-day check|营业额与日结核对",
      ["date:date:วันที่|Date|日期", "bills:number:จำนวนบิล|Bills|账单数", "amount:money:ยอดขาย|Sales|营业额"], flow.check, [[0, "@0", "38", "14250"], [1, "@-1", "52", "19870"]]),
    documents([[1, "INV-R18", C1, "4800", "@2"]]),
    events([[0, "รับวัตถุดิบจากผู้ขาย|Supplier delivery|供应商送货", "@1", "ครัว|Kitchen|后厨"]]),
    m("addon", "qr|phone", "สั่งอาหารผ่าน QR|QR table ordering|扫码点餐", "ออเดอร์จากลูกค้าที่โต๊ะรอพนักงานรับ|Guest orders waiting for staff|顾客扫码订单待接",
      [table(), dish()], flow.check, [[0, t4, D2]]),
    m("addon", "delivery|truck", "เดลิเวอรี|Delivery orders|外卖订单", "รวมออเดอร์ส่ง ตัวอย่างนี้ไม่ได้เชื่อมแพลตฟอร์มจริง|Delivery queue; no platform is connected|外卖队列，演示未连接任何平台",
      [dish(), "address:text:ปลายทาง|Destination|目的地"], flow.todo, [[0, D1, "คอนโดตัวอย่าง|Sample condo|示例公寓"]]),
    m("addon", "loyalty|gift", "สมาชิกและแต้ม|Loyalty points|会员积分", "แต้มสะสมของลูกค้าประจำ|Points for regulars|常客积分", [customerRef(), "points:number:แต้ม|Points|积分"], flow.on, [[1, C1, "240"]]),
    m("addon", "queue|ticket", "คิวหน้าร้าน|Walk-in queue|排队叫号", "เรียกคิวลูกค้าที่รอโต๊ะ|Call guests waiting for a table|叫号安排等位",
      ["no:text:หมายเลขคิว|Ticket|号码", "people:number:จำนวนคน|Guests|人数"], flow.appoint, [[0, "A-07", "3"]]),
    m("addon", "recipes|calculator", "สูตรอาหารและต้นทุน|Recipes and food cost|配方与成本", "ต้นทุนต่อจานจากสูตร|Cost per plate from the recipe|按配方计算单份成本",
      [dish(), "cost:money:ต้นทุนต่อจาน|Cost per plate|单份成本"], flow.on, [[1, D1, "92"]]),
    m("addon", "staff|users", "พนักงานและกะงาน|Staff and shifts|员工与排班", "ตารางกะและการเข้างาน|Shift schedule and attendance|班次安排与出勤",
      ["name:text:พนักงาน|Employee|员工", "shift:text:กะ|Shift|班次", "date:date:วันที่|Date|日期"], flow.check, [[0, "คุณฝน (สมมติ)|Fon (fictional)|Fon（虚构）", "กะเย็น 16:00-22:00|Evening 16:00-22:00|晚班16:00-22:00", "@0"]]),
    ledger([[1, "ยอดขายหน้าร้าน|Dine-in sales|堂食营业额", "รายรับ|Income|收入", "24000", "@-1"], [0, "ซื้อวัตถุดิบสด|Fresh ingredients|生鲜采购", "รายจ่าย|Expense|支出", "7800", "@0"]]),
  ],
};
