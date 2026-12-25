import { l, type L } from "@/lib/i18n";
import { addDays } from "@/lib/datetime";
import { DISTRICT_LABELS, PROPERTIES, TYPE_LABELS, type DistrictId, type PropertyListing, type PropertyType } from "../content";

export type ListingStatus = "available" | "reserved" | "sold";
export type LeadStage = "new" | "viewing" | "negotiating" | "closed";
export type ViewingStatus = "scheduled" | "confirmed" | "done" | "cancelled";

export type BuyerLead = {
  id: string;
  name: L;
  phone: string;
  budgetMin: number;
  budgetMax: number;
  district: DistrictId;
  preferredType: PropertyType;
  stage: LeadStage;
};

export type ViewingItem = {
  id: string;
  propertyId: string;
  leadId: string;
  date: string;
  time: string;
  status: ViewingStatus;
};

export type PropertyDashState = {
  listingStatus: Record<string, ListingStatus>;
  daysOnMarket: Record<string, number>;
  boostedIds: string[];
  leads: BuyerLead[];
  viewings: ViewingItem[];
};

export const LEAD_STAGES: LeadStage[] = ["new", "viewing", "negotiating", "closed"];

export const STAGE_LABEL: Record<LeadStage, L> = {
  new: l("ติดต่อใหม่", "New lead", "新线索"),
  viewing: l("นัดชมแล้ว", "Viewing", "已约看"),
  negotiating: l("ต่อรองราคา", "Negotiating", "议价中"),
  closed: l("ปิดการขาย", "Closed", "已成交"),
};

export const LISTING_STATUS_LABEL: Record<ListingStatus, L> = {
  available: l("พร้อมขาย", "Available", "在售"),
  reserved: l("ติดจอง", "Reserved", "已预订"),
  sold: l("ขายแล้ว", "Sold", "已售出"),
};

export const LISTING_STATUS_NEXT: Record<ListingStatus, ListingStatus> = {
  available: "reserved",
  reserved: "sold",
  sold: "available",
};

export const VIEWING_STATUS_LABEL: Record<ViewingStatus, L> = {
  scheduled: l("รอยืนยัน", "Scheduled", "待确认"),
  confirmed: l("ยืนยันแล้ว", "Confirmed", "已确认"),
  done: l("ชมแล้ว", "Completed", "已带看"),
  cancelled: l("ยกเลิก", "Cancelled", "已取消"),
};

export const getProp = (id: string) => PROPERTIES.find((p) => p.id === id) ?? PROPERTIES[0];

export function seedPropertyDash(today: string): PropertyDashState {
  const listingStatus: Record<string, ListingStatus> = {};
  const daysOnMarket: Record<string, number> = {
    "sp-101": 12,
    "sp-102": 5,
    "sp-103": 42,
    "sp-104": 19,
    "sp-105": 7,
    "sp-106": 38,
    "sp-107": 16,
    "sp-108": 54,
    "sp-109": 4,
    "sp-110": 33,
  };
  PROPERTIES.forEach((p) => {
    listingStatus[p.id] = p.id === "sp-106" ? "reserved" : "available";
  });

  return {
    listingStatus,
    daysOnMarket,
    boostedIds: [],
    leads: [
      { id: "LD-1", name: l("อรุณ รักษ์ดี", "Arun Rakdee", "阿伦·拉迪"), phone: "081-000-2101", budgetMin: 4500000, budgetMax: 6500000, district: "hang-dong", preferredType: "house", stage: "negotiating" },
      { id: "LD-2", name: l("ซาร่าห์ เฉิน", "Sarah Chen", "陈莎拉"), phone: "082-000-2102", budgetMin: 2500000, budgetMax: 5500000, district: "nimman-west", preferredType: "condo", stage: "viewing" },
      { id: "LD-3", name: l("ภาคิน เจริญทรัพย์", "Phakin Jaroensap", "帕金·查伦萨"), phone: "083-000-2103", budgetMin: 1500000, budgetMax: 4200000, district: "mae-rim", preferredType: "land", stage: "new" },
      { id: "LD-4", name: l("ณิชา วงศ์สวัสดิ์", "Nicha Wongsawat", "妮查·翁萨瓦"), phone: "084-000-2104", budgetMin: 2400000, budgetMax: 3600000, district: "sansai", preferredType: "townhouse", stage: "viewing" },
      { id: "LD-5", name: l("มาร์ค ทอมป์สัน", "Mark Thompson", "马克·汤普森"), phone: "085-000-2105", budgetMin: 12000000, budgetMax: 18000000, district: "hang-dong", preferredType: "house", stage: "negotiating" },
      { id: "LD-6", name: l("ปิยะดา ใจงาม", "Piyada Jaingam", "皮亚达·贾甘"), phone: "086-000-2106", budgetMin: 3000000, budgetMax: 4500000, district: "sansai", preferredType: "house", stage: "new" },
      { id: "LD-7", name: l("เหว่ยหมิง ลั่ว", "Weiming Luo", "罗伟明"), phone: "087-000-2107", budgetMin: 1200000, budgetMax: 2200000, district: "saraphi", preferredType: "land", stage: "closed" },
    ],
    viewings: [
      { id: "VW-1", propertyId: "sp-101", leadId: "LD-1", date: today, time: "10:30", status: "confirmed" },
      { id: "VW-2", propertyId: "sp-102", leadId: "LD-2", date: today, time: "14:00", status: "scheduled" },
      { id: "VW-3", propertyId: "sp-103", leadId: "LD-4", date: addDays(today, 1), time: "11:00", status: "scheduled" },
      { id: "VW-4", propertyId: "sp-110", leadId: "LD-5", date: addDays(today, 2), time: "15:00", status: "confirmed" },
      { id: "VW-5", propertyId: "sp-104", leadId: "LD-3", date: addDays(today, 3), time: "09:30", status: "scheduled" },
      { id: "VW-6", propertyId: "sp-109", leadId: "LD-6", date: addDays(today, 5), time: "13:30", status: "scheduled" },
      { id: "VW-7", propertyId: "sp-108", leadId: "LD-7", date: addDays(today, -1), time: "10:00", status: "done" },
    ],
  };
}

export type MatchResult = {
  property: PropertyListing;
  score: number;
  budgetOk: boolean;
  districtOk: boolean;
  typeOk: boolean;
};

export function matchPropertiesForLead(lead: BuyerLead, listingStatus: Record<string, ListingStatus>): MatchResult[] {
  return PROPERTIES.filter((p) => listingStatus[p.id] !== "sold")
    .map((p) => {
      const budgetOk = p.price >= lead.budgetMin * 0.85 && p.price <= lead.budgetMax * 1.1;
      const districtOk = p.district === lead.district;
      const typeOk = p.type === lead.preferredType;
      const score = (budgetOk ? 1 : 0) + (districtOk ? 1 : 0) + (typeOk ? 1 : 0);
      return { property: p, score, budgetOk, districtOk, typeOk };
    })
    .filter((m) => m.score >= 1)
    .sort((a, b) => b.score - a.score || a.property.price - b.property.price);
}

export const PDT = {
  title: l("จัดการงานขายอสังหาหลังบ้าน", "Property CRM & Listings", "房产销售与房源后台"),
  tabToday: l("วันนี้", "Today", "今日概览"),
  tabPipeline: l("ผู้สนใจ", "Pipeline", "客户跟进"),
  tabListings: l("ทรัพย์ & จับคู่", "Listings & Match", "房源与匹配"),
  tabCalendar: l("นัดชมบ้าน", "Viewings", "看房日历"),
  kpiActive: l("ทรัพย์พร้อมขาย", "Active listings", "在售房源"),
  kpiLeads: l("ผู้สนใจที่ติดตาม", "Open leads", "跟进客户"),
  kpiValue: l("มูลค่า Pipeline", "Pipeline value", "跟进总预算"),
  kpiViewings: l("นัดชมวันนี้", "Viewings today", "今日看房"),
  kpiStale: l("ค้างนานเกิน 30 วัน", "Stale (>30 days)", "滞留超 30 天"),
  unitItem: l("รายการ", "items", "套"),
  unitLead: l("ราย", "leads", "位"),
  todayViewTitle: l("นัดชมบ้านวันนี้", "Today's Viewings", "今日看房安排"),
  todayViewNote: l("ยืนยันหรือบันทึกผลการเข้าชมได้ทันที", "Confirm appointments or mark completed visits.", "确认预约或标记已带看完成。"),
  noViewToday: l("ไม่มีนัดชมในวันนี้", "No viewings scheduled today.", "今日无看房预约。"),
  staleTitle: l("ประกาศค้างนาน (>30 วัน)", "Stale Listings (>30 days)", "滞留房源提醒（超 30 天）"),
  staleNote: l("กดดันประกาศเพื่อรีเฟรชรายการ หรือปรับเป็นติดจอง", "Boost to refresh listing visibility or mark reserved.", "一键推广刷新或更新为已预订。"),
  noStale: l("ไม่มีประกาศค้างนานที่ต้องดูแล", "No stale active listings right now.", "当前无超期滞留房源。"),
  daysUnit: l("วัน", "days", "天"),
  boostBtn: l("ดันประกาศ", "Boost", "推广刷新"),
  boostedTag: l("ดันแล้ว", "Boosted", "已推广"),
  reserveBtn: l("ตั้งติดจอง", "Reserve", "标为预订"),
  confirmBtn: l("ยืนยัน", "Confirm", "确认"),
  doneBtn: l("ชมแล้ว", "Visited", "已带看"),
  cancelBtn: l("ยกเลิก", "Cancel", "取消"),
  pipelineTitle: l("Pipeline ผู้สนใจซื้อ", "Buyer Lead Pipeline", "购房客户跟进看板"),
  pipelineNote: l("เลื่อนขั้นผู้สนใจข้ามคอลัมน์เพื่ออัปเดต KPI และกราฟทันที", "Move buyers across stages to update KPIs and charts live.", "推进客户阶段，实时更新指标与图表。"),
  filterDistrict: l("กรองทำเล", "Filter district", "筛选片区"),
  allDistricts: l("ทุกทำเล", "All districts", "全部片区"),
  prevStage: l("ย้อนขั้น", "Back", "退回"),
  nextStage: l("เลื่อนขั้น", "Advance", "推进"),
  emptyStage: l("ยังไม่มีผู้สนใจในขั้นนี้", "No buyers in this stage.", "此阶段暂无客户。"),
  matcherTitle: l("จับคู่ผู้ซื้อกับทรัพย์ที่เหมาะ", "Buyer-to-Property Matcher", "客户房源智能匹配"),
  matcherNote: l("เลือกผู้ซื้อเพื่อเทียบตามงบประมาณ ทำเล และประเภททรัพย์", "Select a buyer to score available listings by budget, district, and type.", "选择客户，按预算、片区与类型匹配在售房源。"),
  pickBuyer: l("เลือกผู้สนใจ", "Select buyer", "选择客户"),
  matchBudget: l("ตรงงบ", "Budget", "预算匹配"),
  matchDistrict: l("ตรงทำเล", "District", "片区匹配"),
  matchType: l("ตรงประเภท", "Type", "类型匹配"),
  noMatch: l("ไม่พบทรัพย์ที่ตรงเงื่อนไขผู้ซื้อรายนี้", "No matching properties available for this buyer.", "暂无符合该客户条件的在售房源。"),
  listingsTitle: l("สถานะทรัพย์ทั้งหมด (10 รายการ)", "All Property Statuses (10)", "全部房源状态（10 套）"),
  listingsNote: l("กดที่ป้ายสถานะเพื่อสลับ พร้อมขาย, ติดจอง, ขายแล้ว", "Click the status button to cycle Available, Reserved, and Sold.", "点击状态按钮可切换在售、已预订、已售出。"),
  chartStageTitle: l("ผู้สนใจกระจุกตัวอยู่ขั้นตอนไหนมากที่สุด?", "Where are most buyers sitting in the pipeline?", "客户主要集中在哪个跟进阶段？"),
  chartDistTitle: l("ทำเลไหนมีมูลค่าทรัพย์พร้อมขายสูงที่สุด?", "Which district holds the highest active value?", "哪个片区在售房源总值最高？"),
  calTitle: l("ปฏิทินนัดชมบ้าน", "Viewing Schedule Calendar", "看房预约日历"),
  calNote: l("เลือกวันที่เพื่อดูคิวเข้าชมและอัปเดตสถานะ", "Pick a date to manage scheduled property tours.", "点击日期查看当日看房安排并更新状态。"),
  calDayPrefix: l("นัดชมวันที่", "Viewings on", "当日预约："),
  calEmpty: l("ไม่มีนัดชมในวันที่เลือก", "No viewings on this date.", "该日期无看房安排。"),
  stageAnswer: (label: string, count: number) =>
    l(`มากสุดที่ขั้น "${label}" (${count} ราย)`, `Most buyers are in "${label}" (${count})`, `最多集中在“${label}”（${count} 位）`),
  distAnswer: (label: string, val: string) =>
    l(`สูงสุดคือทำเล${label} (${val})`, `Highest value is ${label} (${val})`, `最高为${label}（${val}）`),
};

export const districtName = (d: DistrictId) => DISTRICT_LABELS[d];
export const typeName = (t: PropertyType) => TYPE_LABELS[t];
