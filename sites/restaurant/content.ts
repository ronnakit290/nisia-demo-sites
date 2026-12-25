import type { NavItem } from "@/components/Header";
import { l, type L, type Lang } from "@/lib/i18n";
import { BASE_URL, pathOf } from "@/lib/seo";
import { getSite } from "@/lib/sites";

export type DishCategory = "all" | "appetizer" | "main" | "curry" | "dessert";
export type GalleryCategory = "all" | "dishes" | "space" | "craft";

export type DishArtId =
  | "miang-leaf"
  | "crispy-herb-roll"
  | "pomelo-salad"
  | "steamed-fish-leaf"
  | "grilled-river-prawn"
  | "pad-thai-heritage"
  | "green-curry-pot"
  | "massaman-slow"
  | "tom-yum-clay"
  | "mango-sticky"
  | "coconut-pudding"
  | "butterfly-tea";

export type GalleryArtId =
  | "dining-lanterns"
  | "banana-leaf-fish"
  | "green-curry-table"
  | "herb-mortar"
  | "courtyard-garden"
  | "mango-dessert"
  | "claypot-prawns"
  | "evening-tea";

export type Dish = {
  id: string;
  art: DishArtId;
  category: Exclude<DishCategory, "all">;
  name: L;
  short: L;
  detail: L;
  ingredients: L;
  price: number;
  spice: 0 | 1 | 2 | 3;
  vegetarian?: boolean;
  glutenFree?: boolean;
  signature?: boolean;
};

export type GalleryItem = {
  id: string;
  art: GalleryArtId;
  category: Exclude<GalleryCategory, "all">;
  title: L;
  caption: L;
  note: L;
};

export const RESTAURANT_PAGE_TITLES = {
  home: l("หน้าแรก", "Home", "首页"),
  menu: l("เมนูอาหาร", "Menu", "菜单"),
  about: l("เรื่องราวร้าน", "About", "关于我们"),
  gallery: l("แกลเลอรี", "Gallery", "图集"),
  reserve: l("จองโต๊ะ", "Reserve", "订座"),
  contact: l("ติดต่อ", "Contact", "联系我们"),
};

export function restaurantNav(lang: Lang): NavItem[] {
  return [
    { href: pathOf(lang, "restaurant"), label: RESTAURANT_PAGE_TITLES.home[lang], icon: "home" },
    { href: pathOf(lang, "restaurant", "menu"), label: RESTAURANT_PAGE_TITLES.menu[lang], icon: "menu" },
    { href: pathOf(lang, "restaurant", "about"), label: RESTAURANT_PAGE_TITLES.about[lang], icon: "about" },
    { href: pathOf(lang, "restaurant", "gallery"), label: RESTAURANT_PAGE_TITLES.gallery[lang], icon: "gallery" },
    { href: pathOf(lang, "restaurant", "reserve"), label: RESTAURANT_PAGE_TITLES.reserve[lang], icon: "reserve" },
    { href: pathOf(lang, "restaurant", "contact"), label: RESTAURANT_PAGE_TITLES.contact[lang], icon: "contact" },
  ];
}

export const REST_COPY = {
  eyebrow: l("อาหารไทยอบใบตองร่วมสมัย (ตัวอย่าง)", "Heritage Thai Dining (Demo)", "传统蕉叶泰式料理（示例）"),
  heroTitle: l("กลิ่นใบตองย่างเตาถ่าน รสชาติไทยแท้ในห้องรับประทานอาหารแสงเทียน", "Charcoal-kissed banana leaf aroma in a warm candlelit dining room", "炭火焦香蕉叶气息，温暖烛光下的泰式风味餐桌"),
  heroLead: l(
    "ครัวใบตองหอมนำสูตรเครื่องแกงตำมือและสมุนไพรสดจากสวนจำลองมาร้อยเรียงเป็นสำรับไทย 6 ภูมิภาค (ชื่อร้าน เมนู และราคาเป็นข้อมูลสมมติ)",
    "Fragrant Leaf Kitchen brings hand-pounded curry pastes and fresh garden herbs together in regional Thai dishes. Fictional demo business and prices.",
    "香叶小厨以手工捣制咖喱酱与新鲜香草呈现多地泰式风味。店名、菜单与价格均为虚构示例。"
  ),
  heroArtTitle: l("ภาพประกอบชามอาหารไทยบนใบตองและโคมทองเหลือง", "Illustration of Thai ceramic bowl on banana leaf with brass lantern", "蕉叶泰式陶碗与黄铜灯笼插画"),
  ctaReserve: l("จองโต๊ะล่วงหน้า", "Reserve a table", "提前订座"),
  ctaMenu: l("สำรวจเมนูทั้งหมด", "Explore full menu", "浏览完整菜单"),
  ctaAbout: l("อ่านเรื่องราวของเรา", "Read our story", "了解我们的故事"),
  ctaGallery: l("ชมแกลเลอรี", "View gallery", "浏览图集"),
  sigTitle: l("สำรับแนะนำประจำครัว", "Signature Dishes", "主厨招牌菜"),
  sigLead: l("สามจานเอกลักษณ์ที่สะท้อนกลิ่นใบตองและเครื่องสมุนไพรสดของครัวเรา", "Three signature creations highlighting banana-leaf roasting and fresh herbs.", "三道代表性佳肴，展现蕉叶炙烤与鲜草香气。"),
  pillarsTitle: l("หัวใจของครัวใบตองหอม", "Our Kitchen Philosophy", "厨房理念"),
  pillarsLead: l("ใส่ใจตั้งแต่การคัดใบตองสดไปจนถึงการควบคุมไฟเตาถ่าน", "Thoughtful detail from selecting fresh banana leaves to tending charcoal heat.", "从甄选鲜嫩蕉叶到掌控炭火温度，步步用心。"),
  homeCalTitle: l("ปฏิทินเปิดให้บริการและรอบสำรองโต๊ะ", "Opening & Seating Calendar", "营业与订座日历"),
  homeCalLead: l("เปิดวันอังคาร – อาทิตย์ (หยุดวันจันทร์) แตะเลือกวันที่เพื่อไปยังหน้าจองโต๊ะได้ทันที", "Open Tuesday – Sunday (closed Mondays). Tap a date to plan your reservation.", "周二至周日营业（周一店休），点击日期前往订座。"),
  // Menu
  menuTitle: l("เมนูอาหารและเครื่องดื่ม", "Food & Beverage Menu", "菜品与饮品菜单"),
  menuLead: l("กรองตามหมวด ระดับความเผ็ด หรือค้นหาชื่อจานและวัตถุดิบได้ทันที ราคาเป็นข้อมูลสมมติรวมภาษีแล้ว", "Filter by category, spice level, or search by dish name and ingredients. Demo prices.", "可按分类、辣度筛选，或搜索菜名与食材。示例价格。"),
  searchDishLabel: l("ค้นหาเมนูหรือวัตถุดิบ", "Search dish or ingredient", "搜索菜品或食材"),
  searchDishPh: l("เช่น กุ้ง, ใบตอง, มะม่วง", "e.g. prawn, leaf, mango", "例如 大虾、蕉叶、芒果"),
  dietFilterLabel: l("กรองความเผ็ด / อาหารพิเศษ", "Spice / dietary filter", "辣度与饮食筛选"),
  countPrefix: l("พบ", "Found", "共"),
  countUnit: l("เมนู", "dishes", "道菜"),
  emptyMenu: l("ไม่พบเมนูที่ตรงกับคำค้นหา", "No dishes match your filters.", "没有符合条件的菜品。"),
  resetBtn: l("ล้างตัวกรอง", "Reset filters", "重置筛选"),
  spiceLabel: l("ระดับความเผ็ด", "Spice level", "辣度"),
  ingredientsLabel: l("วัตถุดิบหลัก", "Key ingredients", "主要食材"),
  tagSig: l("แนะนำ", "Signature", "招牌"),
  tagVeg: l("มังสวิรัติ", "Vegetarian", "素食"),
  tagGf: l("ไร้กลูเตน", "Gluten-free", "无麸质"),
  spiceNames: [
    l("ไม่เผ็ด", "Mild / None", "不辣"),
    l("เผ็ดน้อย", "Gentle spice", "微辣"),
    l("เผ็ดกลาง", "Medium spice", "中辣"),
    l("เผ็ดจัดจ้าน", "Bold Thai spice", "香辣"),
  ] as [L, L, L, L],
  // About
  aboutTitle: l("เรื่องราวของครัวใบตองหอม", "The Story of Fragrant Leaf Kitchen", "香叶小厨的故事"),
  aboutLead: l("จากตำราอาหารครอบครัวสู่ห้องอาหารไทยร่วมสมัยที่คงกลิ่นอายเตาถ่านและใบตองสด", "From family recipe notebooks to a warm contemporary kitchen rooted in charcoal cooking.", "从家传食谱到保留炭火与蕉叶香气的当代泰式餐馆。"),
  aboutArtTitle: l("ภาพประกอบครกหินและสมุนไพรไทยสด", "Illustration of stone mortar and fresh Thai herbs", "石臼与新鲜泰式香草插画"),
  timelineTitle: l("เส้นทางการเติบโต (สมมติ)", "Our Fictional Journey", "发展历程（虚构）"),
  teamTitle: l("ทีมครัวและเจ้าบ้าน (สมมติ)", "Kitchen Team & Hosts (Fictional)", "厨房团队与主理人（虚构）"),
  // Gallery
  galleryTitle: l("แกลเลอรีบรรยากาศและสำรับอาหาร", "Atmosphere & Culinary Gallery", "空间与菜品图集"),
  galleryLead: l("ภาพประกอบเวกเตอร์ต้นฉบับที่วาดขึ้นเฉพาะสำหรับเว็บตัวอย่างนี้ กดที่ภาพเพื่อขยายชมและอ่านคำบรรยาย", "Original vector illustrations crafted for this demo. Tap any artwork to enlarge and read the note.", "为本示例原创绘制的矢量插画，点击可放大浏览并查看说明。"),
  prevBtn: l("ภาพก่อนหน้า", "Previous", "上一张"),
  nextBtn: l("ภาพถัดไป", "Next", "下一张"),
  // Reserve
  reserveTitle: l("สำรองโต๊ะออนไลน์ (ตัวอย่าง)", "Table Reservation (Demo)", "在线订座（示例）"),
  reserveLead: l("เลือกวันที่จากปฏิทิน รอบเวลา จำนวนแขก และโซนที่นั่ง จากนั้นกดยืนยันผ่านหน้าต่างจำลอง (ไม่ส่งข้อมูลจริง)", "Choose a date from the calendar, seating time, party size, and zone, then confirm in the dialog. No real booking is sent.", "在日历选择日期、时段、人数与座位区域，通过弹窗确认（不会真实提交）。"),
  calLegendOpen: l("ว่าง", "Open", "可订"),
  calLegendFew: l("ใกล้เต็ม", "Few", "紧张"),
  calLegendFull: l("เต็ม", "Full", "已满"),
  calLegendClosed: l("หยุด", "Closed", "店休"),
  selectDateLabel: l("วันที่เลือก", "Selected date", "已选日期"),
  selectTimeLabel: l("เลือกรอบเวลา", "Seating time", "选择时段"),
  partySizeLabel: l("จำนวนแขก", "Party size", "用餐人数"),
  guestUnit: l("ท่าน", "guests", "位"),
  zoneLabel: l("โซนที่นั่ง", "Seating zone", "座位区域"),
  closedMsg: l("ร้านหยุดทุกวันจันทร์ กรุณาเลือกวันอังคาร – อาทิตย์", "We are closed on Mondays. Please select Tuesday – Sunday.", "周一店休，请选择周二至周日。"),
  fullMsg: l("รอบโต๊ะเต็มแล้วในวันนี้ กรุณาเลือกวันอื่น", "Fully booked on this date. Please choose another day.", "当日席位已满，请选择其他日期。"),
  openReserveDialog: l("ดำเนินการจองโต๊ะ", "Continue to booking details", "填写订座信息"),
  reserveDialogTitle: l("ยืนยันการจองโต๊ะ (ตัวอย่าง)", "Confirm Table Reservation (Demo)", "确认订座信息（示例）"),
  fieldGuestName: l("ชื่อผู้จอง", "Guest name", "预订人姓名"),
  fieldPhone: l("เบอร์โทรติดต่อ (สมมติ)", "Phone (fictional)", "联系电话（虚构）"),
  fieldDate: l("วันที่จอง", "Reservation date", "预订日期"),
  fieldTime: l("เวลาที่จอง", "Seating time", "预订时间"),
  fieldNote: l("โอกาสพิเศษ / แพ้อาหาร", "Occasion / dietary notes", "特殊场合 / 忌口"),
  fieldNotePh: l("เช่น วันเกิด หรือแพ้อาหารทะเล", "e.g. Birthday or shellfish allergy", "例如 生日或海鲜过敏"),
  latestBookingTitle: l("รายการจองล่าสุดในเครื่องนี้ (ตัวอย่าง)", "Latest demo reservation (local)", "本地最新示例订座记录"),
  bookingRef: l("รหัสอ้างอิงตัวอย่าง", "Demo ref", "示例编号"),
  clearBooking: l("ล้างประวัติตัวอย่าง", "Clear demo history", "清除记录"),
  lunchLabel: l("มื้อกลางวัน", "Lunch", "午餐"),
  dinnerLabel: l("มื้อค่ำ", "Dinner", "晚餐"),
  // Contact
  contactTitle: l("ติดต่อร้านและการเดินทาง", "Contact & Directions", "联系我们与交通"),
  contactLead: l("ข้อมูลติดต่อ แผนที่ และแบบฟอร์มสอบถามด้านล่างเป็นตัวอย่างสมมติทั้งหมด ไม่ส่งข้อมูลออกนอกระบบ", "All contact details, map art, and inquiry forms below are fictional demo elements.", "以下联系信息、地图及咨询表单均为虚构示例。"),
  addressLabel: l("ที่อยู่ร้าน (สมมติ)", "Address (fictional)", "门店地址（虚构）"),
  addressValue: l("128/7 ถนนชลธีเก่า ซอยเรือนไม้ 3 กรุงเทพฯ 10200", "128/7 Old River Road, Timber Lane 3, Bangkok 10200", "曼谷 10200 老河路木屋巷 3 号 128/7（虚构）"),
  phoneLabel: l("โทรศัพท์ (สมมติ)", "Phone (fictional)", "电话（虚构）"),
  phoneValue: l("02-000-0488", "02-000-0488", "02-000-0488"),
  emailLabel: l("อีเมล (สมมติ)", "Email (fictional)", "邮箱（虚构）"),
  emailValue: l("reserve@fragrantleaf-demo.example.com", "reserve@fragrantleaf-demo.example.com", "reserve@fragrantleaf-demo.example.com"),
  hoursLabel: l("เวลาเปิดทำการ", "Opening hours", "营业时间"),
  hoursLunch: l("มื้อกลางวัน: อ. – อา. 11:30 – 14:30 น.", "Lunch: Tue – Sun 11:30 – 14:30", "午餐：周二至周日 11:30 – 14:30"),
  hoursDinner: l("มื้อค่ำ: อ. – อา. 17:30 – 22:00 น.", "Dinner: Tue – Sun 17:30 – 22:00", "晚餐：周二至周日 17:30 – 22:00"),
  hoursClosed: l("หยุดประจำทุกวันจันทร์", "Closed every Monday", "每周一店休"),
  parkingTitle: l("ที่จอดรถและการเดินทาง", "Parking & Transit", "停车与公共交通"),
  parkingText: l("มีลานจอดรถจำลองรองรับ 18 คันด้านหลังร้าน และเดินจากสถานีรถไฟฟ้าจำลองเพียง 6 นาที", "Sample parking for 18 cars behind the house, 6 minutes on foot from the demo transit station.", "店后设有示例车位 18 个，步行 6 分钟可达示例地铁站。"),
  mapTitle: l("แผนที่สังเขปสมมติบริเวณร้านครัวใบตองหอม", "Fictional neighborhood map of Fragrant Leaf Kitchen", "香叶小厨周边虚构示意图"),
  inquiryBtn: l("ส่งข้อความสอบถามจัดเลี้ยง / กลุ่มใหญ่", "Private dining / group inquiry", "包厢与团体咨询"),
  inquiryDialogTitle: l("สอบถามข้อมูลเพิ่มเติม (ตัวอย่าง)", "Send an Inquiry (Demo)", "发送咨询（示例）"),
  inquiryMsgLabel: l("รายละเอียดที่ต้องการสอบถาม", "Inquiry message", "咨询内容"),
  inquirySaved: l("บันทึกข้อความตัวอย่างเรียบร้อยแล้ว (ไม่ได้ส่งจริง)", "Your sample inquiry was recorded locally (nothing was sent).", "已本地记录您的示例咨询（未真实发送）。"),
  prefDateLabel: l("วันที่ต้องการ (ไม่บังคับ)", "Preferred date (optional)", "意向日期（可选）"),
  // Shared
  priceRange: l("200–900 บาท", "THB 200–900", "200–900 泰铢"),
  cuisine: l("อาหารไทย", "Thai Cuisine", "泰国菜"),
};

export const DISH_CATEGORIES: { id: DishCategory; label: L }[] = [
  { id: "all", label: l("ทั้งหมด", "All", "全部") },
  { id: "appetizer", label: l("เรียกน้ำย่อย", "Appetizers", "前菜") },
  { id: "main", label: l("จานหลัก", "Mains", "主菜") },
  { id: "curry", label: l("แกงและต้ม", "Curries & Soups", "咖喱与汤") },
  { id: "dessert", label: l("ของหวาน / เครื่องดื่ม", "Desserts & Drinks", "甜点与饮品") },
];

export const DIET_FILTERS: { value: string; label: L }[] = [
  { value: "all", label: l("ทุกรสชาติ / ทุกประเภท", "All spice & diets", "全部辣度与类型") },
  { value: "mild", label: l("ไม่เผ็ด – เผ็ดน้อย", "Mild only", "不辣或微辣") },
  { value: "spicy", label: l("เผ็ดกลาง – เผ็ดจัด", "Medium to spicy", "中辣或香辣") },
  { value: "veg", label: l("มังสวิรัติ", "Vegetarian", "素食") },
  { value: "gf", label: l("ไร้กลูเตน", "Gluten-free", "无麸质") },
];

export const REST_DISHES: Dish[] = [
  {
    id: "rs-01", art: "miang-leaf", category: "appetizer",
    name: l("เมี่ยงใบตองกรอบสมุนไพร", "Crispy Herb Miang Bites", "香叶脆口蜜叶卷"),
    short: l("ใบชะพลูและเครื่องเคียงราดน้ำเมี่ยงน้ำตาลโตนดเคี่ยว", "Betel leaves with palm-sugar tamarind glaze", "蒌叶搭配慢熬棕榈糖罗望子酱"),
    detail: l("คำเปิดสำรับที่รวมความหอมของขิง มะพร้าวคั่วเตาถ่าน ถั่วลิสงคั่ว และส้มโอ รสหวานอมเปรี้ยวกลมกล่อม", "A fragrant opening bite combining ginger, toasted coconut, roasted peanuts and pomelo with bright tamarind sweetness.", "开胃小点，汇集姜丝、炭烤椰蓉、花生与柚粒，酸甜均衡。"),
    ingredients: l("ใบชะพลู มะพร้าวคั่ว ขิง ส้มโอ น้ำตาลโตนด", "Betel leaf, toasted coconut, ginger, pomelo, palm sugar", "蒌叶、烤椰蓉、姜、柚子、棕榈糖"),
    price: 220, spice: 0, vegetarian: true, glutenFree: true,
  },
  {
    id: "rs-02", art: "crispy-herb-roll", category: "appetizer",
    name: l("ปอเปี๊ยะสมุนไพรใบโหระพา", "Basil & Mushroom Spring Rolls", "九层塔菌菇脆卷"),
    short: l("เสิร์ฟพร้อมน้ำจิ้มบ๊วยส้มจี๊ดทำเอง", "Served with house calamansi-plum dip", "配自制金桔酸梅蘸酱"),
    detail: l("ไส้เห็ดหอมคั่วกระเทียม วุ้นเส้น และใบโหระพาไทย ห่อบางทอดกรอบไม่อมน้ำมัน", "Shiitake mushrooms, glass noodles and Thai basil wrapped thin and crisped golden.", "香菇、粉丝与泰式罗勒入馅，薄皮金黄酥脆。"),
    ingredients: l("เห็ดหอม วุ้นเส้น โหระพา แป้งบาง น้ำจิ้มบ๊วย", "Shiitake, glass noodles, basil, thin wrapper, plum sauce", "香菇、粉丝、罗勒、春卷皮、酸梅酱"),
    price: 240, spice: 0, vegetarian: true,
  },
  {
    id: "rs-03", art: "pomelo-salad", category: "appetizer",
    name: l("ยำส้มโอกุ้งย่างตะไคร้", "Charred Prawn & Pomelo Salad", "香茅烤虾柚子沙拉"),
    short: l("น้ำยำกะทิอ่อนและหอมเจียวกรอบ", "Light coconut-lime dressing with crispy shallots", "轻椰奶青柠拌汁与酥炸红葱"),
    detail: l("ส้มโอเนื้อแน่นคลุกกับกุ้งย่างกลิ่นถ่านและพริกเผาเคี่ยวเอง รสสดชื่นกำลังดี", "Juicy pomelo segments tossed with charcoal-grilled prawns and house chili jam.", "饱满柚肉搭配炭烤鲜虾与自制辣酱，清爽开胃。"),
    ingredients: l("ส้มโอ กุ้ง ตะไคร้ หอมเจียว น้ำมะนาว", "Pomelo, prawn, lemongrass, crispy shallot, lime", "柚子、鲜虾、香茅、炸红葱、青柠"),
    price: 320, spice: 1, glutenFree: true,
  },
  {
    id: "rs-04", art: "steamed-fish-leaf", category: "main",
    name: l("ปลากะพงอบใบตองเตาถ่าน", "Banana-Leaf Charcoal Sea Bass", "炭烤蕉叶蒸鲈鱼"),
    short: l("เมนูซิกเนเจอร์ หอมเครื่องแกงและโหระพาสด", "Signature parcel scented with basil & lime leaf", "招牌菜，融合九层塔与柠檬叶香气"),
    detail: l("เนื้อปลากะพงสดห่อใบตองสองชั้นพร้อมกะทิข้นและสมุนไพรพื้นบ้าน อบจนใบตองส่งกลิ่นหอมอ่อน", "Fresh sea bass gently wrapped in double banana leaves with coconut cream and herbs, roasted over glowing embers.", "新鲜海鲈鱼配浓椰浆与香草，双层蕉叶包裹炭火慢炙。"),
    ingredients: l("ปลากะพง ใบตอง กะทิ ใบมะกรูด โหระพา", "Sea bass, banana leaf, coconut cream, kaffir lime, basil", "鲈鱼、蕉叶、椰浆、柠檬叶、罗勒"),
    price: 490, spice: 2, glutenFree: true, signature: true,
  },
  {
    id: "rs-05", art: "grilled-river-prawn", category: "main",
    name: l("กุ้งแม่น้ำเผาเกลือสมุนไพร", "Salt-Crusted River Prawn", "草本盐烤河虾"),
    short: l("เสิร์ฟพร้อมน้ำจิ้มซีฟู้ดมะนาวแป้นคั้นสด", "With bright green chili-lime seafood sauce", "配现挤青柠泰式海鲜蘸酱"),
    detail: l("กุ้งแม่น้ำตัวใหญ่ย่างบนตะแกรงถ่านไม้ลำไย เนื้อเด้งมันเยิ้ม เสิร์ฟร้อนบนใบตองสด", "Large river prawns kissed by fruitwood charcoal and served piping hot atop fresh banana leaf.", "肥美河虾以果木炭烤制，铺于鲜蕉叶上热腾腾上桌。"),
    ingredients: l("กุ้งแม่น้ำ เกลือสมุนไพร กระเทียม มะนาว", "River prawn, herb salt, garlic, fresh lime", "河虾、香草盐、蒜、鲜青柠"),
    price: 780, spice: 2, glutenFree: true, signature: true,
  },
  {
    id: "rs-06", art: "pad-thai-heritage", category: "main",
    name: l("ผัดไทยเส้นจันท์ห่อใบตอง", "Leaf-Wrapped Heritage Pad Thai", "蕉叶古法炒泰粉"),
    short: l("น้ำมะขามเปียกคั่วเตาถ่าน เสิร์ฟกับหัวปลีสด", "Charcoal-wok tamarind noodles & banana blossom", "炭火罗望子酱炒粉，配新鲜香蕉花"),
    detail: l("ผัดไฟแรงทีละจานด้วยเส้นจันท์เหนียวนุ่ม เต้าหู้เหลือง หอมแดง และกุ้งแห้งชั้นดี", "Wok-tossed to order with chewy Chanthaburi rice noodles, yellow tofu, shallots and tamarind glaze.", "单锅猛火现炒，米线弹牙，配黄豆腐与罗望子酱。"),
    ingredients: l("เส้นจันท์ น้ำมะขาม เต้าหู้ ถั่วลิสง ใบกุยช่าย", "Rice noodles, tamarind, tofu, peanuts, garlic chives", "米粉、罗望子、豆腐、花生、韭菜"),
    price: 290, spice: 0,
  },
  {
    id: "rs-07", art: "green-curry-pot", category: "curry",
    name: l("แกงเขียวหวานหม้อดินมะเขือเปราะ", "Clay-Pot Green Curry", "陶锅绿咖喱"),
    short: l("พริกแกงตำมือทุกเช้า เลือกเนื้อสัตว์หรือเต้าหู้ได้", "Hand-pounded paste with chicken or tofu", "每日现捣咖喱酱，可选鸡肉或豆腐"),
    detail: l("หัวกะทิคั้นสดเคี่ยวจนแตกมันหอม ใส่ใบโหระพาและพริกชี้ฟ้าแดง เสิร์ฟในหม้อดินเก็บความร้อน", "Freshly pressed coconut cream simmered with morning-pounded green chili paste in a warming clay pot.", "现榨椰浆熬出香气，加入罗勒与红椒，陶锅保温上桌。"),
    ingredients: l("พริกแกงเขียวหวาน กะทิ มะเขือเปราะ โหระพา", "Green curry paste, coconut milk, Thai eggplant, basil", "绿咖喱酱、椰奶、泰式小茄子、罗勒"),
    price: 360, spice: 3, glutenFree: true, signature: true,
  },
  {
    id: "rs-08", art: "massaman-slow", category: "curry",
    name: l("มัสมั่นเคี่ยวนานเครื่องเทศคั่ว", "Slow-Braised Massaman Curry", "慢炖玛莎曼咖喱"),
    short: l("หอมลูกกระวาน อบเชย และมันฝรั่งเนื้อเนียน", "Warm cardamom, cinnamon & tender potato", "小豆蔻、肉桂与绵软土豆香气浓郁"),
    detail: l("เคี่ยวไฟอ่อนกว่า 3 ชั่วโมงจนเนื้อและเครื่องเทศเข้ากันดี รสนุ่มลึกหวานมันกำลังเหมาะ", "Gently braised for three hours so whole toasted spices meld into a velvety sauce.", "小火慢炖三小时，香料与汤汁充分融合，醇厚温润。"),
    ingredients: l("เครื่องเทศคั่ว กะทิ มันฝรั่ง หอมแดง ถั่วลิสง", "Toasted spices, coconut milk, potato, shallot, peanut", "烤香料、椰奶、土豆、红葱、花生"),
    price: 390, spice: 1, glutenFree: true,
  },
  {
    id: "rs-09", art: "tom-yum-clay", category: "curry",
    name: l("ต้มยำน้ำใสเห็ดและสมุนไพรสวน", "Clear Herbal Tom Yum", "清汤香草冬阴功"),
    short: l("ซุปร้อนรสเปรี้ยวเผ็ดสดชื่น เลือกสูตรมังสวิรัติได้", "Bright sour-spicy broth, vegetarian option available", "酸辣清爽热汤，可做素食版"),
    detail: l("น้ำซุปเคี่ยวข่า ตะไคร้ ใบมะกรูด และเห็ดฟาง ปรุงมะนาวสดก่อนยกเสิร์ฟ", "Aromatic broth infused with galangal, lemongrass, kaffir lime and straw mushrooms, finished with fresh lime.", "南姜、香茅、柠檬叶与草菇熬煮，出锅前挤入鲜青柠。"),
    ingredients: l("ข่า ตะไคร้ ใบมะกรูด เห็ดฟาง พริกขี้หนู", "Galangal, lemongrass, kaffir lime, straw mushroom, chili", "南姜、香茅、柠檬叶、草菇、小米辣"),
    price: 340, spice: 2, vegetarian: true, glutenFree: true,
  },
  {
    id: "rs-10", art: "mango-sticky", category: "dessert",
    name: l("ข้าวเหนียวมะม่วงน้ำดอกไม้กะทิอุ่น", "Warm Coconut Mango Sticky Rice", "温热椰浆芒果糯米饭"),
    short: l("ข้าวเหนียวเขี้ยวงูมูลใหม่ ราดกะทิหอมเกลือทะเล", "Silky glutinous rice with lightly salted cream", "新蒸香糯米配微咸浓椰浆"),
    detail: l("คัดมะม่วงสุกหวานธรรมชาติ เสิร์ฟคู่ข้าวเหนียวมูนนุ่มและถั่วทองคั่วกรอบ", "Naturally sweet ripe mango beside freshly steamed sweet sticky rice and crisp toasted mung beans.", "甄选自然熟甜芒果，搭配软糯椰香糯米与脆绿豆仁。"),
    ingredients: l("มะม่วงน้ำดอกไม้ ข้าวเหนียว กะทิ ถั่วทอง", "Ripe mango, glutinous rice, coconut cream, mung bean", "芒果、糯米、椰浆、脆绿豆"),
    price: 195, spice: 0, vegetarian: true, glutenFree: true,
  },
  {
    id: "rs-11", art: "coconut-pudding", category: "dessert",
    name: l("ขนมถ้วยใบเตยน้ำตาลโตนด", "Pandan & Palm-Sugar Coconut Cups", "班兰棕榈糖椰奶糕"),
    short: l("นึ่งใหม่ร้อน ๆ หน้ากะทิเค็มมัน", "Freshly steamed two-layer coconut delicacy", "现蒸双层班兰椰奶甜点"),
    detail: l("เสิร์ฟ 4 ถ้วยต่อชุด กลิ่นใบเตยคั้นสดตัดกับหน้ากะทิเนื้อเนียน", "Four warm ceramic cups per serving combining fresh pandan jelly with rich salted coconut topping.", "每份四小盏，清香班兰底搭配咸甜丝滑椰奶层。"),
    ingredients: l("ใบเตย แป้งข้าวเจ้า กะทิ น้ำตาลโตนด", "Pandan, rice flour, coconut milk, palm sugar", "班兰叶、粘米粉、椰奶、棕榈糖"),
    price: 140, spice: 0, vegetarian: true, glutenFree: true,
  },
  {
    id: "rs-12", art: "butterfly-tea", category: "dessert",
    name: l("ชาอัญชันมะนาวตะไคร้เย็น", "Iced Butterfly-Pea Lemongrass Tea", "冰蝶豆花香茅青柠茶"),
    short: l("ไม่เติมสีสังเคราะห์ หอมสมุนไพรชื่นใจ", "Natural botanical infusion with gentle honey", "天然草本茶汤，微甜蜂蜜"),
    detail: l("ต้มตะไคร้สดผสมดอกอัญชันตากแห้ง เสิร์ฟพร้อมมะนาวฝานและน้ำแข็งใส", "Steeped lemongrass and dried butterfly-pea blossoms brightened with fresh lime.", "新鲜香茅与蝶豆花浸泡，点缀青柠片冰爽解腻。"),
    ingredients: l("ดอกอัญชัน ตะไคร้ มะนาว น้ำผึ้ง", "Butterfly pea, lemongrass, lime, honey", "蝶豆花、香茅、青柠、蜂蜜"),
    price: 120, spice: 0, vegetarian: true, glutenFree: true,
  },
];

export const REST_PILLARS: { num: string; title: L; body: L }[] = [
  { num: "01", title: l("สมุนไพรสดตัดทุกเช้า", "Morning-cut herbs", "清晨鲜采香草"), body: l("คัดข่า ตะไคร้ ใบมะกรูด และใบตองอ่อนจากแปลงสมมติก่อนเริ่มเตรียมครัว", "Galangal, lemongrass, kaffir lime and young banana leaves prepared daily.", "每日开厨前精选南姜、香茅、柠檬叶与嫩蕉叶。") },
  { num: "02", title: l("เครื่องแกงตำมือ", "Hand-pounded pastes", "石臼手工捣酱"), body: l("โขลกด้วยครกหินเพื่อให้ได้น้ำมันหอมระเหยตามธรรมชาติ ไม่ใช้ผงสำเร็จรูป", "Pounded in stone mortars to release deep natural aromatic oils.", "以石臼现捣释放天然精油香气，绝不使用即食粉料。") },
  { num: "03", title: l("เตาถ่านไฟอ่อน", "Slow charcoal heat", "温润炭火炙烤"), body: l("ย่างและอบใบตองบนถ่านไม้ผลเพื่อกลิ่นหอมละมุนที่เป็นเอกลักษณ์", "Fruitwood charcoal imparts a subtle smoky warmth beneath every leaf parcel.", "果木炭火慢烤，赋予每道蕉叶菜品独特焦香。") },
];

export const REST_TIMELINE: { year: string; title: L; text: L }[] = [
  { year: "2014", title: l("สมุดสูตรของคุณยาย (สมมติ)", "The family notebook (fictional)", "外婆的手写食谱（虚构）"), text: l("เริ่มต้นจากการรวบรวมสูตรแกงและกับข้าวพื้นบ้าน 18 จานในบ้านไม้ริมคลองจำลอง", "Started with 18 family recipes gathered inside a fictional riverside timber home.", "始于虚构河畔木屋中整理出的 18 道家传菜谱。") },
  { year: "2018", title: l("เปิดเรือนอาหาร 8 โต๊ะแรก", "First eight-table dining room", "初创八桌小馆"), text: l("เปิดรับเฉพาะมื้อค่ำด้วยแนวคิดครัวเปิดให้แขกได้กลิ่นใบตองย่างสดใหม่", "Opened for dinner only with an open hearth showcasing banana-leaf roasting.", "仅设晚餐时段，以开放式炭炉呈现现烤蕉叶料理。") },
  { year: "2022", title: l("เพิ่มห้องส่วนตัวและแปลงสมุนไพร", "Private room & herb courtyard", "增设包厢与香草庭院"), text: l("ขยายพื้นที่รองรับครอบครัวและงานสังสรรค์ พร้อมสวนผักสวนครัวข้างร้าน", "Expanded with a private dining room and a small culinary herb courtyard.", "扩建家庭包厢并在庭院种植常用香草。") },
  { year: "2026", title: l("เปิดจองออนไลน์ตัวอย่าง 3 ภาษา", "Trilingual demo site launch", "三语示例网站上线"), text: l("เปิดตัวหน้าเว็บตัวอย่างครบ TH / EN / CN พร้อมปฏิทินสำรองโต๊ะและเมนูค้นหาได้", "Launched this TH / EN / CN demo experience with live calendar booking and menu filters.", "上线泰英中三语示例网站，配备日历订座与可搜索菜单。") },
];

export const REST_TEAM: { initials: string; name: L; role: L; bio: L }[] = [
  { initials: "SP", name: l("เชฟสมฤดี พิมล (สมมติ)", "Chef Somrudee Pimon (fictional)", "素姆如迪主厨（虚构）"), role: l("หัวหน้าเชฟและผู้ดูแลสูตรเครื่องแกง", "Head Chef & Curry Master", "行政主厨与咖喱总监"), bio: l("หลงใหลการจับคู่เครื่องเทศพื้นบ้านและเทคนิคการอบใบตองเตาถ่าน", "Specializes in regional spice blending and charcoal banana-leaf parcels.", "擅长各地香料调配与炭火蕉叶烹调技法。") },
  { initials: "PW", name: l("เชฟภูริต วัฒนา (สมมติ)", "Chef Phurit Wattana (fictional)", "普里特主厨（虚构）"), role: l("เชฟขนมไทยและเครื่องดื่มสมุนไพร", "Pastry & Herbal Drink Chef", "泰式甜点与草本饮品主厨"), bio: l("รังสรรค์ขนมไทยกะทิสดและชาดอกไม้ที่ลดหวานอย่างพอดี", "Crafts balanced coconut desserts and botanical infusions.", "专注减糖平衡的椰香甜点与花草茶饮。") },
  { initials: "CK", name: l("คุณชลธิชา กาญจนา (สมมติ)", "Chonthicha Kanchana (fictional)", "春提查经理（虚构）"), role: l("ผู้จัดการห้องอาหารและการต้อนรับ", "Dining Room Host Manager", "餐厅经理与礼宾主理"), bio: l("ดูแลจังหวะการเสิร์ฟ แสงเทียน และบรรยากาศอบอุ่นให้แขกทุกโต๊ะ", "Curates seating pace, candlelight warmth, and gracious table hospitality.", "统筹上菜节奏、烛光氛围与宾客款待。") },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: L }[] = [
  { id: "all", label: l("ทั้งหมด", "All", "全部") },
  { id: "dishes", label: l("สำรับอาหาร", "Dishes", "菜品") },
  { id: "space", label: l("บรรยากาศร้าน", "Dining Space", "空间") },
  { id: "craft", label: l("งานครัว", "Kitchen Craft", "匠心") },
];

export const REST_GALLERY: GalleryItem[] = [
  { id: "gl-01", art: "dining-lanterns", category: "space", title: l("โคมทองเหลืองห้องอาหารหลัก", "Brass Lantern Main Room", "主厅黄铜灯影"), caption: l("แสงไฟสีอำพันตัดกับผนังไม้สักเข้ม", "Amber glow over dark teak panelling", "琥珀暖光映衬深色柚木墙面"), note: l("ออกแบบให้มีระยะห่างระหว่างโต๊ะที่พอเหมาะสำหรับบทสนทนามื้อค่ำ", "Spaced thoughtfully for relaxed evening conversation.", "合理桌距设计，适合悠然晚餐聚会。") },
  { id: "gl-02", art: "banana-leaf-fish", category: "dishes", title: l("ปลากะพงอบใบตองเปิดห่อ", "Steamed Sea Bass Unveiling", "开包蕉叶蒸鲈鱼"), caption: l("ไอน้ำหอมใบตองและใบมะกรูดลอยขึ้นทันทีที่เสิร์ฟ", "Fragrant steam rising as the leaf parcel opens", "揭开蕉叶瞬间的鲜香热气"), note: l("ห่อด้วยใบตองอ่อนสองชั้นเพื่อให้เนื้อปลาชุ่มฉ่ำ", "Double-wrapped to lock in delicate moisture.", "双层嫩蕉叶锁住鱼肉鲜嫩汁水。") },
  { id: "gl-03", art: "green-curry-table", category: "dishes", title: l("แกงเขียวหวานหม้อดิน", "Clay-Pot Green Curry", "陶锅绿咖喱"), caption: l("เสิร์ฟพร้อมข้าวหอมมะลิหุงนุ่มในโถเซรามิก", "Served beside fragrant jasmine rice", "佐以现蒸茉莉香米饭"), note: l("เคี่ยวเครื่องแกงสีเขียวมรกตกับกะทิคั้นสดทุกวัน", "Simmered daily with vibrant hand-pounded green chili paste.", "每日现捣翠绿咖喱酱与鲜椰浆熬煮。") },
  { id: "gl-04", art: "herb-mortar", category: "craft", title: l("ครกหินและเครื่องเทศเช้า", "Morning Mortar & Spices", "晨间石臼与香料"), caption: l("ข่า ตะไคร้ พริก และกระเทียมเตรียมตำมือ", "Galangal, lemongrass, chili and garlic ready to pound", "备齐南姜、香茅、辣椒与蒜头"), note: l("ขั้นตอนสำคัญที่กำหนดความหอมเฉพาะของแต่ละหม้อแกง", "The essential ritual shaping each curry's character.", "决定每锅咖喱风味灵魂的关键工序。") },
  { id: "gl-05", art: "courtyard-garden", category: "space", title: l("ระเบียงสวนใบตองยามเย็น", "Evening Leaf Courtyard", "傍晚蕉叶庭院"), caption: l("มุมนั่งลมเย็นข้างพุ่มตะไคร้และโคมสนาม", "Breezy terrace bordered by herbs and lamps", "微风庭院席位，四周香草环绕"), note: l("เหมาะสำหรับเครื่องดื่มเปิดมื้อก่อนย้ายเข้ามื้อหลัก", "Ideal for sunset herbal drinks before dinner.", "适合日落前小酌草本茶饮。") },
  { id: "gl-06", art: "mango-dessert", category: "dishes", title: l("ข้าวเหนียวมะม่วงน้ำดอกไม้", "Mango Sticky Rice Plate", "芒果糯米饭摆盘"), caption: l("สีทองสดใสตัดกับจานดินเผาเข้ม", "Golden mango plated on dark stoneware", "金黄芒果映衬深色炻器餐盘"), note: l("ปิดท้ายมื้อด้วยความหวานละมุนและกลิ่นกะทิอุ่น", "A serene finish of ripe mango and warm salted cream.", "以自然甜香与微咸椰浆收尾。") },
  { id: "gl-07", art: "claypot-prawns", category: "dishes", title: l("กุ้งแม่น้ำเผาเตาถ่าน", "Charcoal River Prawns", "炭烤河虾拼盘"), caption: l("เปลือกส้มเกรียมหอมเสิร์ฟบนใบตองสด", "Blistered shells laid over fresh banana leaf", "鲜红微焦虾壳置于青翠蕉叶"), note: l("ย่างด้วยไฟถ่านไม้ผลเพื่อรักษารสหวานธรรมชาติของกุ้ง", "Grilled gently to highlight natural sweetness.", "果木微火保留虾肉原本清甜。") },
  { id: "gl-08", art: "evening-tea", category: "craft", title: l("ชุดชาสมุนไพรยามค่ำ", "Evening Herbal Tea Set", "晚间草本茶具"), caption: l("รินชาอัญชันสีครามอุ่นในกาเซรามิก", "Pouring deep indigo butterfly-pea tea", "陶瓷茶壶倾倒靛蓝蝶豆花茶"), note: l("เสิร์ฟคู่ขนมถ้วยใบเตยในบรรยากาศสงบหลังอาหาร", "Paired with steamed pandan cups for a calm close.", "搭配温热班兰椰奶糕，舒缓身心。") },
];

export const REST_SLOTS = {
  lunch: ["11:30", "12:00", "12:30", "13:00", "13:30"],
  dinner: ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"],
};

export const REST_ZONES: { value: string; label: L }[] = [
  { value: "main", label: l("ห้องแอร์ด้านใน (แสงเทียน)", "Indoor Candlelit Hall", "室内烛光大厅") },
  { value: "garden", label: l("ระเบียงสวนใบตอง", "Banana-Leaf Courtyard", "蕉叶庭院露台") },
  { value: "counter", label: l("บาร์หน้าครัวเตาถ่าน", "Open Hearth Counter", "开放炭炉吧台") },
  { value: "private", label: l("ห้องส่วนตัว (6–12 ท่าน)", "Private Dining Room (6–12)", "私密包厢（6–12 位）") },
];

export const REST_PARTY_OPTIONS: { value: string; label: L }[] = Array.from({ length: 12 }, (_, i) => ({
  value: String(i + 1),
  label: l(`${i + 1} ท่าน`, `${i + 1} ${i === 0 ? "guest" : "guests"}`, `${i + 1} 位`),
}));

export function restaurantBaseJsonLd(lang: Lang, page = "") {
  const site = getSite("restaurant");
  return {
    "@type": "Restaurant",
    name: site.name[lang],
    description: site.summary[lang],
    url: `${BASE_URL}${pathOf(lang, "restaurant", page)}`,
    servesCuisine: REST_COPY.cuisine[lang],
    priceRange: REST_COPY.priceRange[lang],
    telephone: REST_COPY.phoneValue[lang],
    email: REST_COPY.emailValue[lang],
    acceptsReservations: true,
    hasMenu: `${BASE_URL}${pathOf(lang, "restaurant", "menu")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: REST_COPY.addressValue[lang],
      addressCountry: "TH",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:30",
        closes: "14:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "17:30",
        closes: "22:00",
      },
    ],
  };
}
