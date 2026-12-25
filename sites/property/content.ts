import { l, type L, type Lang } from "@/lib/i18n";
import { parseISODate } from "@/lib/datetime";

export type PropertyType = "house" | "townhouse" | "condo" | "land";
export type DistrictId = "hang-dong" | "nimman-west" | "sansai" | "saraphi" | "mae-rim";
export type PriceBucket = "all" | "under-2m" | "2m-5m" | "5m-10m" | "over-10m";
export type SortKey = "featured" | "price-asc" | "price-desc" | "area-desc" | "newest";
export type ArtVariant =
  | "villa"
  | "nordic"
  | "townhouse"
  | "condo"
  | "lake-land"
  | "courtyard"
  | "duplex"
  | "orchard"
  | "bungalow"
  | "pool-villa";

export type PropertyListing = {
  id: string;
  code: string;
  type: PropertyType;
  district: DistrictId;
  title: L;
  tagline: L;
  description: L;
  price: number;
  status: "sale" | "new" | "featured";
  bedrooms: number;
  bathrooms: number;
  parking: number;
  /** Usable interior area in sqm (0 for bare land). */
  usableSqm: number;
  /** Land area in sq.wah (0 for condo). */
  landSqWah: number;
  yearBuilt: number;
  featuredRank: number;
  listedAt: string;
  /** Days of week open for guided viewing (0=Sun .. 6=Sat). */
  openDays: number[];
  openSlot: string;
  features: L[];
  nearby: L[];
  art: ArtVariant;
  accent: string;
};

export const AGENCY_INFO = {
  phone: "053-000-123",
  email: "hello@sapling-demo.example.com",
  address: l(
    "215/9 ถ.ต้นกล้าสมมติ ต.สุเทพ อ.เมือง จ.เชียงใหม่ 50200 (ที่อยู่สมมติ)",
    "215/9 Fictional Sapling Blvd, Suthep, Mueang Chiang Mai 50200 (fictional address)",
    "清迈府直辖县虚构新芽大道 215/9 号 50200（虚构地址）",
  ),
  hours: l("เปิดบริการทุกวัน 09:00 – 18:00 น.", "Open daily 09:00 – 18:00", "每日 09:00 – 18:00 营业"),
};

export const TYPE_LABELS: Record<PropertyType, L> = {
  house: l("บ้านเดี่ยว", "Detached house", "独栋别墅"),
  townhouse: l("ทาวน์โฮม", "Townhome", "联排住宅"),
  condo: l("คอนโดมิเนียม", "Condominium", "公寓"),
  land: l("ที่ดินเปล่า", "Land plot", "土地地块"),
};

export const DISTRICT_LABELS: Record<DistrictId, L> = {
  "hang-dong": l("หางดง", "Hang Dong", "杭东区"),
  "nimman-west": l("นิมมานตะวันตก", "West Nimman", "宁曼西区"),
  sansai: l("สันทราย", "San Sai", "山赛区"),
  saraphi: l("สารภี", "Saraphi", "沙拉披区"),
  "mae-rim": l("แม่ริม", "Mae Rim", "湄林区"),
};

export const STATUS_LABELS: Record<PropertyListing["status"], L> = {
  sale: l("พร้อมขาย", "Available", "在售"),
  new: l("รายการใหม่", "New listing", "新上房源"),
  featured: l("แนะนำ", "Featured", "精选"),
};

export const PROPERTIES: PropertyListing[] = [
  {
    id: "sp-101",
    code: "SP-101",
    type: "house",
    district: "hang-dong",
    title: l("บ้านเดี่ยวสไตล์โมเดิร์น 2 ชั้น ริมสวนต้นไม้ใหญ่", "Modern 2-Storey Garden Villa", "现代双层庭院独栋"),
    tagline: l("ห้องนั่งเล่นเพดานสูง • ที่จอดรถ 2 คัน", "Double-height living • 2-car garage", "挑高客厅 • 双车位车库"),
    description: l(
      "บ้านเดี่ยวโครงการสมมติเงียบสงบ ออกแบบเปิดรับแสงธรรมชาติทุกห้อง มาพร้อมครัวไทยแยกส่วนและสนามหญ้าหน้าบ้านสำหรับครอบครัว",
      "A calm fictional-estate villa oriented for natural daylight, featuring a separate Thai kitchen and shaded front lawn for family living.",
      "位于虚构静谧社区的现代住宅，采光通透，配独立中式厨房与宽敞前院草坪。",
    ),
    price: 5490000,
    status: "featured",
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    usableSqm: 215,
    landSqWah: 68,
    yearBuilt: 2024,
    featuredRank: 1,
    listedAt: "2026-12-18",
    openDays: [0, 3, 6],
    openSlot: "10:00 – 16:00",
    features: [
      l("ระบบโซลาร์รูฟ 3 kW", "3 kW solar roof", "3 kW 屋顶光伏"),
      l("ครัวฝรั่ง + ครัวไทยแยก", "Western & Thai kitchens", "中西双厨"),
      l("ประตูรั้วอัตโนมัติ", "Automated gate", "自动感应大门"),
    ],
    nearby: [
      l("ตลาดชุมชนตัวอย่าง 1.2 กม.", "Demo community market 1.2 km", "示例社区市场 1.2 公里"),
      l("โรงเรียนสมมตินานาชาติ 2.8 กม.", "Fictional int'l school 2.8 km", "虚构国际学校 2.8 公里"),
    ],
    art: "villa",
    accent: "#1d4ed8",
  },
  {
    id: "sp-102",
    code: "SP-102",
    type: "condo",
    district: "nimman-west",
    title: l("คอนโดมุมทิศเหนือ วิวแนวเขาชั้น 7", "North Corner Condo with Ridge View", "北向转角山景公寓（7层）"),
    tagline: l("เดินถึงคาเฟ่และพื้นที่ทำงาน • ตกแต่งครบ", "Walkable cafe zone • Move-in ready", "步行可达咖啡区 • 拎包入住"),
    description: l(
      "ห้องมุมโปร่งสบายรับลมเย็นตลอดวัน มีระเบียงกว้าง 1.8 เมตร พื้นที่ทำงานส่วนตัว และส่วนกลางสระว่ายน้ำน้ำเกลือ",
      "Bright corner residence with steady cross-ventilation, a 1.8 m deep balcony, dedicated study alcove, and saltwater lap pool.",
      "明亮通透转角户型，配 1.8 米宽景观阳台、独立书房角与盐水泳池会所。",
    ),
    price: 2890000,
    status: "new",
    bedrooms: 1,
    bathrooms: 1,
    parking: 1,
    usableSqm: 44,
    landSqWah: 0,
    yearBuilt: 2025,
    featuredRank: 2,
    listedAt: "2026-12-21",
    openDays: [2, 5, 6],
    openSlot: "11:00 – 17:00",
    features: [
      l("กระจกสองชั้นกันเสียง", "Double-glazed acoustic windows", "双层隔音玻璃"),
      l("สระว่ายน้ำน้ำเกลือ 25 ม.", "25 m saltwater pool", "25 米盐水泳池"),
      l("ตู้รับพัสดุอัจฉริยะ", "Smart parcel lockers", "智能快递柜"),
    ],
    nearby: [
      l("สถานีรถโดยสารตัวอย่าง 400 ม.", "Sample transit stop 400 m", "示例公交站 400 米"),
      l("ศูนย์การค้าสมมติ 1.1 กม.", "Fictional mall 1.1 km", "虚构商圈 1.1 公里"),
    ],
    art: "condo",
    accent: "#2563eb",
  },
  {
    id: "sp-103",
    code: "SP-103",
    type: "townhouse",
    district: "sansai",
    title: l("ทาวน์โฮมหน้ากว้าง 5.7 ม. แปลงมุมใกล้สวนส่วนกลาง", "Wide-Front Corner Townhome", "大面宽转角联排住宅"),
    tagline: l("มีหน้าต่างด้านข้าง • พื้นที่ซักล้างมีหลังคา", "Side daylight windows • Covered utility", "侧面采光窗 • 有顶生活阳台"),
    description: l(
      "ทาวน์โฮมแปลงมุมให้แสงเข้าทั้งสามด้าน เหมาะสำหรับครอบครัวเริ่มต้นหรือโฮมออฟฟิศเล็ก ๆ เดินทางสะดวกสู่ถนนวงแหวนรอบสอง",
      "A corner townhome welcoming daylight on three sides—ideal for young families or a quiet home studio near the outer ring road.",
      "三面采光转角联排，适合年轻家庭或小型居家工作室，近环城主干道。",
    ),
    price: 2650000,
    status: "sale",
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    usableSqm: 138,
    landSqWah: 29,
    yearBuilt: 2023,
    featuredRank: 4,
    listedAt: "2026-11-30",
    openDays: [0, 4, 6],
    openSlot: "10:00 – 16:00",
    features: [
      l("แปลงมุมติดแนวสวน", "Corner next to pocket park", "紧邻社区口袋公园"),
      l("เดินสายไฟ EV ไว้แล้ว", "EV charger pre-wired", "预埋充电桩线路"),
      l("รปภ. 24 ชั่วโมง", "24-hour gated security", "24 小时安保"),
    ],
    nearby: [
      l("ถนนวงแหวนตัวอย่าง 900 ม.", "Demo ring road 900 m", "示例环线 900 米"),
      l("โรงพยาบาลสมมติ 3.4 กม.", "Fictional hospital 3.4 km", "虚构医院 3.4 公里"),
    ],
    art: "townhouse",
    accent: "#0f766e",
  },
  {
    id: "sp-104",
    code: "SP-104",
    type: "land",
    district: "mae-rim",
    title: l("ที่ดินถมแล้วติดบึงน้ำเล็ก วิวเขาสันเหนือ", "Graded Lakeside Land Plot", "已平整临水山景地块"),
    tagline: l("1 ไร่ 20 ตร.ว. • ถนนคอนกรีตกว้าง 8 ม.", "420 sq.wah • 8 m concrete road", "420 平方哇 • 8 米硬化路"),
    description: l(
      "ที่ดินรูปสี่เหลี่ยมสวย หน้ากว้าง 28 เมตร น้ำไฟพร้อมที่หน้าแปลง เหมาะสำหรับปลูกบ้านตากอากาศหรือสตูดิโอท่ามกลางธรรมชาติ",
      "Clean rectangular plot with 28 m frontage, utilities at the boundary, suited for a custom retreat home or creative studio.",
      "地块方正，面宽 28 米，水电已通至红线，适合自建度假住宅或工作室。",
    ),
    price: 3900000,
    status: "featured",
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    usableSqm: 0,
    landSqWah: 420,
    yearBuilt: 0,
    featuredRank: 3,
    listedAt: "2026-12-10",
    openDays: [0, 3, 6],
    openSlot: "09:30 – 15:30",
    features: [
      l("โฉนดครุฑแดงพร้อมโอน (ตัวอย่าง)", "Freehold sample title deed", "永久产权示例地契"),
      l("ถมสูงกว่าระดับถนน 50 ซม.", "Raised 50 cm above road", "高于路面 50 厘米"),
      l("ไฟฟ้า 3 เฟสผ่านหน้าแปลง", "3-phase power frontage", "三相电力入户"),
    ],
    nearby: [
      l("ทางหลวงสายเหนือตัวอย่าง 2.0 กม.", "Demo north highway 2.0 km", "示例北线公路 2.0 公里"),
      l("ฟาร์มคาเฟ่สมมติ 1.5 กม.", "Fictional farm cafe 1.5 km", "虚构农场咖啡 1.5 公里"),
    ],
    art: "lake-land",
    accent: "#10b981",
  },
  {
    id: "sp-105",
    code: "SP-105",
    type: "house",
    district: "mae-rim",
    title: l("บ้านนอร์ดิกหลังคาจั่ว พร้อมเรือนรับรองเล็ก", "Nordic Gable Home + Guest Studio", "北欧坡顶住宅附客房"),
    tagline: l("ที่ดินกว้าง 110 ตร.ว. • อากาศเย็นสบาย", "110 sq.wah lot • Cool breeze", "110 平方哇大地块 • 清凉微风"),
    description: l(
      "บ้านชั้นครึ่งทรงจั่วสีขาว-ไม้โอ๊ก ตกแต่งอบอุ่นแบบสแกนดิเนเวีย มีเรือนรับรองแยกส่วนสำหรับแขกหรือห้องทำงานส่วนตัว",
      "A warm white-and-oak Nordic home featuring a detached garden guest studio ideal for visiting relatives or remote work.",
      "白墙橡木北欧风住宅，带独立庭院客房/工作室，兼顾会客与居家办公。",
    ),
    price: 7800000,
    status: "new",
    bedrooms: 4,
    bathrooms: 4,
    parking: 3,
    usableSqm: 268,
    landSqWah: 110,
    yearBuilt: 2025,
    featuredRank: 5,
    listedAt: "2026-12-20",
    openDays: [0, 6],
    openSlot: "10:00 – 16:30",
    features: [
      l("เรือนรับรองแยกหลัง 32 ตร.ม.", "32 sqm guest pavilion", "32 ㎡ 独立客房"),
      l("กระจกกันความร้อน Low-E", "Low-E thermal glass", "Low-E 隔热玻璃"),
      l("ระเบียงไม้สักนั่งจิบกาแฟ", "Teak morning terrace", "柚木晨间露台"),
    ],
    nearby: [
      l("สวนพฤกษศาสตร์ตัวอย่าง 4.5 กม.", "Demo botanical park 4.5 km", "示例植物园 4.5 公里"),
      l("โรงเรียนชุมชนสมมติ 1.8 กม.", "Fictional local school 1.8 km", "虚构社区学校 1.8 公里"),
    ],
    art: "nordic",
    accent: "#334155",
  },
  {
    id: "sp-106",
    code: "SP-106",
    type: "house",
    district: "saraphi",
    title: l("บ้านเดี่ยวคอร์ทยาร์ดส่วนตัว ล้อมสระน้ำตกแต่ง", "Courtyard Residence with Reflecting Pool", "私密水景中庭独栋"),
    tagline: l("ห้องนอนชั้นล่างสำหรับผู้ใหญ่ • แปลนตัว U", "Ground-floor suite • U-shaped plan", "一层长辈房 • U 型围合布局"),
    description: l(
      "วางผังบ้านแบบตัว U โอบล้อมคอร์ทยาร์ดกลางบ้าน ทำให้ทุกห้องมองเห็นสีเขียวและสระน้ำได้อย่างเป็นส่วนตัว",
      "A thoughtfully zoned U-shaped home wrapping around a central garden court so every room enjoys calm green sightlines.",
      "U 型围合平面环抱中央水景庭院，每个房间均可饱览私密绿意。",
    ),
    price: 8950000,
    status: "sale",
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    usableSqm: 280,
    landSqWah: 95,
    yearBuilt: 2024,
    featuredRank: 6,
    listedAt: "2026-12-05",
    openDays: [0, 3, 5],
    openSlot: "10:00 – 16:00",
    features: [
      l("ทางลาดรองรับผู้สูงอายุ", "Step-free senior access", "无障碍适老动线"),
      l("บ่อน้ำตกและระบบกรอง", "Filtered courtyard pond", "循环过滤庭院水景"),
      l("ตู้เสื้อผ้า Walk-in ทุกห้อง", "Walk-in closets", "全套步入式衣帽间"),
    ],
    nearby: [
      l("ถนนสายต้นไม้ตัวอย่าง 700 ม.", "Demo tree avenue 700 m", "示例林荫道 700 米"),
      l("สนามบินสมมติ 18 นาที", "Fictional airport 18 min", "虚构机场 18 分钟"),
    ],
    art: "courtyard",
    accent: "#1e40af",
  },
  {
    id: "sp-107",
    code: "SP-107",
    type: "condo",
    district: "nimman-west",
    title: l("ดูเพล็กซ์ลอฟต์ 2 ชั้น เพดานสูง 4.6 ม.", "Double-Volume Duplex Loft", "4.6 米挑高复式公寓"),
    tagline: l("ห้องรับแขกกระจกเต็มบาน • 2 ห้องนอน", "Full-height glazing • 2 bedrooms", "通高落地窗 • 两居室"),
    description: l(
      "ยูนิตพิเศษจำนวนจำกัด เพดานสูงโปร่งถึง 4.6 เมตร ชั้นลอยกว้างเหมาะสำหรับห้องนอนหลักพร้อมวิวเมืองและดอยยามเย็น",
      "Limited double-height residence featuring 4.6 m ceilings, a mezzanine primary suite, and glowing evening hill views.",
      "稀缺挑高复式户型，4.6 米层高搭配夹层主卧，尽览傍晚山城余晖。",
    ),
    price: 5150000,
    status: "featured",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    usableSqm: 78,
    landSqWah: 0,
    yearBuilt: 2024,
    featuredRank: 7,
    listedAt: "2026-12-14",
    openDays: [2, 5, 6],
    openSlot: "13:00 – 17:30",
    features: [
      l("หน้าต่างสูงเต็ม 2 ชั้น", "Two-storey corner glass", "双层通高幕墙窗"),
      l("ห้องประชุมส่วนตัวส่วนกลาง", "Co-working boardroom", "共享办公会议室"),
      l("ที่ชาร์จรถไฟฟ้า 4 ช่อง", "4 shared EV bays", "4 个共享充电车位"),
    ],
    nearby: [
      l("มหาวิทยาลัยตัวอย่าง 1.0 กม.", "Demo university 1.0 km", "虚构大学 1.0 公里"),
      l("สวนสาธารณะสมมติ 800 ม.", "Fictional park 800 m", "虚构公园 800 米"),
    ],
    art: "duplex",
    accent: "#4f46e5",
  },
  {
    id: "sp-108",
    code: "SP-108",
    type: "land",
    district: "saraphi",
    title: l("ที่ดินสวนผลไม้เก่า แปลงสวยใกล้เมือง 200 ตร.ว.", "Shaded Orchard Plot (200 sq.wah)", "林荫果园熟地（200 平方哇）"),
    tagline: l("มีต้นไม้เดิมร่มรื่น • เหมาะสร้างบ้านเดี่ยว", "Mature trees • Ready for build", "保留原生大树 • 宜建独栋"),
    description: l(
      "แปลงขนาดกำลังพอดีสำหรับสร้างบ้านชั้นเดียวพร้อมสวนครัว รอบข้างเป็นบ้านพักอาศัยเงียบสงบและเดินทางเข้าเมืองง่าย",
      "A comfortably sized plot dotted with mature trees in a quiet residential pocket—ideal for a single-level home and kitchen garden.",
      "面积适中的静谧熟地，保留原生树木，适合建造带菜园的平层宅院。",
    ),
    price: 1680000,
    status: "sale",
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    usableSqm: 0,
    landSqWah: 200,
    yearBuilt: 0,
    featuredRank: 8,
    listedAt: "2026-11-22",
    openDays: [0, 4, 6],
    openSlot: "09:30 – 15:00",
    features: [
      l("ติดถนนสาธารณะ 6 ม.", "6 m public access road", "临 6 米公共道路"),
      l("น้ำประปาส่วนภูมิภาคผ่านแล้ว", "Municipal water line ready", "市政自来水已接通"),
      l("พื้นที่สีเหลืองอ่อน (ตัวอย่าง)", "Low-density zoning (sample)", "低密度住宅用地（示例）"),
    ],
    nearby: [
      l("ถนนซุปเปอร์ตัวอย่าง 1.6 กม.", "Demo highway 1.6 km", "示例主干道 1.6 公里"),
      l("ตลาดสดสมมติ 1.1 กม.", "Fictional market 1.1 km", "虚构早市 1.1 公里"),
    ],
    art: "orchard",
    accent: "#059669",
  },
  {
    id: "sp-109",
    code: "SP-109",
    type: "house",
    district: "sansai",
    title: l("บ้านชั้นเดียวมินิมอล อบอุ่นดูแลง่าย", "Minimal Single-Level Bungalow", "极简温馨平层住宅"),
    tagline: l("ไร้บันได • เหมาะคู่รักและผู้เกษียณ", "No stairs • Easy upkeep", "零楼梯设计 • 易打理"),
    description: l(
      "บ้านชั้นเดียวออกแบบกะทัดรัดคุ้มค่า ใช้วัสดุสีอ่อนและไม้เทียมทนแดด พร้อมเฉลียงหน้าบ้านนั่งรับลมยามเย็น",
      "A smart single-storey home finished in pale plaster and weather-safe timber trim, completed by a breezy front veranda.",
      "紧凑实用的极简平层，浅色立面配耐候木饰，附带清凉前廊休闲区。",
    ),
    price: 3450000,
    status: "new",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    usableSqm: 118,
    landSqWah: 52,
    yearBuilt: 2025,
    featuredRank: 9,
    listedAt: "2026-12-22",
    openDays: [0, 3, 6],
    openSlot: "10:00 – 16:00",
    features: [
      l("ฉนวนกันความร้อนใต้หลังคา", "Full roof thermal insulation", "全屋顶隔热层"),
      l("ประตูหน้าต่างระบบมุ้งจีบ", "Pleated insect screens", "折叠纱窗系统"),
      l("ถังเก็บน้ำ + ปั๊มน้ำครบชุด", "Water tank & pump included", "含水箱与增压泵"),
    ],
    nearby: [
      l("ศูนย์สุขภาพชุมชนตัวอย่าง 1.4 กม.", "Demo health clinic 1.4 km", "示例社区诊所 1.4 公里"),
      l("ร้านสะดวกซื้อสมมติ 350 ม.", "Fictional minimart 350 m", "虚构便利店 350 米"),
    ],
    art: "bungalow",
    accent: "#0284c7",
  },
  {
    id: "sp-110",
    code: "SP-110",
    type: "house",
    district: "hang-dong",
    title: l("พูลวิลล่ากระจก 5 ห้องนอน โซนพรีเมียม", "Glass Pool Villa — 5 Bedrooms", "全景玻璃泳池别墅（五居）"),
    tagline: l("สระว่ายน้ำ 12 ม. • ที่ดิน 180 ตร.ว.", "12 m salt pool • 180 sq.wah", "12 米泳池 • 180 平方哇"),
    description: l(
      "วิลล่าหลังใหญ่พร้อมสระว่ายน้ำระบบเกลือยาว 12 เมตร ศาลาบาร์บีคิวริมสระ และที่จอดรถในร่ม 4 คัน เหมาะสำหรับครอบครัวใหญ่",
      "Expansive estate villa with a 12 m saltwater pool, shaded poolside pavilion, and four covered parking bays for multigenerational living.",
      "大气五居泳池别墅，配 12 米盐水泳池、池畔休闲亭及四车位有顶车库。",
    ),
    price: 16800000,
    status: "featured",
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    usableSqm: 440,
    landSqWah: 180,
    yearBuilt: 2025,
    featuredRank: 10,
    listedAt: "2026-12-16",
    openDays: [0, 6],
    openSlot: "11:00 – 17:00",
    features: [
      l("สระว่ายน้ำระบบเกลือ 12×4 ม.", "12×4 m saltwater pool", "12×4 米盐水泳池"),
      l("ห้องทำงานพร้อมวิวสวน", "Garden-view study", "园景书房"),
      l("ห้องแม่บ้านแยกทางเข้า", "Separate staff quarters", "独立保姆套间"),
    ],
    nearby: [
      l("สนามกอล์ฟสมมติ 3.1 กม.", "Fictional golf club 3.1 km", "虚构高尔夫俱乐部 3.1 公里"),
      l("โรงเรียนนานาชาติตัวอย่าง 2.4 กม.", "Demo int'l school 2.4 km", "示例国际学校 2.4 公里"),
    ],
    art: "pool-villa",
    accent: "#1d4ed8",
  },
];

export const PRICE_BUCKETS: { value: PriceBucket; label: L }[] = [
  { value: "all", label: l("ทุกช่วงราคา", "All prices", "全部价格") },
  { value: "under-2m", label: l("ไม่เกิน 2 ล้านบาท", "Under 2M THB", "200 万泰铢以下") },
  { value: "2m-5m", label: l("2 – 5 ล้านบาท", "2M – 5M THB", "200 – 500 万泰铢") },
  { value: "5m-10m", label: l("5 – 10 ล้านบาท", "5M – 10M THB", "500 – 1,000 万泰铢") },
  { value: "over-10m", label: l("มากกว่า 10 ล้านบาท", "Over 10M THB", "1,000 万泰铢以上") },
];

export const BEDROOM_OPTIONS: { value: string; label: L }[] = [
  { value: "all", label: l("ไม่จำกัดห้องนอน", "Any bedrooms", "不限卧室") },
  { value: "1", label: l("1 ห้องนอนขึ้นไป", "1+ bedrooms", "1 间及以上") },
  { value: "2", label: l("2 ห้องนอนขึ้นไป", "2+ bedrooms", "2 间及以上") },
  { value: "3", label: l("3 ห้องนอนขึ้นไป", "3+ bedrooms", "3 间及以上") },
  { value: "4", label: l("4 ห้องนอนขึ้นไป", "4+ bedrooms", "4 间及以上") },
];

export const SORT_OPTIONS: { value: SortKey; label: L }[] = [
  { value: "featured", label: l("แนะนำก่อน", "Featured first", "精选优先") },
  { value: "price-asc", label: l("ราคาต่ำไปสูง", "Price: Low to High", "价格从低到高") },
  { value: "price-desc", label: l("ราคาสูงไปต่ำ", "Price: High to Low", "价格从高到低") },
  { value: "area-desc", label: l("พื้นที่มากไปน้อย", "Largest area", "面积从大到小") },
  { value: "newest", label: l("ลงประกาศล่าสุด", "Newest first", "最新发布") },
];

export const PT = {
  navListings: l("รายการทรัพย์", "Listings", "房源"),
  navCalendar: l("วันเปิดชม", "Open House", "开放日"),
  navAbout: l("ขั้นตอนบริการ", "Process", "流程"),
  heroBadge: l("ศูนย์รวมบ้านและที่ดินสมมติ • ค้นหาไว", "Fictional Real Estate Portal • Demo", "虚构房地产门户 • 示例"),
  heroTitle: l("ค้นหาบ้าน คอนโด และที่ดินที่ใช่ ด้วยตัวกรองครบจบในหน้าเดียว", "Find your next home, condo, or land plot with instant filters", "一站式精准筛选独栋、公寓与优质地块"),
  heroLead: l(
    "บ้านต้นกล้า พร็อพเพอร์ตี้ รวบรวมรายการตัวอย่าง 10 แปลง ครอบคลุม 5 ทำเลยอดนิยม พร้อมปฏิทินวันเปิดชมและนัดหมายออนไลน์",
    "Browse 10 fictional listings across five popular districts, compare specs side by side, and book open-house visits directly from the calendar.",
    "新芽置业精选 10 套虚构示例房源，覆盖五大热门片区，支持多维筛选与开放日在线预约。",
  ),
  ctaExplore: l("ดูรายการทั้งหมด", "Browse listings", "浏览全部房源"),
  ctaSchedule: l("ดูปฏิทินวันเปิดชม", "Open house calendar", "查看开放日历"),
  statTotal: l("รายการทั้งหมด", "Total listings", "房源总数"),
  statHomes: l("บ้าน & ทาวน์โฮม", "Houses & townhomes", "别墅与联排"),
  statCondo: l("คอนโดมิเนียม", "Condominiums", "公寓"),
  statLand: l("ที่ดินเปล่า", "Land plots", "土地"),
  listingsTitle: l("รายการบ้านและที่ดิน", "Property Listings", "房产列表"),
  listingsLead: l(
    "ค้นหาด้วยคำสำคัญ กรองประเภท ทำเล ช่วงราคา จำนวนห้องนอน และเรียงลำดับผลลัพธ์ได้ทันที",
    "Filter by keyword, property type, district, price range, bedrooms, and sorting in real time.",
    "支持关键词搜索及类型、片区、价格、卧室数筛选与实时排序。",
  ),
  searchLabel: l("ค้นหาคำสำคัญ / รหัส", "Keyword / code", "关键词 / 编号"),
  searchPlaceholder: l("เช่น สวน, พูลวิลล่า, SP-101...", "e.g. garden, pool, SP-101...", "如：庭院、泳池、SP-101..."),
  typeLabel: l("ประเภททรัพย์", "Property type", "房产类型"),
  districtLabel: l("ทำเล", "District", "片区"),
  priceLabel: l("ช่วงราคา", "Price range", "价格区间"),
  bedLabel: l("ห้องนอน", "Bedrooms", "卧室数量"),
  sortLabel: l("เรียงลำดับ", "Sort by", "排序方式"),
  allTypes: l("ทุกประเภท", "All types", "全部类型"),
  allDistricts: l("ทุกทำเล", "All districts", "全部片区"),
  resetBtn: l("ล้างตัวกรองทั้งหมด", "Reset filters", "重置筛选"),
  countPrefix: l("พบ", "Showing", "共找到"),
  countMid: l("จาก", "of", "/"),
  countUnit: l("รายการ", "listings", "套"),
  emptyTitle: l("ไม่พบรายการทรัพย์ที่ตรงกับเงื่อนไข", "No listings match your filters", "未找到符合条件的房源"),
  emptyDesc: l("ลองลดเงื่อนไขการค้นหา ขยายช่วงราคา หรือล้างตัวกรองเพื่อดูรายการทั้งหมด", "Try broadening your search, adjusting the price range, or clearing all filters.", "请尝试放宽关键词、扩大价格区间或重置筛选查看全部房源。"),
  viewDetail: l("ดูรายละเอียด", "View details", "查看详情"),
  bookVisit: l("นัดชมทรัพย์", "Book viewing", "预约看房"),
  bedUnit: l("นอน", "bd", "卧"),
  bathUnit: l("น้ำ", "ba", "卫"),
  parkUnit: l("จอด", "pk", "车"),
  sqmUnit: l("ตร.ม.", "sqm", "㎡"),
  wahUnit: l("ตร.ว.", "sq.wah", "平方哇"),
  builtLabel: l("ปีสร้าง", "Built", "建成年份"),
  featuresTitle: l("จุดเด่นสำคัญ", "Key Highlights", "房源亮点"),
  nearbyTitle: l("สถานที่ใกล้เคียง (สมมติ)", "Nearby (fictional)", "周边配套（虚构）"),
  openDaysLabel: l("เปิดให้เข้าชม", "Open viewing", "开放看房日"),
  calTitle: l("ปฏิทินวันเปิดชมทรัพย์ (Open House)", "Open House & Viewing Calendar", "开放日与看房日历"),
  calLead: l(
    "เลือกวันที่มีเครื่องหมายเปิดชมบนปฏิทินเพื่อดูรายการที่เปิดให้เข้าชม และกดนัดหมายเวลาได้ทันที",
    "Select any highlighted Open House date to see available listings and reserve your viewing slot.",
    "点击日历上的开放日标记，查看当日可看房源并一键预约时间。",
  ),
  openMark: l("เปิดชม", "Open", "开放"),
  pickDateHint: l("กรุณาเลือกวันเปิดชมบนปฏิทิน", "Pick an open-house date on the calendar", "请在日历选择开放看房日"),
  openOnPrefix: l("รายการเปิดชมวันที่", "Open listings on", "开放看房日："),
  noOpenThatDay: l("ไม่มีรอบเปิดชมกลุ่มในวันนี้ กรุณาเลือกวันที่มีเครื่องหมายเปิดชม", "No group open house on this date. Select a marked date.", "当日无集中开放看房，请选择标记日期。"),
  visitDialogTitle: l("นัดหมายเข้าชมทรัพย์ (ตัวอย่าง)", "Schedule a Viewing (Demo)", "预约看房（示例）"),
  visitProperty: l("ทรัพย์ที่ต้องการเข้าชม", "Property", "意向房源"),
  visitDate: l("วันที่เข้าชม", "Viewing date", "看房日期"),
  visitTime: l("เวลาเข้าชม", "Preferred time", "预约时间"),
  visitorName: l("ชื่อ-นามสกุลผู้ติดต่อ", "Full name", "联系人姓名"),
  visitorPhone: l("เบอร์โทรศัพท์", "Phone number", "联系电话"),
  visitorEmail: l("อีเมล", "Email address", "电子邮箱"),
  visitorNote: l("หมายเหตุเพิ่มเติม", "Additional notes", "备注信息"),
  visitorPlaceholder: l("เช่น กิตติ วัฒนา", "e.g. Jordan Lee", "例如：陈明"),
  notePlaceholder: l("เช่น ต้องการสอบถามสินเชื่อเบื้องต้น", "e.g. Would like floor plan details", "例如：希望了解贷款方案"),
  lastVisit: l("นัดหมายเข้าชมล่าสุด (บันทึกในเครื่อง)", "Latest demo viewing (saved locally)", "最近看房预约（本地保存）"),
  clearVisit: l("ล้างประวัติ", "Clear", "清除"),
  processTitle: l("ขั้นตอนการซื้อและเข้าชม", "How Viewing Works", "看房与置业流程"),
  processLead: l(
    "ขั้นตอนทั้งหมดเป็นตัวอย่างการให้บริการของเอเจนซี่สมมติ บ้านต้นกล้า พร็อพเพอร์ตี้",
    "Simple, transparent steps from initial discovery to private on-site tour (demo workflow).",
    "从线上筛选到实地看房的透明示例流程。",
  ),
  steps: [
    { num: "01", title: l("ค้นหาและเปรียบเทียบ", "Filter & Compare", "筛选对比"), desc: l("ใช้ตัวกรองทำเล ราคา และพื้นที่ เพื่อคัดรายการที่ตรงใจอย่างรวดเร็ว", "Narrow by district, budget, and area to shortlist your top homes.", "按片区、预算与面积快速锁定心仪房源。") },
    { num: "02", title: l("จองวันเปิดชมออนไลน์", "Reserve a Viewing", "预约看房"), desc: l("เลือกวันที่สะดวกบนปฏิทิน Open House แล้วส่งคำขอนัดหมายผ่านหน้าสรุป", "Pick a convenient open-house date and confirm via the summary dialog.", "在开放日历挑选时间并提交预约确认。") },
    { num: "03", title: l("ตรวจสอบหน้างานจริง", "Guided Site Tour", "实地勘察"), desc: l("รับคำแนะนำเรื่องเอกสารสิทธิ์และประมาณการค่าโอนจากทีมงานตัวอย่าง", "Review sample deed notes, neighborhood context, and transfer estimates.", "获取示例产权说明与过户费用测算。") },
  ],
  contactTitle: l("ติดต่อสำนักงานตัวอย่าง", "Demo Office Contact", "示例办公室联络"),
  addressLabel: l("ที่อยู่", "Address", "地址"),
  phoneLabel: l("โทรศัพท์", "Phone", "电话"),
  emailLabel: l("อีเมล", "Email", "电子邮箱"),
  hoursLabel: l("เวลาทำการ", "Hours", "营业时间"),
  pricePerSqm: l("ราคา/ตร.ม.", "Price/sqm", "单价/㎡"),
  pricePerWah: l("ราคา/ตร.ว.", "Price/sq.wah", "单价/平方哇"),
};

export function formatOpenDays(days: number[], lang: Lang): string {
  const names = {
    th: ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."],
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    zh: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
  };
  return days.map((d) => names[lang][d]).join(" · ");
}

export function isDateOpenForProperty(iso: string, prop: PropertyListing): boolean {
  if (!iso) return false;
  return prop.openDays.includes(parseISODate(iso).getDay());
}

export function getOpenPropertiesOnDate(iso: string): PropertyListing[] {
  if (!iso) return [];
  const dow = parseISODate(iso).getDay();
  return PROPERTIES.filter((p) => p.openDays.includes(dow));
}

export function matchesPriceBucket(price: number, bucket: PriceBucket): boolean {
  if (bucket === "under-2m") return price <= 2_000_000;
  if (bucket === "2m-5m") return price > 2_000_000 && price <= 5_000_000;
  if (bucket === "5m-10m") return price > 5_000_000 && price <= 10_000_000;
  if (bucket === "over-10m") return price > 10_000_000;
  return true;
}

export function getAreaSortValue(p: PropertyListing): number {
  return p.usableSqm > 0 ? p.usableSqm : p.landSqWah * 4;
}

export function buildPropertyJsonLd(lang: Lang, name: string, description: string, url: string) {
  return [
    {
      "@type": "RealEstateAgent",
      name,
      description,
      url,
      telephone: AGENCY_INFO.phone,
      email: AGENCY_INFO.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: AGENCY_INFO.address[lang],
        addressLocality: lang === "th" ? "เมืองเชียงใหม่" : lang === "zh" ? "清迈市" : "Mueang Chiang Mai",
        postalCode: "50200",
        addressCountry: "TH",
      },
      areaServed: Object.values(DISTRICT_LABELS).map((d) => d[lang]),
    },
    {
      "@type": "ItemList",
      name: `${name} — ${PT.listingsTitle[lang]}`,
      numberOfItems: PROPERTIES.length,
      itemListElement: PROPERTIES.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": p.type === "condo" ? "Apartment" : p.type === "land" ? "Landform" : "SingleFamilyResidence",
          name: p.title[lang],
          description: p.description[lang],
          sku: p.code,
          offers: {
            "@type": "Offer",
            price: p.price,
            priceCurrency: "THB",
            availability: "https://schema.org/InStock",
            url: `${url}#listings`,
          },
        },
      })),
    },
  ];
}
