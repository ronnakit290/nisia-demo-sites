import { num, patchRow, t, type Business } from "../types";
import { customerRef, customers, documents, events, ledger } from "../shared";
import { flow, m } from "./short";

const C1 = "คุณแก้ว (สมมติ)|Kaew (fictional)|Kaew（虚构）";
const C2 = "บจก.ใบบุญ (สมมติ)|Baiboon Co. (fictional)|Baiboon公司（虚构）";
const P1 = "พวงหรีดดอกไม้สดสีขาว|White fresh flower wreath|白色鲜花花圈";
const P2 = "ช่อกุหลาบ|Rose bouquet|玫瑰花束";
const item = () => ({ key: "item", type: "ref" as const, ref: "catalog", label: t("สินค้า|Product|商品") });
const venue = "วัดตัวอย่าง ศาลา 2|Sample Temple, Hall 2|示例寺院2号厅";

export const florist: Business = {
  footer: ["overview", "orders", "delivery", "calendar"],
  roles: [
    { id: "owner", label: t("เจ้าของร้าน|Shop owner|店主"), modules: "*" },
    { id: "designer", label: t("ช่างจัดดอกไม้|Florist|花艺师"), modules: ["overview", "orders", "catalog", "stock", "calendar", "labels"] },
    { id: "driver", label: t("คนส่งของ|Driver|配送员"), modules: ["overview", "delivery", "calendar", "proof"] },
  ],
  modules: [
    customers([[C1, "08x-000-0031"], [C2, "02-000-3302"]]),
    m("core", "orders|flower", "ออเดอร์|Orders|订单", "รับออเดอร์พร้อมสถานที่ ข้อความป้าย และวันส่ง|Order with venue, card message and delivery date|含地点、挽联文字与配送日期的订单",
      [customerRef(), item(), "venue:text:วัด/สถานที่ส่ง|Venue|送达地点", "message:text:ข้อความบนป้าย|Card message|挽联/贺卡文字", "date:date:วันส่ง|Delivery date|配送日"],
      [{ label: t("รับออเดอร์|Received|已接单"), tone: "info" }, { label: t("กำลังจัด|Arranging|制作中"), tone: "warn" }, { label: t("พร้อมส่ง|Ready|待配送"), tone: "warn" }, { label: t("ส่งแล้ว|Delivered|已送达"), tone: "good" }],
      [[0, C2, P1, venue, "ด้วยรักและอาลัย|With deepest sympathy|沉痛悼念", "@0"], [1, C1, P2, "คอนโดตัวอย่าง|Sample condo|示例公寓", "สุขสันต์วันเกิด|Happy birthday|生日快乐", "@1"]]),
    m("core", "catalog|book", "แคตตาล็อกและราคา|Catalogue|商品目录", "สินค้า ขนาด และราคาขาย|Products, sizes and prices|商品、规格与售价",
      ["name:text:สินค้า|Product|商品", "size:text:ขนาด|Size|规格", "price:money:ราคา|Price|价格"], flow.on,
      [[1, P1, "ใหญ่|Large|大号", "1800"], [1, P2, "20 ดอก|20 stems|20枝", "950"]]),
    m("core", "stock|boxes", "สต็อกดอกไม้และวัสดุ|Flower stock|花材库存", "จำนวนคงเหลือและวันที่ควรใช้|Quantity and use-by date|库存数量与最佳使用日",
      ["name:text:รายการ|Item|花材", "qty:number:คงเหลือ|On hand|现存", "useby:date:ควรใช้ภายใน|Use by|使用期限"], flow.check,
      [[0, "กุหลาบขาว|White roses|白玫瑰", "60", "@2"], [1, "โครงพวงหรีด|Wreath frames|花圈架", "14", "@200"]],
      { actions: [{ id: "waste", label: t("ตัดของเสีย 5|Write off 5|报损5"), when: (r) => num(r.v.qty) > 0, run: (rows, r) => patchRow(rows, "stock", r.id, (x) => ({ ...x, v: { ...x.v, qty: String(Math.max(0, num(x.v.qty) - 5)) } })) }] }),
    m("core", "delivery|truck", "จัดส่ง|Delivery|配送", "มอบหมายคนส่งและติดตามสถานะ|Assign drivers and track status|派单与跟踪状态",
      ["venue:text:ปลายทาง|Destination|目的地", "driver:text:คนส่ง|Driver|配送员", "date:date:วันส่ง|Date|日期"],
      [{ label: t("รอรับของ|Waiting|待取货"), tone: "warn" }, { label: t("กำลังส่ง|On the way|配送中"), tone: "info" }, { label: t("ส่งถึงแล้ว|Delivered|已送达"), tone: "good" }],
      [[0, venue, "พี่โอ (สมมติ)|O (fictional)|O（虚构）", "@0"]]),
    m("core", "payments|wallet", "รับเงิน|Payments|收款", "ตรวจการชำระของแต่ละออเดอร์|Check payment per order|核对订单付款",
      [customerRef(), "amount:money:ยอดเงิน|Amount|金额", "method:text:ช่องทาง|Method|方式"], flow.check, [[0, C2, "1800", "โอน|Transfer|转账"]]),
    documents([[1, "INV-F77", C2, "1800", "@10"], [2, "RC-F76", C1, "950", "@-1"]]),
    events([[0, "สั่งดอกไม้รอบเช้า|Morning flower order|早市花材采购", "@1", "เจ้าของร้าน|Shop owner|店主"]]),
    m("addon", "shop|globe", "ร้านออนไลน์|Online shop|网上商店", "คำสั่งซื้อจากฟอร์มสาธารณะ|Orders from the public form|来自公开表单的订单",
      [customerRef(), item()], flow.check, [[0, C1, P2]]),
    m("addon", "riders|truck", "เรียกไรเดอร์ภายนอก|Third-party riders|第三方骑手", "คิวงานส่งต่อ ตัวอย่างนี้ไม่ได้เชื่อมจริง|Hand-off queue; no courier is connected|转派队列，演示未连接任何快递",
      ["venue:text:ปลายทาง|Destination|目的地", "fee:money:ค่าส่ง|Fee|运费"], flow.todo, [[0, venue, "120"]]),
    m("addon", "proof|image", "ส่งรูปหลักฐานให้ลูกค้า|Delivery proof|送达凭证", "รายการรูปส่งมอบที่รอส่งให้ลูกค้า|Proof photos waiting to be sent|待发送给客户的送达照片",
      [customerRef(), "note:text:หมายเหตุ|Note|备注"], flow.send, [[0, C2, "รูปหน้าศาลา|Photo at the hall|厅前照片"]]),
    m("addon", "labels|printer", "ป้ายและใบงานจัดดอกไม้|Ribbons and job sheets|挽联与制作单", "คิวพิมพ์ป้ายและใบสั่งงาน|Print queue for ribbons and job sheets|挽联与制作单打印队列",
      ["message:text:ข้อความ|Text|文字", "copies:number:จำนวน|Copies|份数"], flow.todo, [[0, "ด้วยรักและอาลัย|With deepest sympathy|沉痛悼念", "1"]]),
    m("addon", "monthly|calendar", "ลูกค้าองค์กรวางบิลรายเดือน|Monthly corporate billing|企业月结", "รวมยอดรายเดือนของลูกค้าประจำ|Monthly totals for regular accounts|固定客户月度汇总",
      [customerRef(), "amount:money:ยอดรวม|Total|合计", "date:date:วันวางบิล|Billing date|结算日"], flow.pay, [[0, C2, "7400", "@6"]]),
    m("addon", "partners|handshake", "ร้านเครือข่ายต่างพื้นที่|Partner florists|合作花店", "ส่งต่อออเดอร์นอกพื้นที่ให้ร้านพันธมิตร|Pass out-of-area orders to partners|区域外订单转给合作花店",
      ["name:text:ร้าน|Shop|花店", "area:text:พื้นที่|Area|区域", "fee:money:ค่าดำเนินการ|Fee|服务费"], flow.on, [[1, "ร้านพันธมิตรตัวอย่าง|Sample partner shop|示例合作花店", "เชียงใหม่|Chiang Mai|清迈", "150"]]),
    ledger([[1, "รับชำระออเดอร์พวงหรีด|Wreath order payment|花圈订单收款", "รายรับ|Income|收入", "24000", "@-1"], [0, "ซื้อดอกไม้จากตลาด|Flowers from the market|市场进花", "รายจ่าย|Expense|支出", "7800", "@0"]]),
  ],
};
