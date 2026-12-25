import { l, type L } from "@/lib/i18n";

export type FloristCategory = "all" | "wreath" | "bouquet" | "basket" | "garland";

export type FloristArtId =
  | "white-moon-wreath"
  | "indigo-fan-wreath"
  | "silk-round-wreath"
  | "peach-rose-bouquet"
  | "white-lily-bouquet"
  | "pastel-tulip-bouquet"
  | "warm-getwell-basket"
  | "orchid-duo-vase"
  | "jasmine-garland"
  | "opening-stand";

export type FloristProduct = {
  id: string;
  art: FloristArtId;
  category: Exclude<FloristCategory, "all">;
  name: L;
  short: L;
  detail: L;
  size: L;
  flowers: L;
  leadTimeHours: number;
  price: number;
  tag?: L;
};

export type DeliverySlotDef = {
  id: string;
  window: string;
  label: L;
  fee: number;
};

export const FLORIST_NAV = {
  products: l("สินค้า", "Catalogue", "商品目录"),
  schedule: l("รอบจัดส่ง", "Delivery", "配送档期"),
  guide: l("วิธีสั่ง", "How to order", "订购流程"),
  contact: l("ติดต่อ", "Contact", "联系我们"),
};

export const FLORIST_COPY = {
  eyebrow: l("ร้านดอกไม้และพวงหรีดร่วมสมัย (ตัวอย่าง)", "Contemporary Florist & Wreaths (Demo)", "当代花艺与花圈（示例）"),
  heroTitle: l("ดอกไม้แห่งความระลึกถึง และทุกช่วงเวลาที่ใส่ใจ", "Flowers for remembrance and every thoughtful moment", "献给思念与每个用心时刻的花礼"),
  heroLead: l(
    "จัดด้วยดอกไม้คัดสดรายวัน พร้อมบริการถ่ายภาพผลงานจริงก่อนจัดส่ง และเขียนป้ายข้อความสุภาพตามความต้องการ (ข้อมูลและราคาทั้งหมดเป็นตัวอย่างสมมติ)",
    "Handcrafted daily with fresh blooms, pre-delivery photo confirmation, and neatly printed message ribbons. All products and prices are fictional demo data.",
    "每日精选鲜花手工制作，配送前拍照确认，并附工整礼带题字。全部商品与价格均为虚构示例。"
  ),
  ctaOrder: l("สั่งผ่าน LINE (ตัวอย่าง)", "Order via LINE (Demo)", "通过 LINE 订购（示例）"),
  ctaSchedule: l("ดูรอบจัดส่ง", "View delivery calendar", "查看配送档期"),
  heroArtTitle: l("ภาพประกอบพวงมาลัยจันทร์ ดอกบัว และเสี้ยวพระจันทร์", "Illustration of Moonlei wreath, lotus blooms and crescent moon", "月环花坊月亮莲花花环插画"),
  badgeFresh: l("คัดดอกไม้สดทุกเช้า", "Fresh stems every morning", "每日清晨鲜选花材"),
  badgePhoto: l("ส่งรูปตรวจก่อนออกรถ", "Photo proof before dispatch", "发货前实拍确认"),
  badgeRibbon: l("ออกแบบป้ายข้อความสุภาพ", "Respectful ribbon typography", "端庄礼带文字排版"),
  productsTitle: l("แคตตาล็อกดอกไม้และพวงหรีด", "Flower & Wreath Catalogue", "花礼与花圈目录"),
  productsLead: l(
    "เลือกหมวดหมู่ที่ต้องการ กดดูรายละเอียด หรือสั่งผ่านหน้าต่างจำลอง LINE เพื่อทดลองกรอกป้ายข้อความและวันเวลาจัดส่ง",
    "Filter by category, inspect details, or open the simulated LINE order dialog to preview your message ribbon and delivery slot.",
    "按分类筛选、查看详情，或打开模拟 LINE 订购弹窗预览礼带文字与配送时间。"
  ),
  scheduleTitle: l("ปฏิทินรอบจัดส่งรายวัน", "Daily Delivery Schedule", "每日配送档期日历"),
  scheduleLead: l(
    "แตะวันที่บนปฏิทินเพื่อดูรอบเวลาจัดส่งที่ว่าง ป้ายสถานะเป็นข้อมูลสมมติเพื่อสาธิตการใช้งานระบบปฏิทิน",
    "Select a date on the calendar to inspect available delivery windows. Slot statuses are fictional sample data.",
    "点击日历日期查看可预约配送时段，状态均为虚构示例数据。"
  ),
  guideTitle: l("ขั้นตอนสั่งผ่าน LINE (ตัวอย่าง)", "How Demo LINE Ordering Works", "LINE 订购示例流程"),
  guideLead: l(
    "หน้านี้จำลองข้อความแชตไว้ในหน้าเว็บเท่านั้น ไม่มีการเชื่อมต่อไปยังแอปพลิเคชันภายนอกหรือส่งข้อมูลจริง",
    "This page generates a local chat preview only. No external app is opened and no data leaves your browser.",
    "本页仅在本地生成聊天消息预览，不会跳转外部应用或发送真实数据。"
  ),
  contactTitle: l("ข้อมูลร้านตัวอย่างและโซนจัดส่ง", "Sample Shop Info & Zones", "示例门店信息与配送范围"),
  contactLead: l("ที่อยู่ เบอร์โทรศัพท์ และอีเมลด้านล่างเป็นข้อมูลสมมติทั้งหมดสำหรับเว็บตัวอย่าง", "All addresses, phone numbers, and emails below are fictional demo details.", "以下地址、电话及电子邮箱均为虚构示例信息。"),
  searchLabel: l("ค้นหาชื่อสินค้า หรือดอกไม้", "Search products or flowers", "搜索商品或花材"),
  searchPlaceholder: l("เช่น พวงหรีด, ลิลลี่, มาลัย", "e.g. wreath, lily, garland", "例如 花圈、百合、花环"),
  filterLabel: l("กรองหมวดหมู่", "Filter by category", "按分类筛选"),
  countPrefix: l("แสดง", "Showing", "显示"),
  countUnit: l("รายการ", "items", "款"),
  emptyFilter: l("ไม่พบสินค้าที่ตรงกับเงื่อนไข", "No products match your filter.", "没有符合条件的商品。"),
  resetFilter: l("ล้างตัวกรอง", "Reset filters", "重置筛选"),
  btnDetails: l("ดูรายละเอียด", "Details", "查看详情"),
  btnOrderThis: l("สั่งรายการนี้", "Order this", "订购此款"),
  leadPrefix: l("เตรียมงานล่วงหน้า", "Lead time", "需提前"),
  hoursUnit: l("ชม.", "hrs", "小时"),
  sizeLabel: l("ขนาด", "Size", "尺寸"),
  flowersLabel: l("ดอกไม้หลัก", "Key blooms", "主要花材"),
  // Calendar panel
  legendOpen: l("ว่าง", "Open", "可约"),
  legendFew: l("ใกล้เต็ม", "Few", "余少"),
  legendFull: l("เต็ม", "Full", "已满"),
  legendClosed: l("ปิด", "Closed", "店休"),
  selectedDateLabel: l("รอบจัดส่งวันที่", "Delivery windows for", "配送时段："),
  pickDateHint: l("เลือกวันที่บนปฏิทินเพื่อดูรอบเวลาที่ว่าง", "Select a date on the calendar to view available slots.", "请在日历中选择日期查看可约时段。"),
  dayClosedMsg: l("วันจันทร์ร้านปิดเพื่อพักและบำรุงห้องเย็น (ตัวอย่าง)", "Closed on Mondays for cold-room care (demo).", "周一店休维护冷库（示例）。"),
  dayFullMsg: l("รอบจัดส่งเต็มแล้ว กรุณาเลือกวันถัดไป", "All delivery windows are full. Please choose another date.", "当日档期已满，请选择其他日期。"),
  slotAvailable: l("เปิดรับจอง", "Available", "可预约"),
  slotLimited: l("เหลือ 1 คิวสุดท้าย", "Last slot", "仅剩 1 单"),
  slotFull: l("เต็ม", "Full", "已满"),
  freeFee: l("ส่งฟรี", "Free", "免运费"),
  btnBookDate: l("สั่งรอบวันนี้ผ่าน LINE (ตัวอย่าง)", "Order for this date (Demo)", "按此日期下单（示例）"),
  // Form dialog
  dialogTitle: l("สั่งผ่าน LINE (ตัวอย่าง)", "Order via LINE (Demo)", "通过 LINE 订购（示例）"),
  fieldProduct: l("เลือกสินค้า", "Product", "选择商品"),
  fieldRibbon: l("ข้อความบนป้าย / การ์ด", "Ribbon / card message", "礼带 / 贺卡文字"),
  fieldRibbonPh: l("เช่น ด้วยความอาลัยอย่างยิ่ง จากครอบครัว...", "e.g. With deepest sympathy from...", "例如 谨致深切哀思……"),
  fieldDateTime: l("วันและเวลาจัดส่ง", "Delivery date & time", "配送日期与时间"),
  fieldLocation: l("สถานที่จัดส่ง (วัด / ศาลา / อาคาร)", "Delivery location (temple / hall / venue)", "配送地点（寺庙 / 灵堂 / 大楼）"),
  fieldLocationPh: l("เช่น วัดตัวอย่าง ศาลา 5 เขตปทุมวัน (สมมติ)", "e.g. Sample Temple, Hall 5 (fictional)", "例如 示例寺庙 5 号厅（虚构）"),
  fieldSender: l("ชื่อผู้สั่ง", "Your name", "订购人姓名"),
  fieldPhone: l("เบอร์โทรติดต่อ (สมมติ)", "Phone (fictional)", "联系电话（虚构）"),
  fieldPhonePh: l("02-000-0000", "02-000-0000", "02-000-0000"),
  fieldNote: l("หมายเหตุเพิ่มเติม", "Additional notes", "补充说明"),
  fieldNotePh: l("เช่น แจ้งโทนสีที่ชอบ หรือชื่อผู้รับหน้างาน", "e.g. Preferred palette or on-site contact", "例如 偏好色系或现场联系人"),
  previewHeading: l("ตัวอย่างข้อความแชตที่จะส่ง (LINE ตัวอย่าง)", "Sample chat message preview (Demo LINE)", "将要发送的聊天消息预览（LINE 示例）"),
  previewSub: l("จำลองหน้าต่างแชตเท่านั้น ไม่ลิงก์ไป LINE จริง และไม่ส่งข้อมูลออกนอกเครื่อง", "Local chat preview only. No real LINE link is opened and nothing is sent.", "仅为本地聊天预览，不会跳转真实 LINE 或发送任何数据。"),
  shopReply: l("ขอบคุณค่ะ มาลัยจันทร์ได้รับข้อความตัวอย่างแล้ว แอดมินจะยืนยันรูปถ่ายก่อนออกรถ (ข้อความตอบกลับอัตโนมัติในหน้าตัวอย่าง ไม่มีการส่งจริง)", "Thank you! Moonlei Flowers received your sample message. In a real flow we would confirm with a photo before dispatch. (Local demo auto-reply — nothing was sent.)", "感谢您！月环花坊已收到您的示例消息。正式流程中会在发货前拍照确认。（本地示例自动回复，未真实发送）"),
  btnCopyMsg: l("คัดลอกข้อความ", "Copy message", "复制消息"),
  btnCopied: l("คัดลอกแล้ว", "Copied", "已复制"),
  btnNewOrder: l("สร้างรายการใหม่", "New order", "新建示例订单"),
  btnClearHistory: l("ล้างประวัติตัวอย่าง", "Clear demo history", "清除示例记录"),
  historyHeading: l("ประวัติการจำลองคำสั่งซื้อในเครื่องนี้", "Recent demo orders (local)", "本地示例订单记录"),
  msgHeader: l("[คำสั่งซื้อตัวอย่าง - มาลัยจันทร์]", "[Demo Order - Moonlei Flowers]", "[示例订单 - 月环花坊]"),
  msgProduct: l("สินค้า", "Item", "商品"),
  msgPrice: l("ราคาประมาณ", "Est. price", "参考价"),
  msgRibbon: l("ข้อความบนป้าย", "Ribbon text", "礼带文字"),
  msgWhen: l("วันเวลาจัดส่ง", "Delivery", "配送时间"),
  msgWhere: l("สถานที่", "Location", "地点"),
  msgFrom: l("ผู้สั่ง", "From", "订购人"),
  msgTel: l("โทร", "Tel", "电话"),
  msgNote: l("หมายเหตุ", "Note", "备注"),
  summaryPrice: l("ยอดประมาณการ", "Estimated total", "预估金额"),
  summaryMessage: l("ตัวอย่างข้อความ", "Message preview", "消息预览"),
  chatSenderLabel: l("คุณ (ผู้สั่ง)", "You (Customer)", "您（客户）"),
  chatShopLabel: l("มาลัยจันทร์ (แชตตัวอย่าง)", "Moonlei Flowers (Demo Chat)", "月环花坊（示例客服）"),
  // Guide + Contact
  phoneLabel: l("โทรศัพท์ (สมมติ)", "Phone (fictional)", "电话（虚构）"),
  phoneValue: l("02-000-0192", "02-000-0192", "02-000-0192"),
  emailLabel: l("อีเมล (สมมติ)", "Email (fictional)", "邮箱（虚构）"),
  emailValue: l("hello@moonlei-demo.example.com", "hello@moonlei-demo.example.com", "hello@moonlei-demo.example.com"),
  hoursLabel: l("เวลาเปิดทำการ", "Opening hours", "营业时间"),
  hoursValue: l("อังคาร – อาทิตย์ 07:30 – 19:30 น. (ปิดวันจันทร์)", "Tue – Sun 07:30 – 19:30 (Closed Mon)", "周二至周日 07:30 – 19:30（周一店休）"),
  addressLabel: l("ที่อยู่หน้าร้าน (สมมติ)", "Studio address (fictional)", "门店地址（虚构）"),
  addressValue: l("99/14 ซอยจันทร์เพ็ญ ถนนดอกไม้จำลอง กรุงเทพฯ 10000", "99/14 Moonpetal Lane, Sample Road, Bangkok 10000", "曼谷 10000 示例路月瓣巷 99/14（虚构）"),
  zonesTitle: l("โซนและค่าจัดส่งตัวอย่าง", "Sample Delivery Zones", "示例配送范围与运费"),
  shopAria: l("ภาพรวมห้องจัดดอกไม้มาลัยจันทร์", "Moonlei Flowers studio overview", "月环花坊花艺工坊"),
  noExternalNote: l("หมายเหตุ: ปุ่ม \"สั่งผ่าน LINE (ตัวอย่าง)\" จะเปิดแบบฟอร์มจำลองภายในเว็บเท่านั้น ไม่มีการเชื่อมลิงก์ออกไปยังแอปภายนอก", "Note: \"Order via LINE (Demo)\" opens an in-page simulation dialog only and never links to any external app.", "说明：“通过 LINE 订购（示例）”仅打开页内模拟表单，不会链接到任何外部应用。"),
};

export const FLORIST_CATEGORIES: { id: FloristCategory; label: L }[] = [
  { id: "all", label: l("ทั้งหมด", "All", "全部") },
  { id: "wreath", label: l("พวงหรีด", "Wreaths", "花圈") },
  { id: "bouquet", label: l("ช่อดอกไม้", "Bouquets", "花束") },
  { id: "basket", label: l("กระเช้า / แจกัน", "Baskets & Vases", "花篮与花瓶") },
  { id: "garland", label: l("มาลัย / งานพิธี", "Garlands & Stands", "花环与开业花架") },
];

export const FLORIST_PRODUCTS: FloristProduct[] = [
  {
    id: "fl-01",
    art: "white-moon-wreath",
    category: "wreath",
    name: l("พวงหรีดดอกไม้สดจันทราขาว", "White Moon Fresh Wreath", "白月鲜花花圈"),
    short: l("โทนขาว–ม่วงลาเวนเดอร์ สุภาพสงบ", "Calm white & soft lavender palette", "白紫素雅花色，庄重宁静"),
    detail: l("พวงหรีดทรงกลมจัดแน่นด้วยเบญจมาศขาว กล้วยไม้ และใบยูคาลิปตัส พร้อมป้ายชื่อผ้าพิมพ์คมชัดและขาตั้งไม้สีเข้ม", "Round fresh wreath featuring white chrysanthemums, orchids and eucalyptus, complete with a clean printed ribbon and dark wood tripod.", "圆形鲜花花圈，搭配白菊、兰花与尤加利叶，附清晰礼带与深色木架。"),
    size: l("เส้นผ่านศูนย์กลาง 85 ซม.", "85 cm diameter", "直径 85 厘米"),
    flowers: l("เบญจมาศขาว ลิลลี่ กล้วยไม้", "White chrysanthemum, lily, orchid", "白菊、百合、兰花"),
    leadTimeHours: 4,
    price: 2800,
    tag: l("ยอดนิยม", "Popular", "热选"),
  },
  {
    id: "fl-02",
    art: "indigo-fan-wreath",
    category: "wreath",
    name: l("พวงหรีดพัดลมมงคลสีม่วงคราม", "Indigo Fan Sympathy Wreath", "靛紫风扇花圈"),
    short: l("พัดลมขนาด 16 นิ้ว นำไปใช้ประโยชน์ต่อได้", "16-inch fan wreath ready for reuse", "16 英寸风扇花圈，可继续使用"),
    detail: l("ประดับดอกไม้ประดิษฐ์โทนม่วงคราม–เงินรอบหน้าพัดลมอุตสาหกรรมจำลอง พร้อมป้ายข้อความแบบสุภาพถอดเก็บได้", "Decorated in indigo and silver tones around a reusable 16-inch fan frame with a detachable message plaque.", "以靛紫与银白色调装饰于 16 英寸风扇框架，附可拆卸礼牌。"),
    size: l("พัดลมตั้งพื้น 16 นิ้ว", "16-inch standing fan", "16 英寸落地扇"),
    flowers: l("ไฮเดรนเยีย กุหลาบผ้า ใบเงิน", "Hydrangea, silk rose, silver leaf", "绣球、仿真玫瑰、银叶"),
    leadTimeHours: 3,
    price: 1950,
  },
  {
    id: "fl-03",
    art: "silk-round-wreath",
    category: "wreath",
    name: l("พวงหรีดผ้าไหมสุภาพทรงกลม", "Silk-Cloth Round Wreath", "素雅丝巾花圈"),
    short: l("ทนทานตลอดงาน พับเป็นผ้าคลุมได้", "Neat fabric finish, reusable after service", "端庄耐用，仪式后可再利用"),
    detail: l("จับจีบผ้าโทนชมพูหม่นและขาวนวลสลับชั้น ตกแต่งช่อดอกไม้ผ้าขนาดเล็กตรงกลาง เหมาะกับงานพิธีหลายคืน", "Layered soft-rose and ivory fabric pleats accented by a subtle botanical centerpiece, ideal for multi-day ceremonies.", "藕粉与象牙白织物褶皱层次叠搭，点缀花艺中心，适合多日仪式。"),
    size: l("เส้นผ่านศูนย์กลาง 80 ซม.", "80 cm diameter", "直径 80 厘米"),
    flowers: l("ผ้าไหมสังเคราะห์ ดอกมะลิผ้า", "Faux silk fabric, cloth jasmine", "仿丝面料、织布茉莉"),
    leadTimeHours: 3,
    price: 2400,
  },
  {
    id: "fl-04",
    art: "peach-rose-bouquet",
    category: "bouquet",
    name: l("ช่อกุหลาบพีชละมุน", "Soft Peach Rose Bouquet", "柔桃玫瑰花束"),
    short: l("กุหลาบสีพีช 15 ดอก ห่อกระดาษลินิน", "15 peach roses wrapped in linen paper", "15 枝蜜桃玫瑰，亚麻纸包装"),
    detail: l("เหมาะสำหรับวันเกิด ครบรอบ หรือแสดงความขอบคุณ ห่อด้วยกระดาษโทนครีมผูกริบบิ้นชมพูกุหลาบพร้อมการ์ดอวยพร", "Tailored for birthdays, anniversaries, or thank-you gifts. Finished with cream linen paper, rose ribbon, and a printed note card.", "适合生日、纪念日或致谢。米色亚麻纸搭配玫瑰粉丝带与祝福卡。"),
    size: l("สูง 52 ซม. กว้าง 38 ซม.", "52 cm tall × 38 cm wide", "高 52 × 宽 38 厘米"),
    flowers: l("กุหลาบพีช ยิปโซ ยูคาลิปตัส", "Peach rose, baby's breath, eucalyptus", "蜜桃玫瑰、满天星、尤加利"),
    leadTimeHours: 2,
    price: 1450,
    tag: l("ขายดี", "Bestseller", "畅销"),
  },
  {
    id: "fl-05",
    art: "white-lily-bouquet",
    category: "bouquet",
    name: l("ช่อลิลลี่ขาวหอมอ่อน", "White Lily Grace Bouquet", "清香白百合花束"),
    short: l("ลิลลี่คาซาบลังกาโทนขาวสะอาด", "Clean white lilies with subtle fragrance", "洁白百合搭配清雅香气"),
    detail: l("จัดแบบโปร่งเน้นเส้นสายใบสีเขียวเข้มตัดกับดอกลิลลี่ขาวบริสุทธิ์ สื่อถึงความจริงใจและความสบายใจ", "Airy modern arrangement pairing crisp green foliage with white lilies for a sincere, calming gesture.", "通透现代束形，深绿叶材衬托纯白百合，传递真诚与祝愿。"),
    size: l("สูง 60 ซม. กว้าง 40 ซม.", "60 cm tall × 40 cm wide", "高 60 × 宽 40 厘米"),
    flowers: l("ลิลลี่ขาว ไลเซียนทัส ใบสน", "White lily, lisianthus, foliage", "白百合、洋桔梗、配叶"),
    leadTimeHours: 3,
    price: 1650,
  },
  {
    id: "fl-06",
    art: "pastel-tulip-bouquet",
    category: "bouquet",
    name: l("ช่อทิวลิปพาสเทล 12 ดอก", "Pastel Tulip Dozen", "粉彩郁金香 12 枝"),
    short: l("ทิวลิปชมพู–ม่วงอ่อน สไตล์มินิมอล", "Pink & lilac tulips in minimal wrap", "粉紫郁金香，极简包装"),
    detail: l("คัดดอกตูมกึ่งบานเพื่อให้สดยาวนาน ห่อกระดาษใสขุ่นสองชั้นพร้อมโบว์ซาตินบางเบา", "Selected at semi-bloom stage for lasting freshness, wrapped in frosted dual-layer paper with a slim satin bow.", "甄选半开状态延长赏期，双层磨砂纸与简约缎带包装。"),
    size: l("สูง 42 ซม. กว้าง 30 ซม.", "42 cm tall × 30 cm wide", "高 42 × 宽 30 厘米"),
    flowers: l("ทิวลิปชมพู ทิวลิปม่วงอ่อน", "Pink tulip, lilac tulip", "粉色与淡紫郁金香"),
    leadTimeHours: 4,
    price: 2100,
    tag: l("มีจำนวนจำกัด", "Limited", "限量"),
  },
  {
    id: "fl-07",
    art: "warm-getwell-basket",
    category: "basket",
    name: l("กระเช้าดอกไม้เยี่ยมไข้โทนอบอุ่น", "Warm Get-Well Flower Basket", "暖色慰问花篮"),
    short: l("โทนเหลือง–ชมพูอ่อน กลิ่นไม่ฉุน", "Gentle yellow & blush, low-scent blooms", "暖黄淡粉低香花材，宜探望"),
    detail: l("ออกแบบพิเศษสำหรับมอบให้ผู้พักฟื้นหรือผู้ใหญ่ เลือกดอกไม้กลิ่นอ่อนเพื่อไม่รบกวน พร้อมกระเช้าหวายสาน", "Thoughtfully arranged with mild-fragrance blooms inside a woven rattan basket for hospital visits or elders.", "专为探望与长辈设计，选用淡香花材搭配手工藤编花篮。"),
    size: l("สูง 45 ซม. กว้าง 42 ซม.", "45 cm tall × 42 cm wide", "高 45 × 宽 42 厘米"),
    flowers: l("เยอบีร่า กุหลาบครีม คาร์เนชัน", "Gerbera, cream rose, carnation", "非洲菊、奶油玫瑰、康乃馨"),
    leadTimeHours: 3,
    price: 1800,
  },
  {
    id: "fl-08",
    art: "orchid-duo-vase",
    category: "basket",
    name: l("แจกันกล้วยไม้ฟาแลนนอปซิสคู่", "Twin Phalaenopsis Orchid Vase", "双株蝴蝶兰陶瓷盆"),
    short: l("ปลูกในกระถางเซรามิก อยู่ได้นานหลายสัปดาห์", "Potted ceramic duo with long bloom life", "陶瓷盆栽双株，花期持久"),
    detail: l("กล้วยไม้ฟาแลนนอปซิสสีขาว–แต้มม่วง 2 ก้านในแจกันเซรามิกเคลือบด้าน เหมาะตั้งโต๊ะรับแขกหรือแสดงความยินดี", "Two arching white-and-violet phalaenopsis stems seated in a matte ceramic pot, suited for offices or grand openings.", "两枝白紫双色蝴蝶兰配哑光陶瓷盆，适合礼宾或乔迁祝贺。"),
    size: l("สูง 68 ซม. กว้าง 34 ซม.", "68 cm tall × 34 cm wide", "高 68 × 宽 34 厘米"),
    flowers: l("ฟาแลนนอปซิสขาว–ม่วง มอสสด", "Phalaenopsis orchid, fresh moss", "白紫蝴蝶兰、鲜苔藓"),
    leadTimeHours: 4,
    price: 2600,
  },
  {
    id: "fl-09",
    art: "jasmine-garland",
    category: "garland",
    name: l("พวงมาลัยมะลิวันพิเศษพร้อมกล่อง", "Ceremonial Jasmine Garland", "礼盒茉莉花环"),
    short: l("ร้อยมือทรงพระจันทร์ กล่องผ้ากำมะหยี่", "Hand-strung garland in presentation box", "手工穿制花环，配礼盒"),
    detail: l("ร้อยดอกมะลิและดอกพุดสลับกลีบกุหลาบสีชมพู ประณีตสำหรับไหว้ผู้ใหญ่ งานหมั้น หรือของที่ระลึก", "Intricately woven jasmine and crown flowers accented with rose petals, presented in a keepsake box.", "茉莉与狗牙花手工编织，点缀玫瑰花瓣，适合敬长或礼仪赠礼。"),
    size: l("ยาว 32 ซม. พร้อมกล่อง", "32 cm long with box", "长 32 厘米含礼盒"),
    flowers: l("มะลิ ดอกพุด กลีบกุหลาบชมพู", "Jasmine, crown flower, rose petals", "茉莉、狗牙花、玫瑰瓣"),
    leadTimeHours: 6,
    price: 890,
  },
  {
    id: "fl-10",
    art: "opening-stand",
    category: "garland",
    name: l("ชุดดอกไม้เปิดร้านมงคลทรงสูง", "Grand Opening Flower Stand", "开业庆典高架花篮"),
    short: l("ทรงสูงสะดุดตา โทนม่วง–ชมพู–ทอง", "Statement stand in plum, rose & gold", "紫粉金配色大气高架花篮"),
    detail: l("ออกแบบเพื่อมอบในวันเปิดบริษัท เปิดร้าน หรือแสดงความยินดีทางการ มาพร้อมป้ายข้อความขนาดใหญ่เห็นชัดเจน", "Tall celebratory stand designed for grand openings and corporate milestones, featuring a bold congratulatory placard.", "专为开业庆典与商务祝贺打造，附醒目祝贺横牌。"),
    size: l("สูง 185 ซม. กว้าง 85 ซม.", "185 cm tall × 85 cm wide", "高 185 × 宽 85 厘米"),
    flowers: l("ไฮเดรนเยีย กุหลาบ ลิลลี่ ใบปาล์ม", "Hydrangea, rose, lily, palm", "绣球、玫瑰、百合、棕榈叶"),
    leadTimeHours: 6,
    price: 3500,
    tag: l("งานพิธี", "Ceremony", "庆典"),
  },
];

export const FLORIST_SLOTS: DeliverySlotDef[] = [
  { id: "morning", window: "09:00-12:00", label: l("รอบเช้า (09:00–12:00 น.)", "Morning (09:00–12:00)", "上午档 (09:00–12:00)"), fee: 0 },
  { id: "afternoon", window: "13:00-16:00", label: l("รอบบ่าย (13:00–16:00 น.)", "Afternoon (13:00–16:00)", "下午档 (13:00–16:00)"), fee: 0 },
  { id: "evening", window: "17:00-19:30", label: l("รอบเย็นก่อนสวด (17:00–19:30 น.)", "Evening (17:00–19:30)", "晚间档 (17:00–19:30)"), fee: 120 },
];

export const FLORIST_STEPS: { num: string; title: L; body: L }[] = [
  { num: "01", title: l("เลือกแบบและหมวด", "Pick a design", "挑选款式"), body: l("เลือกพวงหรีด ช่อดอกไม้ หรือมาลัย แล้วกดปุ่มสั่งผ่าน LINE (ตัวอย่าง)", "Choose a wreath, bouquet or garland, then tap Order via LINE (Demo).", "选择花圈、花束或花环，点击通过 LINE 订购（示例）。") },
  { num: "02", title: l("กรอกป้ายข้อความและวันเวลา", "Enter ribbon & time", "填写礼带与时间"), body: l("ระบุข้อความบนป้าย เลือกวันและรอบจัดส่งด้วยตัวเลือกวันที่กลาง พร้อมสถานที่", "Add your message text, select delivery date/time via the picker, and enter the venue.", "输入礼带文字、选择配送日期时间与地点。") },
  { num: "03", title: l("ตรวจข้อความแชตตัวอย่าง", "Preview chat message", "预览聊天消息"), body: l("ตรวจสอบในแท็บสรุปแล้วยืนยัน เพื่อดูตัวอย่างข้อความแชตที่จะส่ง (ไม่ส่งออกจริง)", "Review in the Summary tab and confirm to view the simulated chat text locally.", "在确认页核对后提交，即可查看本地模拟聊天消息预览。") },
];

export const FLORIST_ZONES: { name: L; fee: L; note: L }[] = [
  { name: l("โซนชั้นใน (ปทุมวัน / ราชเทวี / พญาไท)", "Central Zone (Sample)", "中心区（示例）"), fee: l("ส่งฟรี", "Free", "免运费"), note: l("จัดส่งใน 2–4 ชั่วโมง", "Delivered in 2–4 hrs", "2–4 小时送达") },
  { name: l("โซนกลาง (ลาดพร้าว / บางนา / ฝั่งธนฯ)", "Mid Zone (Sample)", "近郊区（示例）"), fee: l("120 บาท", "THB 120", "120 泰铢"), note: l("จัดส่งรอบเช้า–บ่าย–เย็น", "Morning / Afternoon / Evening", "支持全天三档配送") },
  { name: l("โซนรอบนอก (นนทบุรี / สมุทรปราการ)", "Outer Zone (Sample)", "外围区（示例）"), fee: l("250 บาท", "THB 250", "250 泰铢"), note: l("แนะนำจองล่วงหน้า 1 วัน", "Book 1 day ahead", "建议提前 1 天预订") },
];
