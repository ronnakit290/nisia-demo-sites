import { addDays, parseISODate } from "@/lib/datetime";
import { l, type L } from "@/lib/i18n";
import { REST_DISHES, REST_ZONES } from "../content";

export type TableStatus = "free" | "reserved" | "occupied" | "cleaning";
export type KitchenStatus = "pending" | "cooking" | "ready" | "served";
export type ResStatus = "waiting" | "seated";

export type DiningTable = {
  id: string;
  code: string;
  zone: string;
  seats: number;
  status: TableStatus;
  guest?: L;
  party?: number;
};

export type ReservationItem = {
  id: string;
  name: L;
  phone: string;
  date: string;
  time: string;
  party: number;
  zone: string;
  status: ResStatus;
  tableId?: string;
};

export type KitchenTicket = {
  id: string;
  tableCode: string;
  dishId: string;
  qty: number;
  note?: L;
  orderedAt: string;
  status: KitchenStatus;
};

export type DishSaleStat = {
  dishId: string;
  cost: number;
  sold: number;
};

export type IngredientItem = {
  id: string;
  name: L;
  unit: L;
  qty: number;
  min: number;
  max: number;
};

export type RestaurantDashState = {
  tables: DiningTable[];
  reservations: ReservationItem[];
  tickets: KitchenTicket[];
  sales: DishSaleStat[];
  ingredients: IngredientItem[];
};

export const TABLE_CYCLE: TableStatus[] = ["free", "reserved", "occupied", "cleaning"];
export const KITCHEN_STAGES: KitchenStatus[] = ["pending", "cooking", "ready", "served"];

export const RD_COPY = {
  title: l("แดชบอร์ดจัดการร้านอาหาร", "Restaurant Operations Dashboard", "餐厅运营后台看板"),
  tabToday: l("วันนี้", "Today", "今日"),
  tabFloor: l("ผังโต๊ะและคิว", "Floor & Queue", "桌位与排位"),
  tabKitchen: l("ออเดอร์ครัว", "Kitchen", "后厨出餐"),
  tabInventory: l("เมนูและวัตถุดิบ", "Profit & Stock", "利润与库存"),
  tabCalendar: l("ปฏิทินจอง", "Calendar", "订座日历"),
  kpiOccupied: l("โต๊ะที่มีแขก", "Occupied tables", "在座桌数"),
  kpiWaiting: l("คิวจองรอจัดโต๊ะ", "Waiting to seat", "待排位预订"),
  kpiKitchen: l("ออเดอร์ครัวค้าง", "Active tickets", "后厨待出餐"),
  kpiLowStock: l("วัตถุดิบใกล้หมด", "Low ingredients", "低库存食材"),
  kpiProfitNote: l("กำไรเบื้องต้นวันนี้", "Est. gross profit today", "今日预估毛利"),
  todoTitle: l("สิ่งที่ต้องจัดการก่อนเปิดรอบ", "Priority Actions", "优先待办"),
  todoNote: l("กดทำรายการได้ทันทีเพื่ออัปเดตโต๊ะ ครัว และสต็อก", "Act directly to update tables, kitchen, and stock.", "直接点击操作即可实时更新桌位、后厨与库存。"),
  todoEmpty: l("หน้างานเรียบร้อยดี ไม่มีคิวเร่งด่วนค้าง", "Floor and kitchen are clear right now.", "目前前厅与后厨均无紧急待办。"),
  chartProfitTitle: l("เมนูไหนขายดีและทำกำไรสูงสุด?", "Which dishes generate the most profit?", "哪些菜品销量最高且最赚钱？"),
  chartHoursTitle: l("ช่วงเวลาไหนคนจองแน่นที่สุดวันนี้?", "Which hour has the most bookings today?", "今日哪个时段预订最集中？"),
  modeProfit: l("กำไรสุทธิ", "Gross profit", "毛利"),
  modeRevenue: l("ยอดขาย", "Revenue", "营收"),
  floorTitle: l("ผังโต๊ะอาหาร (กดเปลี่ยนสถานะ)", "Dining Room Floor Plan", "餐厅桌位图（点击改状态）"),
  floorNote: l("กดที่โต๊ะเพื่อวนสถานะ ว่าง, จอง, มีแขก, กำลังเก็บ", "Tap any table to cycle status or assign a waiting guest.", "点击桌位可循环切换状态，或将预订安排入座。"),
  queueTitle: l("คิวจองรอจัดลงโต๊ะ", "Waiting Reservation Queue", "待安排桌位的预订"),
  queueNote: l("เลือกโต๊ะว่างด้วยช่องค้นหาแล้วกดจัดลงโต๊ะ", "Pick an open table from the searchable list to seat guests.", "从可搜索列表中选择空桌并安排入座。"),
  filterZoneLabel: l("กรองโซนที่นั่ง", "Filter zone", "筛选区域"),
  allZones: l("ทุกโซน", "All zones", "全部区域"),
  pickTableLabel: l("เลือกโต๊ะว่าง", "Assign table", "选择空桌"),
  btnSeat: l("จัดลงโต๊ะ", "Seat guest", "安排入座"),
  btnCycleTable: l("เปลี่ยนสถานะ", "Cycle", "切换状态"),
  noOpenTable: l("ไม่มีโต๊ะว่างพอรองรับ", "No matching open table", "暂无合适空桌"),
  seatedTag: l("จัดโต๊ะแล้ว", "Seated", "已入座"),
  kitchenTitle: l("จอคิวออเดอร์ในครัว", "Kitchen Display Board", "后厨出餐看板"),
  kitchenNote: l("เลื่อนสถานะจากรอคิวไปกำลังปรุง พร้อมเสิร์ฟ และเสิร์ฟแล้ว", "Advance each ticket from pending through served.", "将每份点单从待处理推进到已上菜。"),
  btnAdvance: l("เลื่อนขั้น", "Advance", "推进"),
  btnServed: l("เสิร์ฟแล้ว", "Served", "已上菜"),
  profitTitle: l("วิเคราะห์ยอดขายและกำไรต่อเมนู", "Dish Revenue & Margin Breakdown", "菜品营收与毛利明细"),
  profitNote: l("คำนวณจาก (ราคาขาย - ต้นทุนสมมติ) × จำนวนที่ขายได้", "Calculated from (price - fictional cost) × units sold.", "按（售价 - 虚构成本）× 销量计算。"),
  stockTitle: l("วัตถุดิบใกล้หมดและจุดเติมสต็อก", "Kitchen Ingredient Stock", "厨房食材库存"),
  stockNote: l("เติมสต็อกได้ทันทีเพื่อให้ครัวเปิดรอบถัดไปได้ไม่สะดุด", "Restock items below par level in one tap.", "一键补足低于安全库存的食材。"),
  btnRestock10: l("เติม +10", "Add +10", "补货 +10"),
  btnRestock25: l("เติม +25", "Add +25", "补货 +25"),
  colDish: l("เมนู", "Dish", "菜品"),
  colSold: l("ขายได้", "Sold", "销量"),
  colMargin: l("กำไร/จาน", "Margin/unit", "单份毛利"),
  colProfit: l("กำไรรวม", "Total profit", "总毛利"),
  lowTag: l("ใกล้หมด", "Low", "偏低"),
  okTag: l("พอใช้", "OK", "充足"),
  calTitle: l("ปฏิทินการจองรายวัน", "Reservation Calendar", "预订日历"),
  calNote: l("ปิดทุกวันจันทร์ เลือกวันเพื่อดูรายชื่อแขกที่จอง", "Closed Mondays. Pick a date to inspect reservations.", "每周一店休，点击日期查看当日预订列表。"),
  calClosed: l("วันจันทร์ร้านปิดให้บริการ", "Restaurant closed on Mondays.", "周一店休，不接待预订。"),
  calEmpty: l("ไม่มีรายการจองในวันที่เลือก", "No reservations for this date.", "当日暂无预订。"),
  calSelected: l("คิวจองวันที่", "Reservations on", "预订日期："),
  seatsUnit: l("ที่นั่ง", "seats", "座"),
  guestsUnit: l("ท่าน", "guests", "位"),
  topProfitPrefix: l("ทำกำไรสูงสุด:", "Top earner:", "最高毛利："),
  peakHourPrefix: l("รอบที่แน่นที่สุด:", "Peak hour:", "最忙时段："),
  tableLabel: l("โต๊ะ", "Table", "桌号"),
  tableStatus: {
    free: l("ว่าง", "Free", "空闲"),
    reserved: l("จองแล้ว", "Reserved", "已预订"),
    occupied: l("มีแขก", "Occupied", "用餐中"),
    cleaning: l("กำลังเก็บ", "Cleaning", "清理中"),
  } as Record<TableStatus, L>,
  kitchenStatus: {
    pending: l("รอคิว", "Pending", "待制作"),
    cooking: l("กำลังปรุง", "Cooking", "烹制中"),
    ready: l("พร้อมเสิร์ฟ", "Ready", "待上菜"),
    served: l("เสิร์ฟแล้ว", "Served", "已上菜"),
  } as Record<KitchenStatus, L>,
  zoneName(zoneId: string) {
    return REST_ZONES.find((z) => z.value === zoneId)?.label ?? l(zoneId, zoneId, zoneId);
  },
};

export function dishOf(dishId: string) {
  return REST_DISHES.find((d) => d.id === dishId) ?? REST_DISHES[0];
}

export function seedRestaurantDash(today: string): RestaurantDashState {
  const nextOpen = (offset: number) => {
    const d = addDays(today, offset);
    return parseISODate(d).getDay() === 1 ? addDays(d, 1) : d;
  };

  return {
    tables: [
      { id: "t1", code: "T01", zone: "main", seats: 2, status: "occupied", guest: l("คุณอารี (สมมติ)", "Aree (Demo)", "阿里（示例）"), party: 2 },
      { id: "t2", code: "T02", zone: "main", seats: 4, status: "occupied", guest: l("ครอบครัวสมคิด", "Somkid Family", "颂基一家"), party: 4 },
      { id: "t3", code: "T03", zone: "main", seats: 4, status: "free" },
      { id: "t4", code: "T04", zone: "main", seats: 6, status: "reserved", guest: l("คุณกมล (สมมติ)", "Kamon (Demo)", "卡蒙（示例）"), party: 5 },
      { id: "t5", code: "T05", zone: "garden", seats: 4, status: "free" },
      { id: "t6", code: "T06", zone: "garden", seats: 4, status: "cleaning" },
      { id: "t7", code: "T07", zone: "garden", seats: 2, status: "occupied", guest: l("คุณพิมพ์ (สมมติ)", "Pim (Demo)", "萍（示例）"), party: 2 },
      { id: "t8", code: "T08", zone: "counter", seats: 2, status: "free" },
      { id: "t9", code: "T09", zone: "counter", seats: 2, status: "occupied", guest: l("คุณเอก (สมมติ)", "Ek (Demo)", "艾克（示例）"), party: 1 },
      { id: "t10", code: "T10", zone: "private", seats: 10, status: "free" },
    ],
    reservations: [
      { id: "R-101", name: l("คุณวรัญญา สมมติ", "Waranya (Demo)", "瓦兰雅（示例）"), phone: "081-000-0201", date: today, time: "18:00", party: 4, zone: "main", status: "waiting" },
      { id: "R-102", name: l("คุณนันทภพ ตัวอย่าง", "Nanthaphop (Demo)", "南塔波（示例）"), phone: "082-000-0311", date: today, time: "18:30", party: 2, zone: "counter", status: "waiting" },
      { id: "R-103", name: l("คุณลลิตา จำลอง", "Lalita (Demo)", "拉丽塔（示例）"), phone: "086-000-0422", date: today, time: "19:00", party: 8, zone: "private", status: "waiting" },
      { id: "R-104", name: l("คุณสุพจน์ สมมติ", "Supot (Demo)", "素波（示例）"), phone: "089-000-0510", date: today, time: "12:00", party: 4, zone: "garden", status: "seated", tableId: "t2" },
      { id: "R-105", name: l("คุณเกศินี ตัวอย่าง", "Kesinee (Demo)", "凯西妮（示例）"), phone: "083-000-0688", date: today, time: "19:00", party: 4, zone: "garden", status: "waiting" },
      { id: "R-106", name: l("คุณธีระ สมมติ", "Theera (Demo)", "提拉（示例）"), phone: "085-000-0731", date: nextOpen(1), time: "18:30", party: 6, zone: "private", status: "waiting" },
      { id: "R-107", name: l("คุณชนาภา จำลอง", "Chanapa (Demo)", "查纳帕（示例）"), phone: "084-000-0814", date: nextOpen(2), time: "12:30", party: 4, zone: "main", status: "waiting" },
      { id: "R-108", name: l("คุณปกรณ์ สมมติ", "Pakorn (Demo)", "帕空（示例）"), phone: "087-000-0945", date: nextOpen(3), time: "19:30", party: 2, zone: "garden", status: "waiting" },
    ],
    tickets: [
      { id: "K-01", tableCode: "T01", dishId: "rs-04", qty: 1, orderedAt: "17:42", status: "cooking", note: l("เผ็ดน้อย", "Less spicy", "微辣") },
      { id: "K-02", tableCode: "T02", dishId: "rs-05", qty: 2, orderedAt: "17:45", status: "pending" },
      { id: "K-03", tableCode: "T02", dishId: "rs-07", qty: 1, orderedAt: "17:46", status: "ready", note: l("เสิร์ฟคู่ข้าวกล้อง", "Serve with brown rice", "配糙米饭") },
      { id: "K-04", tableCode: "T07", dishId: "rs-10", qty: 2, orderedAt: "17:50", status: "pending" },
      { id: "K-05", tableCode: "T09", dishId: "rs-06", qty: 1, orderedAt: "17:38", status: "cooking" },
      { id: "K-06", tableCode: "T01", dishId: "rs-03", qty: 1, orderedAt: "17:30", status: "served" },
    ],
    sales: [
      { dishId: "rs-04", cost: 185, sold: 14 },
      { dishId: "rs-05", cost: 340, sold: 9 },
      { dishId: "rs-07", cost: 130, sold: 18 },
      { dishId: "rs-06", cost: 95, sold: 16 },
      { dishId: "rs-10", cost: 68, sold: 21 },
      { dishId: "rs-03", cost: 120, sold: 12 },
    ],
    ingredients: [
      { id: "leaf", name: l("ใบตองอ่อน", "Young Banana Leaf", "嫩蕉叶"), unit: l("กิโล", "kg", "公斤"), qty: 3, min: 5, max: 20 },
      { id: "bass", name: l("ปลากะพงสด", "Fresh Sea Bass", "鲜海鲈鱼"), unit: l("ตัว", "pcs", "条"), qty: 4, min: 6, max: 24 },
      { id: "prawn", name: l("กุ้งแม่น้ำ", "River Prawn", "河虾"), unit: l("กิโล", "kg", "公斤"), qty: 5, min: 4, max: 18 },
      { id: "curry", name: l("พริกแกงเขียวหวาน", "Green Curry Paste", "绿咖喱酱"), unit: l("กิโล", "kg", "公斤"), qty: 2, min: 3, max: 12 },
      { id: "coconut", name: l("หัวกะทิคั้นสด", "Fresh Coconut Cream", "鲜榨椰浆"), unit: l("ลิตร", "L", "升"), qty: 10, min: 6, max: 25 },
      { id: "mango", name: l("มะม่วงน้ำดอกไม้", "Nam Dok Mai Mango", "水仙芒"), unit: l("ลูก", "pcs", "个"), qty: 8, min: 10, max: 40 },
    ],
  };
}
