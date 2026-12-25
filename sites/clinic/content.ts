import { l, type L } from "@/lib/i18n";

export type ClinicCategory = "skin" | "light" | "consult" | "body";

export type ClinicService = {
  id: string;
  category: ClinicCategory;
  name: L;
  summary: L;
  durationMin: number;
  price: number;
  courseNote: L;
  icon: "drop" | "lotus" | "sun" | "wave" | "leaf" | "spark";
};

export type ClinicDoctor = {
  id: string;
  name: L;
  role: L;
  license: L;
  languages: L;
  focus: L;
  /** 0=Sun, 1=Mon, ..., 6=Sat */
  workDays: number[];
  workDaysLabel: L;
  accent: string;
};

export const CLINIC_TEXT = {
  nav: {
    services: l("บริการ", "Services", "服务项目"),
    doctors: l("แพทย์", "Doctors", "医师团队"),
    prices: l("รายการราคา", "Price List", "价目表"),
    booking: l("นัดหมาย", "Book", "在线预约"),
    visit: l("การเดินทาง", "Visit", "诊所信息"),
  },
  hero: {
    eyebrow: l("นัดหมายล่วงหน้า · ให้คำปรึกษาโดยแพทย์ก่อนทุกรายการ", "By Appointment · Doctor Consultation Prior to Care", "预约制就诊 · 每项护理前由医师评估"),
    title: l("ดูแลผิวและสุขภาพอย่างอ่อนโยน ตามข้อมูลที่เหมาะกับคุณ", "Gentle Skin & Wellness Care, Guided by Medical Advice", "温和肌肤与健康管理，以专业评估为前提"),
    lead: l(
      "ละมุนคลินิกเป็นคลินิกตัวอย่างที่เน้นการสื่อสารอย่างตรงไปตรงมา ให้ข้อมูลขั้นตอนและราคาก่อนตัดสินใจ ไม่มีการรับประกันผลลัพธ์ (ชื่อและข้อมูลทั้งหมดเป็นของสมมติ)",
      "Lamoon Clinic is a fictional demo clinic focused on clear pricing, calm spaces, and realistic expectations without guaranteed outcome claims.",
      "柔光诊所为虚构示例诊所，注重透明价目、安静私密环境与理性沟通，不做任何疗效承诺。"
    ),
    ctaBook: l("นัดหมายเวลาปรึกษา", "Book Consultation", "预约咨询时段"),
    ctaPrices: l("ดูตารางรายการราคา", "View Price List", "查看价目表"),
    svgTitle: l("ภาพประกอบแนวคิดความสมดุลและแสงละมุน", "Soft botanical arch and calm light illustration", "柔和植物拱门与微光插画"),
    highlights: [
      l("ห้องรับบริการส่วนตัว", "Private Care Suites", "独立私密护理室"),
      l("แจ้งราคาก่อนเข้ารับบริการ", "Transparent Fee Table", "透明公开收费表"),
      l("ไม่มีการการันตีผลลัพธ์", "No Outcome Guarantees", "无夸大疗效宣传"),
    ],
  },
  categories: {
    skin: l("ดูแลผิวหน้า", "Facial & Skin Care", "面部肌肤护理"),
    light: l("โปรแกรมแสงและพลังงาน", "Light & Energy Programs", "光电能量护理"),
    consult: l("ปรึกษาและวางแผน", "Consultation & Assessment", "评估与咨询"),
    body: l("ดูแลผิวกายและผ่อนคลาย", "Body & Comfort Care", "身体与舒缓护理"),
  } as Record<ClinicCategory, L>,
  services: {
    eyebrow: l("บริการของเรา", "Care Menu", "护理项目"),
    title: l("โปรแกรมดูแลผิวพรรณและสุขภาพ", "Skin & Wellness Services", "肌肤与健康护理项目"),
    lead: l(
      "ทุกรายการเริ่มต้นด้วยการประเมินสภาพผิวและประวัติการแพ้โดยแพทย์ ผลลัพธ์อาจแตกต่างกันในแต่ละบุคคล",
      "Every service begins with a physician assessment of skin condition and sensitivities. Individual experiences vary.",
      "所有项目均从医师评估肤质与过敏史开始，实际感受因人而异。"
    ),
    durationUnit: l("นาที", "min", "分钟"),
    bookThis: l("เลือกนัดบริการนี้", "Select for Booking", "选择预约此项"),
    items: [
      {
        id: "cl-01",
        category: "consult",
        name: l("ตรวจประเมินสภาพผิวและวางแผนดูแล", "Skin Assessment & Care Planning", "肤质评估与护理规划"),
        summary: l("พูดคุยปัญหาผิว ประวัติการแพ้ และจัดลำดับการดูแลที่เหมาะกับชีวิตประจำวัน", "Review skin profile, sensitivity history, and daily routine options.", "了解肤质状况与过敏史，规划适合日常生活的护理节奏。"),
        durationMin: 30,
        price: 500,
        courseNote: l("หักเป็นส่วนลดได้หากรับบริการในวันเดียวกัน (ตัวอย่าง)", "Can be credited toward same-day service (demo)", "当日选择护理可抵扣（示例）"),
        icon: "leaf",
      },
      {
        id: "cl-02",
        category: "skin",
        name: l("ทรีตเมนต์ทำความสะอาดและเติมความชุ่มชื้น", "Gentle Cleansing & Hydration Facial", "温和清洁与补水护理"),
        summary: l("เน้นการผลัดสิ่งสกปรกอย่างอ่อนโยนและการมาสก์ปลอบประโลมผิว", "Mild surface cleansing paired with a soothing hydration mask.", "温和清洁毛孔污垢并配合舒缓保湿面膜。"),
        durationMin: 50,
        price: 1800,
        courseNote: l("ชุด 3 ครั้ง 4,900 บาท (ทางเลือก)", "Optional 3-session set: THB 4,900", "可选3次套组：4,900泰铢"),
        icon: "drop",
      },
      {
        id: "cl-03",
        category: "skin",
        name: l("มาสก์ปลอบประโลมผิวแพ้ง่าย", "Sensitive Skin Calming Ritual", "敏感肌舒缓修护护理"),
        summary: l("เหมาะสำหรับวันที่ผิวระคายเคืองจากแดดหรืออากาศแห้ง ใช้สูตรปราศจากน้ำหอม", "Fragrance-free calming care suited after sun or dry-weather exposure.", "采用无香精配方，适合日晒或干燥环境后的舒缓护理。"),
        durationMin: 45,
        price: 1600,
        courseNote: l("ชุด 3 ครั้ง 4,400 บาท (ทางเลือก)", "Optional 3-session set: THB 4,400", "可选3次套组：4,400泰铢"),
        icon: "lotus",
      },
      {
        id: "cl-04",
        category: "light",
        name: l("โปรแกรมแสงถนอมผิว LED หลายช่วงคลื่น", "Multi-Wavelength LED Light Session", "多波段LED舒缓光护理"),
        summary: l("ขั้นตอนที่ไม่ต้องพักฟื้น ใช้แสงระดับต่ำเพื่อช่วยผ่อนคลายผิวตามการประเมินของแพทย์", "Non-invasive low-level light session selected based on clinician review.", "无创低能量光源护理，由医师根据肤况选择波段。"),
        durationMin: 35,
        price: 1500,
        courseNote: l("ชุด 5 ครั้ง 6,800 บาท (ทางเลือก)", "Optional 5-session set: THB 6,800", "可选5次套组：6,800泰铢"),
        icon: "sun",
      },
      {
        id: "cl-05",
        category: "light",
        name: l("โปรแกรมดูแลผิวด้วยคลื่นพลังงานอ่อน (เฉพาะจุด)", "Focused Gentle Energy Care", "局部温和能量护理"),
        summary: l("แพทย์เป็นผู้ประเมินความเหมาะสมของพลังงานและช่วงเว้นระยะก่อนทำทุกครั้ง", "Energy settings and spacing are individually evaluated by the physician.", "由医师逐次评估适用能量参数与间隔周期。"),
        durationMin: 45,
        price: 3900,
        courseNote: l("ราคาต่อครั้ง แจ้งแผนก่อนเริ่มบริการ", "Per-session fee; plan reviewed beforehand", "按次计费，开始前说明方案"),
        icon: "spark",
      },
      {
        id: "cl-06",
        category: "body",
        name: l("ดูแลผิวกายและนวดผ่อนคลายกล้ามเนื้อคอ-บ่า", "Body Skin & Shoulder Comfort Session", "身体润肤与肩颈舒缓护理"),
        summary: l("บำรุงผิวกายด้วยออยล์สูตรอ่อนโยนร่วมกับเทคนิคคลายความตึงเครียดบริเวณบ่าและไหล่", "Gentle botanical oil care paired with light neck and shoulder relaxation.", "以温和植物油呵护肌肤，结合肩颈舒缓放松手法。"),
        durationMin: 60,
        price: 2200,
        courseNote: l("ชุด 3 ครั้ง 6,000 บาท (ทางเลือก)", "Optional 3-session set: THB 6,000", "可选3次套组：6,000泰铢"),
        icon: "wave",
      },
    ] as ClinicService[],
  },
  doctors: {
    eyebrow: l("ทีมแพทย์สมมติ", "Fictional Care Team", "虚构医师团队"),
    title: l("แพทย์ผู้ดูแลประจำคลินิก", "Meet Our Physicians", "驻诊医师简介"),
    lead: l(
      "รายชื่อและเลขที่ใบอนุญาตด้านล่างเป็นข้อมูลสมมติทั้งหมดเพื่อการสาธิตระบบนัดหมาย",
      "All names and license numbers below are fictional placeholders for booking demonstration.",
      "以下姓名与执业编号均为虚构占位信息，仅用于演示预约流程。"
    ),
    daysLabel: l("วันออกตรวจ", "Clinic Days", "出诊时间"),
    langLabel: l("ภาษาที่สื่อสาร", "Languages", "语言"),
    chooseDoctor: l("เลือกนัดแพทย์ท่านนี้", "Book with Doctor", "预约该医师"),
    items: [
      {
        id: "dr-nicha",
        name: l("พญ. ณิชา ตัวอย่างสุข", "Dr. Nicha Sample", "妮查 医师（虚构）"),
        role: l("แพทย์ดูแลผิวหนังและให้คำปรึกษา", "Skin Consultation Physician", "皮肤咨询医师"),
        license: l("เลขที่สมมติ ว.00001", "Demo Lic. 00001", "虚构编号 00001"),
        languages: l("ไทย / อังกฤษ", "TH / EN", "泰语 / 英语"),
        focus: l("การประเมินผิวแพ้ง่ายและการวางแผนดูแลประจำวัน", "Sensitive skin evaluation & daily care routines", "敏感肌评估与日常护理规划"),
        workDays: [1, 2, 4, 5, 6],
        workDaysLabel: l("จ. อ. พฤ. ศ. ส.", "Mon, Tue, Thu, Fri, Sat", "周一、二、四、五、六"),
        accent: "#9c4a5f",
      },
      {
        id: "dr-pakorn",
        name: l("นพ. ปกรณ์ สมมติวงศ์", "Dr. Pakorn Fictional", "巴功 医师（虚构）"),
        role: l("แพทย์โปรแกรมแสงและพลังงาน", "Light & Energy Care Physician", "光电护理医师"),
        license: l("เลขที่สมมติ ว.00002", "Demo Lic. 00002", "虚构编号 00002"),
        languages: l("ไทย / อังกฤษ / จีน", "TH / EN / ZH", "泰语 / 英语 / 中文"),
        focus: l("การประเมินความเหมาะสมของคลื่นแสงและช่วงเว้นระยะ", "Assessing light-based care suitability & intervals", "光电项目适用性与周期评估"),
        workDays: [2, 3, 4, 6],
        workDaysLabel: l("อ. พ. พฤ. ส.", "Tue, Wed, Thu, Sat", "周二、三、四、六"),
        accent: "#7a5b68",
      },
      {
        id: "dr-meilin",
        name: l("พญ. เหม่ยหลิน ชินเดโม", "Dr. Meilin Demo", "美林 医师（虚构）"),
        role: l("แพทย์ดูแลสุขภาพผิวและองค์รวม", "Wellness & Skin Comfort Physician", "综合舒缓医师"),
        license: l("เลขที่สมมติ ว.00003", "Demo Lic. 00003", "虚构编号 00003"),
        languages: l("ไทย / จีน / อังกฤษ", "TH / ZH / EN", "泰语 / 中文 / 英语"),
        focus: l("การให้ข้อมูลก่อนรับบริการและการดูแลหลังทำอย่างปลอดภัย", "Pre-care counseling & gentle aftercare guidance", "护理前沟通与术后温和照护"),
        workDays: [1, 3, 5, 6],
        workDaysLabel: l("จ. พ. ศ. ส.", "Mon, Wed, Fri, Sat", "周一、三、五、六"),
        accent: "#b56e6a",
      },
    ] as ClinicDoctor[],
  },
  prices: {
    eyebrow: l("ค่าบริการโปร่งใส", "Clear Fees", "透明收费"),
    title: l("ตารางรายการราคา", "Service Price List", "服务价目表"),
    lead: l(
      "ราคารวมค่าให้คำปรึกษาเบื้องต้นในขั้นตอนบริการแล้ว ไม่มีค่าใช้จ่ายแอบแฝง (ราคาสมมติ)",
      "Listed fees include standard consultation step with no hidden demo charges. All prices are fictional.",
      "所列费用已含标准问诊环节，无隐藏收费（价格均为虚构示例）。"
    ),
    filterLabel: l("กรองตามหมวดบริการ", "Filter by Category", "按分类筛选"),
    all: l("แสดงทั้งหมด", "All Categories", "全部分类"),
    colService: l("รายการบริการ", "Service", "项目名称"),
    colCategory: l("หมวดหมู่", "Category", "分类"),
    colDuration: l("ระยะเวลา", "Duration", "时长"),
    colPrice: l("ราคาต่อครั้ง", "Single Session", "单次价格"),
    colNote: l("หมายเหตุ / แพ็กเกจทางเลือก", "Notes / Optional Set", "说明 / 可选套组"),
    colAction: l("นัดหมาย", "Action", "预约"),
    disclaimer: l(
      "หมายเหตุ: ผลลัพธ์และระยะเวลาฟื้นฟูแตกต่างกันตามบุคคล ข้อมูลราคาทั้งหมดจัดทำขึ้นเพื่อการสาธิตเท่านั้น",
      "Note: Individual experiences vary. All pricing and clinic details are for demonstration only.",
      "提示：实际感受与恢复周期因人而异，本页价格与信息仅供演示。"
    ),
  },
  booking: {
    eyebrow: l("นัดหมายออนไลน์", "Appointments", "在线预约"),
    title: l("จองเวลาปรึกษาและรับบริการ", "Schedule Your Visit", "预约咨询或护理"),
    lead: l(
      "เลือกบริการ แพทย์ที่ออกตรวจ วันว่างบนปฏิทิน และช่วงเวลาที่สะดวก ระบบจะไม่ส่งข้อมูลออกภายนอก",
      "Choose a service, an available physician, an open date on the calendar, and a time slot. No data leaves your browser.",
      "请选择项目、医师、日历可约日期及时段。所有信息仅保存在本地浏览器演示。"
    ),
    serviceLabel: l("เลือกบริการที่สนใจ", "Select Service", "选择护理项目"),
    doctorLabel: l("เลือกแพทย์ (สมมติ)", "Select Physician (Demo)", "选择医师（虚构）"),
    calendarTitle: l("1. เลือกวันออกตรวจ", "1. Choose an Open Date", "1. 选择出诊日期"),
    slotTitle: l("2. เลือกเวลาว่าง", "2. Pick an Available Slot", "2. 选择可用时段"),
    summaryTitle: l("สรุปตัวเลือกของคุณ", "Your Selection", "当前已选"),
    openForm: l("กรอกข้อมูลและยืนยันนัด", "Continue to Booking Details", "填写信息并确认预约"),
    noDate: l("กรุณาเลือกวันบนปฏิทินที่แพทย์ออกตรวจ", "Please pick an active clinic day on the calendar.", "请先在日历中选择医师出诊日期。"),
    markFull: l("เต็ม", "Full", "满"),
    markMine: l("นัดแล้ว", "Booked", "已约"),
    offDayHint: l("วันอาทิตย์และวันที่แพทย์ไม่ออกตรวจจะถูกปิดไว้", "Sundays and doctor off-days are automatically disabled.", "周日及医师休诊日已自动置灰。"),
    slotFull: l("เต็ม", "Full", "已满"),
    slotMine: l("จองแล้ว", "Yours", "已约"),
    recentTitle: l("นัดหมายตัวอย่างของคุณ", "Your Demo Appointments", "您的示例预约记录"),
    dialogTitle: l("ยืนยันการนัดหมาย (ตัวอย่าง)", "Confirm Appointment (Demo)", "确认预约信息（示例）"),
    patientName: l("ชื่อ-นามสกุลผู้รับบริการ", "Patient Name", "预约人姓名"),
    phone: l("เบอร์โทรศัพท์ติดต่อ", "Phone Number", "联系电话"),
    dateTime: l("วันและเวลานัดหมาย", "Appointment Date & Time", "预约日期与时间"),
    firstVisit: l("เคยรับบริการที่คลินิกหรือไม่", "Visit Type", "就诊类型"),
    visitNew: l("ผู้รับบริการใหม่", "First-time visitor", "首次到访"),
    visitReturn: l("ผู้รับบริการเดิม", "Returning visitor", "复诊顾客"),
    notes: l("ประวัติการแพ้หรือคำถามถึงแพทย์ (ถ้ามี)", "Allergies or Questions (Optional)", "过敏史或咨询问题（选填）"),
    calmNotice: l(
      "หมายเหตุ: เป็นการนัดหมายเพื่อให้คำปรึกษาและประเมินเบื้องต้น ผลลัพธ์ขึ้นอยู่กับแต่ละบุคคล",
      "Note: Booking is for consultation and assessment; individual outcomes vary.",
      "提示：本预约用于面诊与初步评估，实际效果因人而异。"
    ),
  },
  visit: {
    eyebrow: l("ข้อมูลคลินิกตัวอย่าง", "Demo Clinic Info", "示例诊所信息"),
    title: l("ที่ตั้งและเวลาทำการ", "Location & Hours", "地址与营业时间"),
    addressLabel: l("ที่อยู่", "Address", "地址"),
    address: l("12/4 ซอยละมุน (สมมติ) เขตสาธิต กรุงเทพฯ 10110", "12/4 Lamoon Lane (Fictional), Demo District, Bangkok 10110", "曼谷示例区柔光巷12/4号（虚构）10110"),
    phoneLabel: l("โทรศัพท์", "Phone", "电话"),
    phone: "02-000-0202",
    emailLabel: l("อีเมล", "Email", "邮箱"),
    email: "hello@example.com",
    hoursLabel: l("เวลาเปิดทำการ", "Opening Hours", "营业时间"),
    hours: l("จันทร์–เสาร์ 10:00–19:30 น. (หยุดวันอาทิตย์)", "Mon–Sat 10:00–19:30 (Closed Sunday)", "周一至周六 10:00–19:30（周日休息）"),
    parkingLabel: l("ที่จอดรถ", "Parking", "停车"),
    parking: l("จอดรถด้านหน้าอาคารได้ 6 คัน (ข้อมูลสมมติ)", "6 visitor spaces in front (fictional detail)", "门前提供6个车位（示例）"),
    medicalDisclaimer: l(
      "ข้อความและข้อมูลทั้งหมดบนเว็บไซต์นี้จัดทำขึ้นเพื่อเป็นตัวอย่างเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์และไม่ควรใช้แทนการปรึกษาแพทย์ผู้ประกอบวิชาชีพ",
      "All content on this site is for demonstration only. It is not medical advice and does not replace consultation with a licensed physician.",
      "本网站所有内容仅供演示，不构成医疗建议，亦不能替代执业医师的面诊意见。"
    ),
  },
};
