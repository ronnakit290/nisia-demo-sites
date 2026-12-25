import { l, type L } from "./i18n";

export type SiteId = "industrial" | "clinic" | "services" | "hotel" | "property" | "florist" | "restaurant";

export type Site = {
  id: SiteId;
  name: L;
  category: L;
  summary: L;
  /** Sub-pages below /[lang]/[id]. "" is the home page. */
  pages: string[];
  colors: { brand: string; brandInk: string; accent: string; bg: string; surface: string; ink: string; muted: string; line: string };
};

export const RESTAURANT_PAGES = ["", "menu", "about", "gallery", "reserve", "contact"];

const c = (brand: string, accent: string, bg: string, surface: string, ink: string, muted: string, line: string, brandInk = "#ffffff") =>
  ({ brand, brandInk, accent, bg, surface, ink, muted, line });

// All businesses below are fictional.
export const SITES: Site[] = [
  { id: "industrial", name: l("เฟืองทองเอ็นจิเนียริ่ง", "Goldcog Engineering", "金齿工程"), category: l("อุตสาหกรรม / วิศวกรรม", "Industrial / Engineering", "工业与工程"), summary: l("เว็บบริษัท แคตตาล็อกสินค้าและบริการ พร้อมขอใบเสนอราคา", "Company site, product and service catalogue, quote requests", "企业官网、产品与服务目录、在线询价"), pages: [""], colors: c("#14324a", "#f2a20c", "#f3f5f7", "#ffffff", "#101820", "#55636f", "#d8dee4") },
  { id: "clinic", name: l("ละมุนคลินิก", "Lamoon Clinic", "柔光诊所"), category: l("ความงาม / สุขภาพ", "Beauty / Health clinic", "美容健康诊所"), summary: l("บริการ รายการราคา และนัดหมายออนไลน์", "Services, price list and appointment booking", "服务项目、价目表与在线预约"), pages: [""], colors: c("#9c4a5f", "#e9b7a6", "#fdf7f5", "#ffffff", "#3a2329", "#7d666c", "#f0dcd7") },
  { id: "services", name: l("สะพานคำ แปลและที่ปรึกษา", "Wordbridge Translation & Advisory", "文桥翻译咨询"), category: l("บริการวิชาชีพ", "Professional services", "专业服务"), summary: l("บริการแปลเอกสารและที่ปรึกษา ราคาเริ่มต้น ส่งคำขอได้", "Translation and advisory services with starting prices and requests", "文件翻译与咨询服务、起步价与在线申请"), pages: [""], colors: c("#1f4d3f", "#c9a45c", "#f7f5ef", "#fffdf8", "#17221e", "#5c6a64", "#e3ddcd") },
  { id: "hotel", name: l("เรือนริมหมอก", "Mistside House", "雾畔小筑"), category: l("ท่องเที่ยว / ที่พัก", "Boutique hotel", "精品酒店"), summary: l("ห้องพักและระบบจองตัวอย่าง", "Rooms and a sample booking flow", "客房与示例预订系统"), pages: [""], colors: c("#2f4a3c", "#c98a4b", "#f4efe6", "#fffaf2", "#22271f", "#6b6f63", "#e2d8c6") },
  { id: "property", name: l("บ้านต้นกล้า พร็อพเพอร์ตี้", "Sapling Property", "新芽置业"), category: l("อสังหาริมทรัพย์", "Real estate", "房地产"), summary: l("รายการบ้านและที่ดิน ค้นหาและกรองได้", "House and land listings with search and filters", "房屋与土地房源搜索筛选"), pages: [""], colors: c("#1d4ed8", "#10b981", "#f5f7fb", "#ffffff", "#0f172a", "#5b6478", "#dde3ee") },
  { id: "florist", name: l("มาลัยจันทร์", "Moonlei Flowers", "月环花坊"), category: l("ร้านท้องถิ่น (พวงหรีด / ดอกไม้)", "Local florist and wreaths", "本地花店与花圈"), summary: l("สินค้า ราคา และตัวอย่างการสั่งผ่าน LINE", "Products, prices and a sample LINE ordering flow", "商品价格与 LINE 下单示例"), pages: [""], colors: c("#5b3f8c", "#e86a92", "#faf6fc", "#ffffff", "#261b39", "#6d627f", "#e8ddf0") },
  { id: "restaurant", name: l("ครัวใบตองหอม", "Fragrant Leaf Kitchen", "香叶小厨"), category: l("ธุรกิจอาหาร", "Restaurant", "餐饮"), summary: l("เว็บร้านอาหาร 6 หน้า พร้อมเมนูและจองโต๊ะ", "Six-page restaurant site with menu and table booking", "六页餐厅网站，含菜单与订座"), pages: RESTAURANT_PAGES, colors: c("#b23a1e", "#e0a526", "#1d1712", "#2a211a", "#f8efe2", "#c3b3a0", "#43362b") },
];

export const getSite = (id: SiteId) => SITES.find((s) => s.id === id)!;
