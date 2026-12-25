import { l, type L, type Lang } from "@/lib/i18n";
import { addDays, parseISODate } from "@/lib/datetime";

export type RoomId = "mist-canopy" | "river-veranda" | "cedar-pavilion" | "ridge-loft";

export type AmenityKey = "onsen" | "breakfast" | "tea" | "trail" | "stars" | "shuttle";

export type Room = {
  id: RoomId;
  code: string;
  name: L;
  subtitle: L;
  description: L;
  price: number;
  weekendExtra: number;
  sizeSqm: number;
  maxGuests: number;
  bed: L;
  view: L;
  highlights: L[];
  /** Relative day offsets from today (e.g. 2, 3, 7) that are sold out in this demo. */
  soldOutOffsets: number[];
  palette: [string, string, string];
};

export type HotelAmenity = {
  key: AmenityKey;
  title: L;
  desc: L;
  hours: L;
};

export type Addon = {
  id: "breakfast" | "spa" | "shuttle";
  label: L;
  desc: L;
  price: number;
  perNight: boolean;
};

export const HOTEL_INFO = {
  phone: "053-000-000",
  email: "stay@mistside-demo.example.com",
  address: l(
    "88 หมู่ 4 ถ.สายหมอกสมมติ ต.ยอดดอย อ.แม่ริม จ.เชียงใหม่ 50180 (ที่อยู่สมมติ)",
    "88 Moo 4, Fictional Mist Road, Mae Rim, Chiang Mai 50180 (fictional address)",
    "清迈府湄林县虚构雾路 4 组 88 号 50180（虚构地址）",
  ),
  checkinTime: "14:00",
  checkoutTime: "12:00",
  keys: 12,
  elevation: l("สูง 920 ม.", "920 m elev.", "海拔 920 米"),
  coordinates: "18.9100° N, 98.9400° E",
};

export const ROOMS: Room[] = [
  {
    id: "mist-canopy",
    code: "M01",
    name: l("ห้องหมอกยอดไม้", "Mist Canopy Room", "云雾林冠房"),
    subtitle: l("วิวแนวป่าสน • ระเบียงส่วนตัว", "Pine ridge view • Private balcony", "松林山景 • 私人阳台"),
    description: l(
      "ห้องพักโทนไม้ซีดาร์อุ่นและผ้าลินินธรรมชาติ หน้าต่างบานกว้างเปิดรับไอหมอกยามเช้าเหนือแนวป่าสน เหมาะสำหรับคู่รักที่ต้องการความสงบเรียบง่าย",
      "Warm cedar and raw linen tones framed by wide glass doors opening onto morning mist above the pines. Crafted for couples seeking quiet simplicity.",
      "温暖雪松木与天然亚麻色调，宽幅落地窗直面松林晨雾，为向往静谧的情侣打造。",
    ),
    price: 3200,
    weekendExtra: 400,
    sizeSqm: 38,
    maxGuests: 2,
    bed: l("เตียงคิงไซส์ 1 เตียง", "1 King bed", "1 张特大床"),
    view: l("วิวทิวเขาและป่าสน", "Mountain & pine view", "山谷松林景"),
    highlights: [
      l("อ่างอาบน้ำหินเทียม", "Stone soaking tub", "石质浸泡浴缸"),
      l("ชาอู่หลงดอยท้องถิ่น", "Local highland oolong", "本地高山乌龙茶"),
      l("Wi-Fi ความเร็วสูง", "High-speed Wi-Fi", "高速无线网络"),
      l("ระเบียงนั่งชมหมอก", "Mist-view balcony", "观雾阳台"),
    ],
    soldOutOffsets: [2, 3, 9, 10, 17],
    palette: ["#2f4a3c", "#6f8a75", "#d9c4a6"],
  },
  {
    id: "river-veranda",
    code: "R02",
    name: l("ห้องระเบียงริมธาร", "River Veranda Suite", "溪畔露台套房"),
    subtitle: l("ติดลำธารธรรมชาติ • พื้นที่นั่งเล่นแยกส่วน", "Streamside deck • Separate lounge", "临溪木台 • 独立起居室"),
    description: l(
      "ห้องสวีตโปร่งโล่งพร้อมระเบียงไม้ยื่นเหนือลำธารเล็ก ๆ ฟังเสียงน้ำไหลตลอดวัน มีมุมชงกาแฟดริปและเตียงเดย์เบดสำหรับเอนอ่านหนังสือ",
      "An airy suite with a timber deck extending over a gentle stream. Wake to running water, with a pour-over coffee nook and sunlit reading daybed.",
      "通透套房延伸出临溪木质露台，整日伴随潺潺水声，配有手冲咖啡角与阳光阅读榻。",
    ),
    price: 4800,
    weekendExtra: 600,
    sizeSqm: 54,
    maxGuests: 3,
    bed: l("เตียงคิงไซส์ + เดย์เบด", "1 King bed + daybed", "1 张特大床 + 休闲榻"),
    view: l("วิวลำธารและสะพานไม้", "Stream & wooden bridge", "溪流木桥景"),
    highlights: [
      l("ระเบียงไม้เหนือลำธาร", "Over-stream deck", "临溪观景台"),
      l("ชุดดริปกาแฟเมล็ดคั่วอ่อน", "Pour-over coffee set", "手冲咖啡器具"),
      l("ห้องน้ำแยกโซนเปียก-แห้ง", "Rain shower & tub", "干湿分离淋浴与浴缸"),
      l("ลำโพงไร้สายเสียงนุ่ม", "Warm acoustic speaker", "蓝牙音箱"),
    ],
    soldOutOffsets: [1, 4, 5, 11, 12, 20],
    palette: ["#35524b", "#5c7d78", "#c98a4b"],
  },
  {
    id: "cedar-pavilion",
    code: "C03",
    name: l("เรือนไม้ซีดาร์", "Cedar Garden Pavilion", "雪松庭院别墅"),
    subtitle: l("วิลล่าส่วนตัว • อ่างน้ำแร่อุ่นกลางสวน", "Standalone villa • Garden mineral bath", "独栋庭院 • 户外温汤池"),
    description: l(
      "เรือนไม้หลังเดี่ยวกลางสวนเฟิร์นและมอส มาพร้อมอ่างแช่น้ำแร่อุ่นส่วนตัวใต้ร่มไม้ ให้ความเป็นส่วนตัวสูงสุดสำหรับครอบครัวขนาดเล็กหรือการพักผ่อนระยะยาว",
      "A standalone timber pavilion tucked within ferns and moss gardens, featuring a private heated mineral bath under the canopy for complete seclusion.",
      "掩映于蕨类与苔藓庭院中的独栋木屋，配备私密户外温热矿泉泡池，尊享静谧时光。",
    ),
    price: 6500,
    weekendExtra: 800,
    sizeSqm: 72,
    maxGuests: 4,
    bed: l("เตียงคิงไซส์ 1 + เตียงเดี่ยว 2", "1 King + 2 Twin beds", "1 张特大床 + 2 张单人床"),
    view: l("สวนส่วนตัวรอบเรือน", "Private walled garden", "私家围合庭院"),
    highlights: [
      l("อ่างน้ำแร่อุ่นส่วนตัว", "Private mineral tub", "私密温热泡池"),
      l("ศาลานั่งเล่นกลางสวน", "Garden tea sala", "庭院茶亭"),
      l("เครื่องชงเอสเปรสโซ", "Espresso bar", "意式咖啡吧"),
      l("จักรยานไม้ไผ่ 2 คัน", "2 Bamboo bicycles", "2 辆竹制单车"),
    ],
    soldOutOffsets: [2, 6, 7, 13, 14, 15, 22],
    palette: ["#3e4a38", "#8f6f47", "#e8d5b8"],
  },
  {
    id: "ridge-loft",
    code: "L04",
    name: l("ห้องใต้หลังคาสันเขา", "Ridge Starlight Loft", "山脊星空阁楼"),
    subtitle: l("หลังคาโปร่งชมดาว • พาโนรามา 270°", "Skylight roof • 270° panorama", "星空天窗 • 270° 全景"),
    description: l(
      "ห้องพักชั้นสูงสุดของเรือนริมหมอก ออกแบบด้วยเพดานจั่วไม้สูงและช่องกระจกชมดาวเหนือเตียง พร้อมเตาผิงไฟฟ้าสำหรับค่ำคืนอากาศเย็นและดาดฟ้าชมพระอาทิตย์ขึ้น",
      "Our highest sanctuary with soaring timber gables, a stargazing skylight above the bed, a cozy hearth, and a wraparound sunrise deck.",
      "雾畔小筑最高处的珍藏房型，高挑木质坡顶搭配床头观星天窗、壁炉暖意及日出全景露台。",
    ),
    price: 8200,
    weekendExtra: 1000,
    sizeSqm: 90,
    maxGuests: 4,
    bed: l("เตียงคิงไซส์ 2 เตียง", "2 King beds", "2 张特大床"),
    view: l("วิวสันเขาพาโนรามา 270°", "270° ridge panorama", "270° 山脊全景"),
    highlights: [
      l("ช่องหลังคาชมดาวยามค่ำ", "Stargazing skylight", "夜空观星天窗"),
      l("กล้องโทรทรรศน์ประจำห้อง", "In-room telescope", "客房观星望远镜"),
      l("ดาดฟ้าชมพระอาทิตย์ขึ้น", "Sunrise terrace", "日出观景露台"),
      l("ชุดไวน์/ม็อกเทลต้อนรับ", "Welcome botanical drinks", "迎宾草本特饮"),
    ],
    soldOutOffsets: [3, 4, 8, 9, 16, 17, 18, 24],
    palette: ["#24332d", "#55685f", "#c98a4b"],
  },
];

export const ADDONS: Addon[] = [
  {
    id: "breakfast",
    label: l("อาหารเช้าออร์แกนิก (ต่อคืน)", "Organic Farm Breakfast (per night)", "有机农场早餐（每晚）"),
    desc: l("ข้าวต้มสมุนไพร ไข่ลานบ้าน ขนมปังซาวโดวจ์ และกาแฟคั่วสด", "Herbal rice soup, pasture eggs, sourdough and roasted coffee", "草本粥品、散养蛋、酸面包与现烘咖啡"),
    price: 450,
    perNight: true,
  },
  {
    id: "spa",
    label: l("แช่ออนเซ็นส่วนตัว 60 นาที", "Private Mineral Soak (60 min)", "私密矿泉泡浴（60分钟）"),
    desc: l("บ่อน้ำแร่กลิ่นสนและผิวส้มพร้อมชุดน้ำชาร้อน", "Pine and citrus infused bath with hot mountain tea", "松针柑橘汤浴配高山热茶"),
    price: 900,
    perNight: false,
  },
  {
    id: "shuttle",
    label: l("รถรับ-ส่งสนามบิน (เที่ยวเดียว)", "EV Airport Shuttle (one-way)", "电动专车接送机（单程）"),
    desc: l("รถไฟฟ้ารับส่งถึงประตูเรือนแบบเงียบสงบ", "Quiet electric transfer directly to the pavilion", "静音电动车直达酒店门厅"),
    price: 1100,
    perNight: false,
  },
];

export const AMENITIES: HotelAmenity[] = [
  {
    key: "onsen",
    title: l("บ่อน้ำแร่อุ่นกลางป่า", "Forest Mineral Baths", "林间矿泉浴池"),
    desc: l("บ่อหินแช่น้ำร้อนอุณหภูมิ 39°C ท่ามกลางต้นเฟิร์นและเสียงนก", "39°C stone soaking pools nestled amid ferns and birdsong.", "隐匿于蕨类林间的 39°C 天然石池。"),
    hours: l("07:00 – 21:00", "07:00 – 21:00", "07:00 – 21:00"),
  },
  {
    key: "breakfast",
    title: l("ครัวเรือนริมหมอก", "Slow Seasonal Table", "慢食时令餐桌"),
    desc: l("เมนูพืชผักอินทรีย์จากแปลงใกล้เคียง ปรุงใหม่ทุกมื้อ", "Organic harvest from nearby hills, cooked fresh daily.", "精选周边高山有机时蔬，每日现制。"),
    hours: l("07:30 – 20:30", "07:30 – 20:30", "07:30 – 20:30"),
  },
  {
    key: "tea",
    title: l("ศาลาชงชาชมหมอก", "Morning Tea Pavilion", "晨雾茶亭"),
    desc: l("บริการชาอู่หลงและชาดอกคาโมมายล์ฟรีทุกเช้า", "Complimentary oolong and chamomile tastings each dawn.", "每日清晨免费奉上高山乌龙与洋甘菊茶。"),
    hours: l("06:30 – 18:00", "06:30 – 18:00", "06:30 – 18:00"),
  },
  {
    key: "trail",
    title: l("เส้นทางเดินป่า 1.8 กม.", "1.8 km Ridge Trail", "1.8 公里山脊步道"),
    desc: l("ทางเดินร่มรื่นพร้อมจุดชมวิวหมอกและลำธารใส", "Shaded forest path with mist viewpoints and clear creeks.", "林荫清幽步道，直达观雾平台与溪畔。"),
    hours: l("06:00 – 17:30", "06:00 – 17:30", "06:00 – 17:30"),
  },
  {
    key: "stars",
    title: l("ลานดูดาวยามค่ำ", "Stargazing Lawn", "夜空观星草坪"),
    desc: l("พื้นที่ปลอดแสงรบกวนพร้อมผ้าห่มขนแกะและกล้องส่องดาว", "Low-light meadow with wool throws and shared telescopes.", "低光污染草坪，提供羊毛毯与观星望远镜。"),
    hours: l("19:30 – 23:00", "19:30 – 23:00", "19:30 – 23:00"),
  },
  {
    key: "shuttle",
    title: l("รถไฟฟ้ารับ-ส่ง", "Quiet EV Transfer", "静音电动接驳"),
    desc: l("เดินทางจากตัวเมืองประมาณ 45 นาที ด้วยรถพลังงานสะอาด", "About 45 minutes from town by silent electric vehicle.", "静音电动车接送，距市区约 45 分钟。"),
    hours: l("ตามนัดหมาย", "By reservation", "需提前预约"),
  },
];

export const HT = {
  navRooms: l("ห้องพัก", "Rooms", "客房"),
  navBooking: l("จองห้อง", "Booking", "预订"),
  navAmenities: l("สิ่งอำนวยความสะดวก", "Amenities", "设施"),
  navVisit: l("การเดินทาง", "Location", "位置"),
  eyebrow: l("บูทีคโฮเทลท่ามกลางขุนเขา • ตัวอย่าง", "Mountain Boutique Sanctuary • Demo", "山林精品酒店 • 示例"),
  heroTitle: l("พักใจเหนือสายหมอก ในเรือนไม้เงียบสงบ 12 หลัง", "Rest above the morning mist in twelve quiet timber suites", "栖居晨雾之上，十二间静谧木屋"),
  heroLead: l(
    "เรือนริมหมอกคือโรงแรมบูทีคสมมติกลางหุบเขาแม่ริม ออกแบบเพื่อให้คุณสัมผัสเสียงลำธาร ชาอุ่น และวิวแนวสนตั้งแต่ก้าวแรกที่มาถึง",
    "Mistside House is a fictional hillside hideaway where running streams, warm mountain tea, and quiet pine ridges slow the day down.",
    "雾畔小筑是一座虚构的山谷精品酒店，让您伴随溪流、热茶与松林晨雾开启慢节奏旅程。",
  ),
  ctaBook: l("ตรวจสอบห้องว่าง & จอง", "Check dates & book", "查询空房与预订"),
  ctaRooms: l("ดูห้องพักทั้งหมด", "Explore rooms", "浏览房型"),
  statKeys: l("จำนวนห้อง", "Private keys", "客房总数"),
  statElev: l("ระดับความสูง", "Elevation", "海拔高度"),
  statIn: l("เช็กอิน", "Check-in", "入住时间"),
  statOut: l("เช็กเอาต์", "Check-out", "退房时间"),
  roomsTitle: l("ห้องพักและอัตราค่าบริการ", "Suites & Nightly Rates", "房型与每晚房价"),
  roomsLead: l(
    "ราคาเริ่มต้นสำหรับวันธรรมดา (ศุกร์–เสาร์ เพิ่มตามรายละเอียดห้องพัก) ข้อมูลทั้งหมดเป็นตัวอย่างสมมติ",
    "Starting weekday rates (small Fri–Sat supplement applies). All rooms and rates are fictional.",
    "平日起步价（周五至周六另有小幅加价），所有房型与价格均为虚构示例。",
  ),
  perNight: l("/ คืน", "/ night", "/ 晚"),
  weekendNote: l("ศุกร์-เสาร์ +", "Fri–Sat +", "周五/六 +"),
  guestsUnit: l("ผู้เข้าพักสูงสุด", "Up to", "最多入住"),
  people: l("ท่าน", "guests", "位"),
  sqm: l("ตร.ม.", "sqm", "㎡"),
  bookThisRoom: l("เลือกจองห้องนี้", "Select this room", "选择预订此房"),
  bookingTitle: l("ปฏิทินห้องว่าง & คำนวณราคาตัวอย่าง", "Availability Calendar & Rate Estimator", "空房日历与房价试算"),
  bookingLead: l(
    "เลือกแบบห้องพัก แล้วแตะวันเช็กอินและเช็กเอาต์บนปฏิทิน ระบบจะคำนวณจำนวนคืนและยอดรวมให้อัตโนมัติ",
    "Choose a room, then pick check-in and check-out dates on the calendar to calculate nights and total rate.",
    "选择房型后，在日历上依次点选入住与退房日期，系统将自动计算晚数与总价。",
  ),
  legendAvail: l("ว่าง (แสดงราคาเริ่มต้น)", "Available (nightly rate)", "可订（每晚价）"),
  legendRange: l("วันที่เลือก", "Selected stay", "已选日期"),
  legendFull: l("เต็มแล้ว", "Sold out", "已满房"),
  legendToday: l("วันนี้", "Today", "今天"),
  fullTag: l("เต็ม", "Full", "满"),
  roomLabel: l("เลือกแบบห้องพัก", "Room type", "选择房型"),
  guestsLabel: l("จำนวนผู้เข้าพัก", "Guests", "入住人数"),
  addonsLabel: l("บริการเสริม (ไม่บังคับ)", "Optional add-ons", "可选附加服务"),
  checkIn: l("เช็กอิน", "Check-in", "入住"),
  checkOut: l("เช็กเอาต์", "Check-out", "退房"),
  pickCheckIn: l("แตะวันเช็กอินบนปฏิทิน", "Tap check-in date on calendar", "请在日历选择入住日"),
  pickCheckOut: l("แตะวันเช็กเอาต์บนปฏิทิน", "Tap check-out date on calendar", "请在日历选择退房日"),
  nightsLabel: l("จำนวนคืน", "Nights", "入住晚数"),
  nightUnit: l("คืน", "nights", "晚"),
  baseSubtotal: l("ค่าห้องพักฐาน", "Room subtotal", "房费小计"),
  weekendFee: l("ค่าธรรมเนียมศุกร์–เสาร์", "Fri–Sat supplement", "周末加价"),
  addonsSubtotal: l("บริการเสริม", "Add-ons", "附加服务"),
  totalLabel: l("ยอดรวมโดยประมาณ", "Estimated total", "预计总价"),
  rangeBlocked: l("ช่วงวันที่เลือกมีคืนที่เต็มแล้ว กรุณาเลือกช่วงวันใหม่", "Selected range crosses a sold-out night. Please choose another range.", "所选日期包含满房晚，请重新选择。"),
  needDates: l("กรุณาเลือกวันเช็กอินและเช็กเอาต์อย่างน้อย 1 คืน", "Please select check-in and check-out dates (min 1 night).", "请至少选择 1 晚入住与退房日期。"),
  proceedBook: l("กรอกข้อมูลและสรุปการจอง", "Continue to booking summary", "填写信息并确认预订"),
  dialogTitle: l("ยืนยันการจองตัวอย่าง — เรือนริมหมอก", "Demo Booking Summary — Mistside House", "示例预订确认 — 雾畔小筑"),
  guestName: l("ชื่อ-นามสกุลผู้เข้าพัก", "Guest full name", "入住人姓名"),
  guestPhone: l("เบอร์โทรศัพท์", "Phone number", "联系电话"),
  guestEmail: l("อีเมล", "Email address", "电子邮箱"),
  arrivalTime: l("เวลาที่คาดว่าจะถึง", "Estimated arrival time", "预计抵达时间"),
  specialReq: l("คำขอพิเศษ (เช่น แพ้อาหาร, หมอนเสริม)", "Special requests (allergies, extra pillow)", "特殊需求（如过敏、加枕）"),
  summaryStay: l("ช่วงวันเข้าพัก", "Stay dates", "入住日期"),
  summaryRoom: l("ห้องพัก", "Room", "房型"),
  summaryGuests: l("ผู้เข้าพัก", "Guests", "人数"),
  summaryAddons: l("บริการเสริม", "Add-ons", "附加服务"),
  summaryTotal: l("ยอดรวมตัวอย่าง", "Demo total", "示例总价"),
  summaryNone: l("ไม่มี", "None", "无"),
  lastBooking: l("รายการจองตัวอย่างล่าสุด (บันทึกไว้ในเครื่อง)", "Latest demo booking (saved locally)", "最近示例预订（仅保存于本地）"),
  clearHistory: l("ล้างประวัติตัวอย่าง", "Clear demo record", "清除记录"),
  amenitiesTitle: l("สัมผัสจังหวะชีวิตช้า ๆ", "Sanctuary Amenities", "酒店设施与体验"),
  amenitiesLead: l(
    "ทุกพื้นที่ออกแบบให้สอดคล้องกับธรรมชาติและอากาศเย็นของขุนเขา",
    "Thoughtfully paced spaces attuned to cool mountain air and quiet forest light.",
    "每处空间皆与山间清风和自然光线相融。",
  ),
  visitTitle: l("ที่ตั้งและการติดต่อ", "Location & Arrival", "位置与联络"),
  visitLead: l(
    "ข้อมูลที่ตั้ง เบอร์โทร และอีเมลด้านล่างเป็นข้อมูลสมมติเพื่อใช้สาธิตเท่านั้น",
    "Address, phone, and email below are fictional placeholders for demonstration.",
    "以下地址、电话与邮箱均为虚构示例信息。",
  ),
  addressLabel: l("ที่อยู่", "Address", "地址"),
  phoneLabel: l("โทรศัพท์", "Telephone", "电话"),
  emailLabel: l("อีเมล", "Email", "电子邮箱"),
  hoursLabel: l("เวลาเช็กอิน / เช็กเอาต์", "Check-in / Check-out", "入住 / 退房时间"),
  guestPlaceholder: l("เช่น สมชาย ใจดี", "e.g. Alex Carter", "例如：林清"),
  phonePlaceholder: "081-000-0000",
  emailPlaceholder: "guest@example.com",
  reqPlaceholder: l("เช่น ขอเช็กอินช่วงบ่ายแก่ ๆ", "e.g. Quiet upper corner if available", "例如：希望安排安静角落"),
  weekendBadge: l("คืนศุกร์/เสาร์", "Fri/Sat night", "周五/六晚"),
};

/** Returns true when a stay night (ISO YYYY-MM-DD) is Friday (5) or Saturday (6). */
export function isWeekendNight(iso: string): boolean {
  const day = parseISODate(iso).getDay();
  return day === 5 || day === 6;
}

/** Builds a deterministic set of sold-out ISO dates for a room given today's ISO date. */
export function getSoldOutSet(room: Room, todayIso: string): Set<string> {
  if (!todayIso) return new Set();
  return new Set(room.soldOutOffsets.map((d) => addDays(todayIso, d)));
}

export function isRangeBlocked(startIso: string, endIso: string, soldOut: Set<string>): boolean {
  if (!startIso || !endIso || endIso <= startIso) return false;
  let cur = startIso;
  let guard = 0;
  while (cur < endIso && guard < 120) {
    if (soldOut.has(cur)) return true;
    cur = addDays(cur, 1);
    guard += 1;
  }
  return false;
}

export function calculateStayCost(room: Room, startIso: string, endIso: string, selectedAddons: string[]) {
  if (!startIso || !endIso || endIso <= startIso) {
    return { nights: 0, weekendNights: 0, baseSubtotal: 0, weekendFee: 0, addonsSubtotal: 0, total: 0 };
  }
  let nights = 0;
  let weekendNights = 0;
  let cur = startIso;
  while (cur < endIso && nights < 120) {
    nights += 1;
    if (isWeekendNight(cur)) weekendNights += 1;
    cur = addDays(cur, 1);
  }
  const baseSubtotal = nights * room.price;
  const weekendFee = weekendNights * room.weekendExtra;
  const addonsSubtotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + (a.perNight ? a.price * nights : a.price),
    0,
  );
  return { nights, weekendNights, baseSubtotal, weekendFee, addonsSubtotal, total: baseSubtotal + weekendFee + addonsSubtotal };
}

export function formatNightlyShort(price: number): string {
  return `${(price / 1000).toFixed(1).replace(/\.0$/, "")}k`;
}

export function buildHotelJsonLd(lang: Lang, name: string, description: string, url: string) {
  return {
    "@type": "Hotel",
    name,
    description,
    url,
    telephone: HOTEL_INFO.phone,
    email: HOTEL_INFO.email,
    checkinTime: HOTEL_INFO.checkinTime,
    checkoutTime: HOTEL_INFO.checkoutTime,
    priceRange: "THB 3,200 - 9,200",
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL_INFO.address[lang],
      addressLocality: lang === "th" ? "แม่ริม" : lang === "zh" ? "湄林" : "Mae Rim",
      addressRegion: lang === "th" ? "เชียงใหม่" : lang === "zh" ? "清迈" : "Chiang Mai",
      postalCode: "50180",
      addressCountry: "TH",
    },
    amenityFeature: AMENITIES.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a.title[lang],
      description: a.desc[lang],
      value: true,
    })),
    containsPlace: ROOMS.map((r) => ({
      "@type": "HotelRoom",
      name: r.name[lang],
      description: r.description[lang],
      bed: r.bed[lang],
      occupancy: { "@type": "QuantitativeValue", maxValue: r.maxGuests },
      floorSize: { "@type": "QuantitativeValue", value: r.sizeSqm, unitCode: "MTK" },
      amenityFeature: r.highlights.map((h) => ({ "@type": "LocationFeatureSpecification", name: h[lang], value: true })),
      offers: {
        "@type": "Offer",
        price: r.price,
        priceCurrency: "THB",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: r.price,
          priceCurrency: "THB",
          unitCode: "DAY",
        },
      },
    })),
  };
}
