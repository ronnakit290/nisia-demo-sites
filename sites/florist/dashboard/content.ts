import { addDays } from "@/lib/datetime";
import { l, type L } from "@/lib/i18n";
import { FLORIST_PRODUCTS } from "../content";

export type OrderStage = "received" | "arranging" | "delivering" | "proof_sent";
export type SlipStatus = "pending" | "approved" | "rejected";
export type SlotId = "morning" | "afternoon" | "evening";

export type FlowerStockItem = {
  id: string;
  name: L;
  unit: L;
  qty: number;
  min: number;
  max: number;
};

export type FloristOrder = {
  id: string;
  productId: string;
  customer: L;
  phone: string;
  date: string;
  time: string;
  slot: SlotId;
  venue: L;
  ribbon: L;
  stage: OrderStage;
  slipStatus: SlipStatus;
  slipRef: string;
  slipTime: string;
  stockDeducted: boolean;
  uses: { stockId: string; qty: number }[];
};

export type FloristDashState = {
  orders: FloristOrder[];
  stock: FlowerStockItem[];
};

export const STAGE_ORDER: OrderStage[] = ["received", "arranging", "delivering", "proof_sent"];

export const FD_COPY = {
  title: l("แดชบอร์ดร้านดอกไม้และรอบจัดส่ง", "Florist Operations Dashboard", "花店与配送后台看板"),
  tabToday: l("วันนี้", "Today", "今日"),
  tabOrders: l("รอบจัดส่ง", "Orders", "配送单"),
  tabSlips: l("ตรวจสลิป", "Slips", "核对水单"),
  tabStock: l("สต็อกดอกไม้", "Stock", "花材库存"),
  tabCalendar: l("ปฏิทิน", "Calendar", "日历"),
  kpiTodayOrders: l("ออเดอร์ส่งวันนี้", "Today's deliveries", "今日配送单"),
  kpiPendingSlips: l("สลิปรอตรวจ", "Slips to review", "待核对水单"),
  kpiRevenue: l("ยอดยืนยันแล้ว", "Approved revenue", "已确认营收"),
  kpiLowStock: l("ดอกไม้ใกล้หมด", "Low-stock stems", "低库存花材"),
  kpiTodayNote: l("รายการทั้งหมดประจำวัน", "Scheduled for today", "当日全部订单"),
  kpiPendingNote: l("กดอนุมัติหรือตีกลับ", "Needs verification", "等待通过或退回"),
  kpiRevenueNote: l("นับเฉพาะสลิปที่ผ่าน", "Approved slips only", "仅计入已通过水单"),
  kpiLowStockNote: l("ต่ำกว่าเกณฑ์ขั้นต่ำ", "Below reorder level", "低于安全库存"),
  todoTitle: l("สิ่งที่ต้องทำตอนนี้", "Action Queue", "今日待办"),
  todoNote: l("เรียงตามความเร่งด่วนเพื่อให้เจ้าของร้านตัดสินใจได้ทันที", "Prioritized for quick morning dispatch", "按紧急程度排序，便于快速处理"),
  todoEmpty: l("งานเร่งด่วนครบแล้ว พร้อมดูแลลูกค้าหน้าร้าน", "All urgent tasks are clear for now.", "紧急事项已全部处理完毕。"),
  btnApproveSlip: l("อนุมัติสลิป", "Approve", "通过水单"),
  btnRejectSlip: l("ตีกลับ", "Reject", "退回"),
  btnAdvance: l("เลื่อนขั้น", "Advance", "推进进度"),
  btnRestock20: l("เติม +20", "Restock +20", "补货 +20"),
  btnRestock50: l("เติม +50", "Restock +50", "补货 +50"),
  btnDone: l("เสร็จสิ้น", "Completed", "已完成"),
  btnOpenTab: l("เปิดแท็บ", "Open", "查看"),
  chartSlotTitle: l("ช่วงเวลาไหนต้องส่งงานมากที่สุดวันนี้?", "Which delivery slot is busiest today?", "今日哪个配送时段最繁忙？"),
  chartCatTitle: l("หมวดสินค้าไหนทำรายได้สูงสุด?", "Which category drives the most revenue?", "哪个商品分类营收最高？"),
  ordersTitle: l("คิวออเดอร์เรียงตามเวลาส่งและสถานที่", "Dispatch Queue by Time & Venue", "按时间与地点排序的配送队列"),
  ordersNote: l("เมื่อเลื่อนจากรับออเดอร์เป็นกำลังจัด ระบบจะตัดสต็อกดอกไม้อัตโนมัติ", "Moving from Received to Arranging automatically deducts flower stock.", "从已接单推进到制作中时会自动扣减花材库存。"),
  filterVenueLabel: l("ค้นหาหรือกรองตามสถานะ / สถานที่", "Filter by stage or venue", "按状态或地点筛选"),
  filterAll: l("ทั้งหมด", "All orders", "全部订单"),
  ribbonLabel: l("ป้ายข้อความ", "Ribbon", "礼带"),
  stockDeductedTag: l("ตัดสต็อกแล้ว", "Stock deducted", "已扣库存"),
  stockPendingTag: l("รอเริ่มจัด", "Not yet deducted", "待扣库存"),
  slipsTitle: l("สลิปโอนเงินตัวอย่างรอตรวจสอบ", "Simulated Payment Slips", "模拟付款水单核对"),
  slipsNote: l("แสดงกล่องจำลองเพื่อสาธิตการกดผ่านหรือตีกลับ ไม่มีชื่อหรือเลขบัญชีธนาคารจริง", "Placeholder boxes only for demo review — no real bank names or account numbers.", "仅作演示占位框，不包含任何真实银行名称或账号。"),
  slipBoxTitle: l("หลักฐานชำระเงิน (จำลอง)", "Payment Slip (Mock)", "付款凭证（模拟）"),
  slipRefLabel: l("รหัสอ้างอิง", "Ref", "参考编号"),
  slipAmountLabel: l("ยอดเงิน", "Amount", "金额"),
  slipSenderLabel: l("ผู้โอน (สมมติ)", "Sender (fictional)", "付款人（虚构）"),
  slipTimeLabel: l("เวลาบันทึก", "Recorded", "记录时间"),
  stockTitle: l("สต็อกดอกไม้สดและใบประดับ", "Cut Flower & Foliage Stock", "鲜花与叶材库存"),
  stockNote: l("ตัดอัตโนมัติเมื่อออเดอร์เริ่มจัด กดเติมสต็อกเพื่ออัปเดตตัวเลขทันที", "Deducted automatically when arranging starts. Click to restock.", "订单开始制作时自动扣减，点击按钮即可实时补货。"),
  stockUsedBy: l("ใช้ในงานค้าง", "In open orders", "待用订单数"),
  stockLow: l("ใกล้หมด", "Low", "偏低"),
  stockOk: l("เพียงพอ", "OK", "充足"),
  calTitle: l("ปฏิทินงานจัดส่งรายวัน", "Delivery Calendar", "配送日程日历"),
  calNote: l("เลือกวันที่เพื่อดูรายการจัดส่งของวันนั้น", "Pick a date to view all scheduled deliveries.", "选择日期查看当日全部配送单。"),
  calEmpty: l("ไม่มีรายการจัดส่งในวันที่เลือก", "No deliveries scheduled for this day.", "所选日期暂无配送单。"),
  selectedDate: l("รายการวันที่", "Deliveries on", "配送日期："),
  stageNames: {
    received: l("รับออเดอร์", "Received", "已接单"),
    arranging: l("กำลังจัด", "Arranging", "制作中"),
    delivering: l("กำลังส่ง", "Delivering", "配送中"),
    proof_sent: l("ส่งรูปยืนยัน", "Proof sent", "已发实拍"),
  } as Record<OrderStage, L>,
  slipNames: {
    pending: l("รอตรวจ", "Pending", "待核对"),
    approved: l("ผ่านแล้ว", "Approved", "已通过"),
    rejected: l("ตีกลับ", "Rejected", "已退回"),
  } as Record<SlipStatus, L>,
  slotNames: {
    morning: l("รอบเช้า", "Morning", "上午档"),
    afternoon: l("รอบบ่าย", "Afternoon", "下午档"),
    evening: l("รอบเย็น", "Evening", "晚间档"),
  } as Record<SlotId, L>,
  catNames: {
    wreath: l("พวงหรีด", "Wreaths", "花圈"),
    bouquet: l("ช่อดอกไม้", "Bouquets", "花束"),
    basket: l("กระเช้า / แจกัน", "Baskets & Vases", "花篮与花瓶"),
    garland: l("มาลัย / งานพิธี", "Garlands & Stands", "花环与花架"),
  } as Record<string, L>,
  peakSlotPrefix: l("ช่วงที่งานแน่นที่สุด:", "Peak slot:", "最忙时段："),
  topCatPrefix: l("หมวดรายได้สูงสุด:", "Top category:", "最高营收分类："),
  ordersUnit: l("งาน", "orders", "单"),
  noRevenueYet: l("ยังไม่มีรายการที่อนุมัติสลิป", "No approved slips yet", "暂无已通过水单"),
};

export function productOf(productId: string) {
  return FLORIST_PRODUCTS.find((p) => p.id === productId) ?? FLORIST_PRODUCTS[0];
}

export function seedFloristDash(today: string): FloristDashState {
  const stock: FlowerStockItem[] = [
    { id: "chrys", name: l("เบญจมาศขาว", "White Chrysanthemum", "白菊"), unit: l("ก้าน", "stems", "枝"), qty: 24, min: 30, max: 120 },
    { id: "lily", name: l("ลิลลี่ขาว", "White Lily", "白百合"), unit: l("ก้าน", "stems", "枝"), qty: 18, min: 20, max: 80 },
    { id: "rose", name: l("กุหลาบพีช", "Peach Rose", "蜜桃玫瑰"), unit: l("ก้าน", "stems", "枝"), qty: 55, min: 25, max: 120 },
    { id: "orchid", name: l("กล้วยไม้ฟาแลนนอปซิส", "Phalaenopsis Orchid", "蝴蝶兰"), unit: l("ช่อ", "spikes", "支"), qty: 12, min: 15, max: 60 },
    { id: "tulip", name: l("ทิวลิปพาสเทล", "Pastel Tulip", "粉彩郁金香"), unit: l("ก้าน", "stems", "枝"), qty: 42, min: 20, max: 80 },
    { id: "euca", name: l("ใบยูคาลิปตัส", "Eucalyptus Foliage", "尤加利叶"), unit: l("กำ", "bunches", "束"), qty: 14, min: 12, max: 50 },
    { id: "jasmine", name: l("ดอกมะลิสด", "Fresh Jasmine", "鲜茉莉"), unit: l("ถุง", "packs", "袋"), qty: 9, min: 10, max: 40 },
  ];

  const orders: FloristOrder[] = [
    {
      id: "ML-2401", productId: "fl-01", customer: l("คุณปรีชา สมมติ", "Preecha (Demo)", "普里查（示例）"), phone: "081-000-0112",
      date: today, time: "10:00", slot: "morning", venue: l("วัดจันทร์เพ็ญ ศาลา 5 (สมมติ)", "Moon Temple Hall 5 (Demo)", "月寺 5 号厅（示例）"),
      ribbon: l("ด้วยความอาลัย ครอบครัวศิริกุล", "With sympathy, Sirikul Family", "谨致哀思 希里库家族"),
      stage: "arranging", slipStatus: "approved", slipRef: "SLIP-DEMO-01", slipTime: "08:12", stockDeducted: true,
      uses: [{ stockId: "chrys", qty: 16 }, { stockId: "lily", qty: 6 }, { stockId: "euca", qty: 2 }],
    },
    {
      id: "ML-2402", productId: "fl-04", customer: l("คุณนภา ตัวอย่าง", "Napa (Demo)", "娜帕（示例）"), phone: "082-000-0244",
      date: today, time: "11:00", slot: "morning", venue: l("อาคารมณีธารา ชั้น 8 (สมมติ)", "Manee Tower Fl.8 (Demo)", "玛尼大厦 8 楼（示例）"),
      ribbon: l("สุขสันต์วันเกิด ขอให้มีความสุข", "Happy Birthday, warm wishes", "生日快乐 万事顺遂"),
      stage: "received", slipStatus: "pending", slipRef: "SLIP-DEMO-02", slipTime: "08:45", stockDeducted: false,
      uses: [{ stockId: "rose", qty: 15 }, { stockId: "euca", qty: 1 }],
    },
    {
      id: "ML-2403", productId: "fl-03", customer: l("คุณสุวัฒน์ จำลอง", "Suwat (Demo)", "素瓦（示例）"), phone: "089-000-0318",
      date: today, time: "14:00", slot: "afternoon", venue: l("วัดไทรงาม ศาลา 2 (สมมติ)", "Banyan Temple Hall 2 (Demo)", "榕树寺 2 号厅（示例）"),
      ribbon: l("อาลัยรักจากทีมงานสมมติ", "In loving memory, Demo Team", "深切悼念 示例团队"),
      stage: "received", slipStatus: "pending", slipRef: "SLIP-DEMO-03", slipTime: "09:10", stockDeducted: false,
      uses: [{ stockId: "jasmine", qty: 2 }],
    },
    {
      id: "ML-2404", productId: "fl-08", customer: l("บริษัท อรุณจำลอง", "Arun Demo Co.", "阿伦示例公司"), phone: "084-000-0420",
      date: today, time: "14:30", slot: "afternoon", venue: l("สำนักงานซอยเมฆา 3 (สมมติ)", "Cloud Lane Office 3 (Demo)", "云巷办公楼 3 号（示例）"),
      ribbon: l("ยินดีเปิดสาขาใหม่", "Grand Opening Congratulations", "恭贺新店开业"),
      stage: "delivering", slipStatus: "approved", slipRef: "SLIP-DEMO-04", slipTime: "07:55", stockDeducted: true,
      uses: [{ stockId: "orchid", qty: 2 }],
    },
    {
      id: "ML-2405", productId: "fl-10", customer: l("คุณเมธาวี สมมติ", "Methawee (Demo)", "梅塔薇（示例）"), phone: "086-000-0591",
      date: today, time: "17:30", slot: "evening", venue: l("วัดจันทร์เพ็ญ ศาลา 1 (สมมติ)", "Moon Temple Hall 1 (Demo)", "月寺 1 号厅（示例）"),
      ribbon: l("ขอแสดงความยินดีอย่างยิ่ง", "Warmest Congratulations", "谨致热烈祝贺"),
      stage: "received", slipStatus: "approved", slipRef: "SLIP-DEMO-05", slipTime: "09:20", stockDeducted: false,
      uses: [{ stockId: "rose", qty: 12 }, { stockId: "lily", qty: 8 }, { stockId: "euca", qty: 3 }],
    },
    {
      id: "ML-2406", productId: "fl-09", customer: l("คุณรัตนา ตัวอย่าง", "Rattana (Demo)", "拉塔娜（示例）"), phone: "083-000-0670",
      date: today, time: "18:00", slot: "evening", venue: l("บ้านสวนริมคลอง (สมมติ)", "Canal Garden Home (Demo)", "河畔花园宅（示例）"),
      ribbon: l("ด้วยความเคารพและขอบคุณ", "With respect and thanks", "谨致敬意与感谢"),
      stage: "proof_sent", slipStatus: "approved", slipRef: "SLIP-DEMO-06", slipTime: "07:30", stockDeducted: true,
      uses: [{ stockId: "jasmine", qty: 3 }],
    },
    {
      id: "ML-2407", productId: "fl-01", customer: l("คุณกิตติ สมมติ", "Kitti (Demo)", "吉蒂（示例）"), phone: "085-000-0712",
      date: addDays(today, 1), time: "10:30", slot: "morning", venue: l("วัดอรุณจำลอง ศาลา 4 (สมมติ)", "Dawn Temple Hall 4 (Demo)", "黎明寺 4 号厅（示例）"),
      ribbon: l("ด้วยความอาลัยจากฝ่ายบริหาร", "With deepest sympathy", "谨致深切哀思"),
      stage: "received", slipStatus: "pending", slipRef: "SLIP-DEMO-07", slipTime: "09:42", stockDeducted: false,
      uses: [{ stockId: "chrys", qty: 14 }, { stockId: "lily", qty: 5 }],
    },
    {
      id: "ML-2408", productId: "fl-06", customer: l("คุณพิมพ์ชนก ตัวอย่าง", "Pimchanok (Demo)", "萍查诺（示例）"), phone: "087-000-0899",
      date: addDays(today, 2), time: "13:30", slot: "afternoon", venue: l("สตูดิโอซอยดอกไม้ (สมมติ)", "Petal Lane Studio (Demo)", "花瓣巷工作室（示例）"),
      ribbon: l("ขอบคุณสำหรับทุกความช่วยเหลือ", "Thank you for everything", "感谢一路相助"),
      stage: "received", slipStatus: "approved", slipRef: "SLIP-DEMO-08", slipTime: "09:50", stockDeducted: false,
      uses: [{ stockId: "tulip", qty: 12 }],
    },
    {
      id: "ML-2409", productId: "fl-05", customer: l("คุณธนวัฒน์ สมมติ", "Thanawat (Demo)", "塔纳瓦（示例）"), phone: "088-000-0915",
      date: addDays(today, 3), time: "16:30", slot: "evening", venue: l("วัดไทรงาม ศาลา 7 (สมมติ)", "Banyan Temple Hall 7 (Demo)", "榕树寺 7 号厅（示例）"),
      ribbon: l("ระลึกถึงเสมอ", "Always remembered", "永远怀念"),
      stage: "received", slipStatus: "approved", slipRef: "SLIP-DEMO-09", slipTime: "09:55", stockDeducted: false,
      uses: [{ stockId: "lily", qty: 10 }, { stockId: "euca", qty: 2 }],
    },
  ];

  return { orders, stock };
}
