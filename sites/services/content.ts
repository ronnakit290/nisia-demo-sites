import { l, type L } from "@/lib/i18n";

export type DocTypeId = "official" | "contract" | "technical" | "marketing" | "visa" | "interpretation";
export type PairId = "th-en" | "en-th" | "th-zh" | "zh-th" | "en-zh" | "zh-en";
export type UrgencyId = "standard" | "express" | "urgent";

export type ServiceItem = {
  id: string;
  code: string;
  docType: DocTypeId;
  name: L;
  desc: L;
  startPrice: number;
  unit: L;
  turnaroundDays: number;
};

export const SERVICES_TEXT = {
  nav: {
    services: l("บริการ", "Services", "服务项目"),
    pricing: l("ประเมินราคา", "Estimate", "价格估算"),
    process: l("ขั้นตอน", "Process", "流程"),
    calendar: l("วันรับ-ส่ง", "Schedule", "排期"),
    faq: l("คำถาม", "FAQ", "常见问题"),
  },
  hero: {
    masthead: l("TH · EN · CN · สำนักงานแปลและที่ปรึกษาตัวอย่าง", "TH · EN · CN · Sample Translation & Advisory House", "泰 · 英 · 中 · 示例翻译与咨询事务所"),
    issue: l("ฉบับสาธิต 2026", "DEMO EDITION 2026", "演示版 2026"),
    title: l("เชื่อมความหมายข้ามภาษาอย่างชัดเจนและแม่นยำ", "Clear Translation & Advisory Across Thai, English, and Chinese", "精准衔接泰、英、中三语的文件翻译与咨询"),
    lead: l(
      "สะพานคำรับแปลเอกสารราชการ สัญญาธุรกิจ คู่มือเทคนิค และให้คำปรึกษาการเตรียมเอกสารข้ามประเทศ แจ้งราคาเริ่มต้นและกำหนดส่งชัดเจนก่อนเริ่มงาน (ข้อมูลทั้งหมดเป็นของสมมติ)",
      "Wordbridge handles official certificates, business contracts, technical manuals, and cross-border document prep with transparent starting fees and clear delivery dates. All data shown is fictional.",
      "文桥提供官方证明、商业合同、技术手册翻译及跨境文件准备咨询，报价与交期透明（本页信息均为虚构示例）。"
    ),
    ctaRequest: l("ส่งคำขอประเมินราคา", "Request an Estimate", "提交估价申请"),
    ctaSchedule: l("ดูปฏิทินรับ-ส่งงาน", "View Delivery Schedule", "查看接单与交付日历"),
    svgTitle: l("แผนภาพสะพานภาษาเชื่อมเอกสาร ไทย อังกฤษ จีน", "Architectural bridge diagram connecting TH, EN, and CN documents", "连接泰、英、中三语文件的桥梁示意图"),
  },
  services: {
    index: "I.",
    title: l("บริการและราคาเริ่มต้น", "Services & Starting Fees", "服务范围与起步价"),
    lead: l(
      "ราคาจริงขึ้นอยู่กับจำนวนคำ ความซับซ้อนของรูปแบบ และกำหนดส่งด่วน (ราคาทั้งหมดเป็นของสมมติ)",
      "Final fees depend on word count, layout complexity, and urgency. All listed fees are fictional starting rates.",
      "最终费用取决于字数、排版复杂度与加急等级，所列均为虚构起步价。"
    ),
    fromLabel: l("เริ่มต้น", "From", "起"),
    turnaroundLabel: l("ใช้เวลาประมาณ", "Typical", "参考周期"),
    daysUnit: l("วันทำการ", "business days", "个工作日"),
    requestBtn: l("ใช้บริการนี้", "Estimate This", "选择估价"),
    items: [
      {
        id: "sv-01",
        code: "TR-01",
        docType: "official",
        name: l("แปลเอกสารราชการและรับรองคำแปล", "Official Certificate Translation", "官方证件与证明文件翻译"),
        desc: l("ทะเบียนบ้าน สูติบัตร ใบเปลี่ยนชื่อ-สกุล หนังสือรับรองบริษัท พร้อมจัดรูปแบบเทียบเคียงต้นฉบับ", "Civil records, registrations, and company certificates formatted cleanly to mirror originals.", "户口簿、出生证明、公司注册文件等，保留原件版式结构。"),
        startPrice: 450,
        unit: l("หน้า", "page", "页"),
        turnaroundDays: 2,
      },
      {
        id: "sv-02",
        code: "TR-02",
        docType: "contract",
        name: l("แปลสัญญาธุรกิจและเอกสารกฎหมาย", "Business Contract & Legal Translation", "商业合同与法律文件翻译"),
        desc: l("สัญญาร่วมทุน บันทึกข้อตกลง NDA นโยบายภายใน ตรวจทานสองชั้นโดยนักแปลและบรรณาธิการ", "Joint ventures, NDAs, agreements, and policies with two-step translator and editor review.", "合资协议、保密协议与企业制度，采用译员+审校双层把关。"),
        startPrice: 950,
        unit: l("หน้า", "page", "页"),
        turnaroundDays: 4,
      },
      {
        id: "sv-03",
        code: "TR-03",
        docType: "technical",
        name: l("แปลคู่มือเทคนิคและเอกสารโรงงาน", "Technical & Manufacturing Manuals", "技术手册与工业文档翻译"),
        desc: l("คู่มือเครื่องจักร SOP ความปลอดภัย และสเปกวิศวกรรม รักษาคำศัพท์เฉพาะให้ตรงกันทั้งเล่ม", "Machinery guides, SOPs, and engineering specs with consistent glossary control.", "设备说明书、作业指导书与工程规范，统一专业术语表。"),
        startPrice: 800,
        unit: l("หน้า", "page", "页"),
        turnaroundDays: 5,
      },
      {
        id: "sv-04",
        code: "TR-04",
        docType: "marketing",
        name: l("แปลและเรียบเรียงเว็บไซต์ / โปรไฟล์บริษัท", "Website & Company Profile Localization", "网站与企业简介本地化"),
        desc: l("ปรับสำนวนให้เหมาะกับผู้อ่านปลายทางทั้งไทย อังกฤษ และจีน พร้อมตรวจโครงสร้างหัวข้อ", "Natural phrasing adapted for Thai, English, and Chinese readers with clear hierarchy.", "贴合泰、英、中目标读者语境的自然表达与标题结构整理。"),
        startPrice: 700,
        unit: l("หน้า", "page", "页"),
        turnaroundDays: 4,
      },
      {
        id: "sv-05",
        code: "AD-01",
        docType: "visa",
        name: l("ที่ปรึกษาจัดเตรียมชุดเอกสารข้ามประเทศ", "Cross-Border Document Preparation Advisory", "跨境申请材料准备咨询"),
        desc: l("ตรวจสอบรายการเอกสารประกอบ ลำดับการยื่น และข้อควรระวังก่อนนัดหน่วยงาน (ไม่ใช่คำแนะนำทางกฎหมาย)", "Checklist review and submission sequencing support prior to agency filing (not legal advice).", "协助核对材料清单与递交顺序（非正式法律意见）。"),
        startPrice: 1800,
        unit: l("ชุด", "case", "套"),
        turnaroundDays: 3,
      },
      {
        id: "sv-06",
        code: "IN-01",
        docType: "interpretation",
        name: l("ล่ามประสานงานประชุมธุรกิจ (ตัวอย่าง)", "Business Meeting Interpretation Support", "商务会议口译协同支持"),
        desc: l("บริการล่ามแบบต่อเนื่องสำหรับการเจรจาธุรกิจหรือตรวจเยี่ยมโรงงาน (คิดเป็นหน่วยชั่วโมง)", "Consecutive interpretation support for negotiations or factory visits (billed per unit).", "适用于商务洽谈或工厂参访的交替传译支持。"),
        startPrice: 2500,
        unit: l("ชั่วโมง", "hour", "小时"),
        turnaroundDays: 2,
      },
    ] as ServiceItem[],
  },
  docTypes: [
    { value: "official", label: l("เอกสารราชการ / ใบรับรอง", "Official Certificate", "官方证明 / 证件"), baseRate: 450, baseDays: 2 },
    { value: "contract", label: l("สัญญาธุรกิจ / เอกสารกฎหมาย", "Contract / Legal Document", "商业合同 / 法律文件"), baseRate: 950, baseDays: 4 },
    { value: "technical", label: l("คู่มือเทคนิค / SOP โรงงาน", "Technical Manual / SOP", "技术手册 / 工厂SOP"), baseRate: 800, baseDays: 5 },
    { value: "marketing", label: l("เว็บไซต์ / โปรไฟล์บริษัท", "Website / Company Profile", "网站 / 企业画册"), baseRate: 700, baseDays: 4 },
    { value: "visa", label: l("ชุดเอกสารประกอบการยื่น", "Cross-Border Filing Pack", "跨境申请材料包"), baseRate: 1800, baseDays: 3 },
    { value: "interpretation", label: l("ล่ามประชุม (ต่อชั่วโมง)", "Interpretation (per hour)", "会议口译（按小时）"), baseRate: 2500, baseDays: 2 },
  ] as { value: DocTypeId; label: L; baseRate: number; baseDays: number }[],
  languagePairs: [
    { value: "th-en", label: l("ไทยเป็นอังกฤษ", "Thai to English", "泰译英"), mult: 1.0 },
    { value: "en-th", label: l("อังกฤษเป็นไทย", "English to Thai", "英译泰"), mult: 1.0 },
    { value: "th-zh", label: l("ไทยเป็นจีน", "Thai to Chinese", "泰译中"), mult: 1.15 },
    { value: "zh-th", label: l("จีนเป็นไทย", "Chinese to Thai", "中译泰"), mult: 1.15 },
    { value: "en-zh", label: l("อังกฤษเป็นจีน", "English to Chinese", "英译中"), mult: 1.2 },
    { value: "zh-en", label: l("จีนเป็นอังกฤษ", "Chinese to English", "中译英"), mult: 1.2 },
  ] as { value: PairId; label: L; mult: number }[],
  urgencies: [
    { value: "standard", label: l("ปกติ (มาตรฐาน)", "Standard", "标准交期"), mult: 1.0, dayFactor: 1.0 },
    { value: "express", label: l("ด่วน (+30%)", "Express (+30%)", "加急 (+30%)"), mult: 1.3, dayFactor: 0.6 },
    { value: "urgent", label: l("ด่วนพิเศษ (+60%)", "Urgent (+60%)", "特急 (+60%)"), mult: 1.6, dayFactor: 0.35 },
  ] as { value: UrgencyId; label: L; mult: number; dayFactor: number }[],
  pricing: {
    index: "II.",
    title: l("เครื่องคำนวณราคาเริ่มต้น", "Starting Price Estimator", "起步价快速估算"),
    lead: l(
      "เลือกประเภทเอกสาร คู่ภาษา จำนวนหน้า และระดับความเร่งด่วน เพื่อดูงบประมาณเบื้องต้นก่อนส่งคำขอจริง",
      "Choose document type, language pair, page count, and turnaround tier to see a preliminary starting estimate.",
      "选择文件类型、语言对、页数及加急等级，即时查看参考起步价。"
    ),
    docTypeLabel: l("ประเภทเอกสาร", "Document Type", "文件类型"),
    pairLabel: l("คู่ภาษา", "Language Pair", "语言对"),
    pagesLabel: l("จำนวนหน้า / หน่วย", "Pages / Units", "页数 / 单位数量"),
    urgencyLabel: l("ความเร่งด่วน", "Turnaround Tier", "加急等级"),
    deadlineLabel: l("กำหนดส่งที่ต้องการ (วันและเวลา)", "Requested Delivery Deadline", "期望交付时间"),
    estimateTitle: l("ประมาณการราคาเริ่มต้น", "Estimated Starting Fee", "预估起步总价"),
    perPage: l("เฉลี่ยต่อหน่วย", "Approx. per unit", "折合每单位"),
    estDays: l("ระยะเวลาโดยประมาณ", "Est. turnaround", "预计周期"),
    daysUnit: l("วันทำการ", "business days", "个工作日"),
    disclaimer: l(
      "* ตัวเลขนี้เป็นการคำนวณเบื้องต้นสมมติ ราคาจริงจะยืนยันหลังตรวจไฟล์ต้นฉบับ",
      "* Preliminary fictional calculation only. Final quote is confirmed after reviewing source files.",
      "* 以上为虚构估算参考价，正式报价需在审阅源文件后确认。"
    ),
    openDialogBtn: l("ส่งคำขอด้วยรายละเอียดนี้", "Send Request with Estimate", "按此估算提交申请"),
    dialogTitle: l("ส่งคำขอแปล / ที่ปรึกษา (ตัวอย่าง)", "Submit Translation Request (Demo)", "提交翻译/咨询申请（示例）"),
    nameLabel: l("ชื่อผู้ติดต่อ / องค์กร", "Name / Organization", "联系人 / 公司名称"),
    contactLabel: l("อีเมลหรือเบอร์โทรศัพท์", "Email or Phone", "电子邮箱或电话"),
    notesLabel: l("หมายเหตุเพิ่มเติม (เช่น ต้องการรับรองคำแปล)", "Notes (e.g. certification format)", "补充说明（如是否需盖章认证）"),
    recentTitle: l("คำขอตัวอย่างที่บันทึกไว้ในเครื่อง", "Saved Demo Requests", "本地保存的示例申请"),
  },
  process: {
    index: "III.",
    title: l("ขั้นตอนการทำงาน", "How We Work", "服务流程"),
    lead: l(
      "กระบวนการทำงาน 4 ขั้นตอนที่ชัดเจน เพื่อให้ตรวจสอบความคืบหน้าได้ทุกช่วง",
      "A clear four-step editorial workflow with checkpoints at every stage.",
      "清晰的四步协作流程，每一步均可核对进度。"
    ),
    steps: [
      {
        num: "01",
        title: l("ส่งรายละเอียดและขอบเขตงาน", "Submit Brief & Files", "提交需求与文件"),
        body: l("แจ้งประเภทเอกสาร คู่ภาษา จำนวนหน้า และกำหนดส่งผ่านฟอร์มคำขอ", "Share document type, language pair, page count, and deadline.", "通过申请表告知文件类型、语言对、页数与交期。"),
      },
      {
        num: "02",
        title: l("สรุปราคาและยืนยันตารางเวลา", "Quote & Schedule Approval", "确认报价与排期"),
        body: l("ได้รับใบเสนอราคาชัดเจนพร้อมวันรับงานและวันส่งมอบที่ตกลงกัน", "Receive an itemized fee summary with confirmed intake and due dates.", "确认明细报价以及约定的接单日与交付日。"),
      },
      {
        num: "03",
        title: l("ดำเนินการแปลและตรวจทานสองชั้น", "Translation & Dual Review", "翻译与双层审校"),
        body: l("นักแปลเจ้าของสายงานดำเนินการและส่งให้บรรณาธิการตรวจความถูกต้องของคำศัพท์", "Subject translator drafts and an independent editor checks terminology.", "由专业译员翻译并经审校编辑二次核查术语与逻辑。"),
      },
      {
        num: "04",
        title: l("ส่งมอบไฟล์และดูแลการแก้ไข", "Delivery & Revisions", "成果交付与修订"),
        body: l("ส่งมอบไฟล์ดิจิทัลหรือเอกสารจัดรูปเล่ม พร้อมรอบตรวจแก้ไขตามข้อตกลง", "Deliver digital or formatted copies with agreed revision rounds.", "交付电子版或排版成品，并按约定支持细节微调。"),
      },
    ],
  },
  calendar: {
    index: "IV.",
    title: l("ปฏิทินวันรับงานและวันส่งงาน", "Intake & Delivery Calendar", "接单与交付日历"),
    lead: l(
      "เลือกวันเริ่มรับงานบนปฏิทินเพื่อดูช่วงวันทำงานและวันส่งงานโดยประมาณ (ปิดวันอาทิตย์และวันหยุดสำนักงานตัวอย่าง)",
      "Pick an intake date to highlight the working window and projected delivery date (Sundays and demo studio holidays disabled).",
      "在日历上选择接单日期，自动高亮工作区间与预计交付日（周日及示例休假日不可选）。"
    ),
    markIntake: l("รับงาน", "Intake", "接单"),
    markDue: l("ส่งงาน", "Due", "交付"),
    markHoliday: l("หยุด", "Off", "休"),
    intakeLabel: l("วันรับงานที่เลือก", "Selected Intake Date", "所选接单日"),
    stdDueLabel: l("คาดว่าส่งงาน (ปกติ)", "Projected Standard Due", "预计标准交付日"),
    expDueLabel: l("คาดว่าส่งงาน (ด่วน)", "Projected Express Due", "预计加急交付日"),
    cutoffNote: l("ตัดรอบรับงานประจำวันเวลา 16:00 น. (เวลาไทย · ตัวอย่าง)", "Daily intake cutoff: 16:00 Bangkok time (demo)", "每日接单截止时间：曼谷时间 16:00（示例）"),
    bookFromCal: l("ใช้กำหนดส่งนี้ส่งคำขอ", "Use This Deadline in Request", "以此交期提交申请"),
  },
  faq: {
    index: "V.",
    title: l("คำถามที่พบบ่อย", "Frequently Asked Questions", "常见问题"),
    items: [
      {
        q: l("คิดราคาจากอะไร และราคาเริ่มต้นรวมอะไรบ้าง?", "How are fees calculated and what is included?", "收费依据是什么，起步价包含什么？"),
        a: l("ราคาเริ่มต้นอ้างอิงต่อหน้ามาตรฐานหรือหน่วยชั่วโมง (สำหรับงานล่าม) รวมการตรวจทานหนึ่งรอบแล้ว งานที่มีตารางซับซ้อนหรือต้องเร่งด่วนจะแจ้งราคาเพิ่มก่อนเริ่มทำเสมอ", "Starting rates are per standard page or hour and include one review pass. Complex formatting or rush timelines are quoted upfront before work starts.", "起步价按标准页或小时计费，已包含一轮审校；复杂排版或加急会在开工前确认费用。"),
      },
      {
        q: l("เก็บข้อมูลเอกสารเป็นความลับอย่างไร?", "How is document confidentiality handled?", "文件保密如何保障？"),
        a: l("เอกสารของลูกค้าจะถูกส่งต่อเฉพาะนักแปลและบรรณาธิการที่รับผิดชอบงานนั้น สามารถขอลงนาม NDA ก่อนส่งไฟล์ต้นฉบับได้ (นโยบายตัวอย่าง)", "Files are shared only with the assigned translator and editor. A mutual NDA can be signed prior to file exchange (demo policy).", "文件仅限当次项目的译员与审校查阅，传送原件前可签署保密协议（示例说明）。"),
      },
      {
        q: l("รองรับคู่ภาษาใดบ้าง?", "Which language pairs are supported?", "支持哪些语言互译？"),
        a: l("เน้นคู่ภาษาไทย อังกฤษ และจีน (ตัวเต็มและตัวย่อ) ทั้งไปและกลับ เช่น ไทย-อังกฤษ ไทย-จีน และอังกฤษ-จีน", "We focus on Thai, English, and Chinese (Simplified & Traditional) in all directions.", "专注泰语、英语与中文（简体/繁体）双向互译。"),
      },
      {
        q: l("งานด่วนใช้เวลากี่วัน?", "How fast is express delivery?", "加急翻译需要多久？"),
        a: l("เอกสารราชการ 1–3 หน้ามักใช้เวลา 1 วันทำการสำหรับคิวด่วน ส่วนคู่มือหรือสัญญาขนาดยาวจะจัดแบ่งส่งเป็นช่วงตามตกลง", "Short official documents (1–3 pages) typically ship in 1 business day under express; longer contracts are delivered in staged batches.", "1–3页的常规证明文件加急通常1个工作日交付，长篇合同可协商分批交付。"),
      },
      {
        q: l("แก้ไขคำศัพท์หลังได้รับงานได้ไหม?", "Can terminology be revised after delivery?", "交付后是否支持术语微调？"),
        a: l("สามารถแจ้งปรับคำศัพท์เฉพาะของบริษัทได้ฟรี 1 รอบภายใน 7 วันหลังส่งมอบ โดยยึดตามขอบเขตข้อความเดิม", "One round of terminology adjustment within 7 days of delivery is included for the original source text.", "交付后7天内可就原稿范围免费提供1轮术语调整。"),
      },
      {
        q: l("ฟอร์มบนหน้านี้ส่งเอกสารจริงหรือไม่?", "Does this demo form actually transmit data?", "本页表单是否会真实发送信息？"),
        a: l("ไม่ส่งออกภายนอกครับ เว็บไซต์นี้เป็นตัวอย่างการออกแบบและการทำงาน ข้อมูลคำขอจะถูกเก็บชั่วคราวในเบราว์เซอร์ของคุณเท่านั้น", "No. This is a demonstration site and any submitted request stays locally inside your browser.", "不会。本页为演示网站，提交的申请仅临时保存在您的浏览器本地。"),
      },
    ],
  },
  contact: {
    addressLabel: l("สำนักงานตัวอย่าง", "Sample Office", "示例地址"),
    address: l("45 อาคารสะพานคำ (สมมติ) ชั้น 9 กรุงเทพฯ 10310", "45 Wordbridge Building (Fictional), Floor 9, Bangkok 10310", "曼谷示例区文桥大厦9层（虚构）10310"),
    phone: "02-000-0303",
    email: "desk@example.com",
    hours: l("จันทร์–เสาร์ 09:00–18:00 น.", "Mon–Sat 09:00–18:00", "周一至周六 09:00–18:00"),
  },
};
