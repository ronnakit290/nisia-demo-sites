import { l, type L } from "@/lib/i18n";

export type CategoryId = "machinery" | "hvac" | "electrical" | "maintenance";

export type CatalogItem = {
  id: string;
  sku: string;
  category: CategoryId;
  name: L;
  spec: L;
  unit: L;
  refPrice: number;
  leadDays: number;
  icon: "gear" | "conveyor" | "chiller" | "duct" | "panel" | "sensor" | "wrench" | "gauge" | "pump" | "press";
};

export type ProjectCase = {
  id: string;
  code: string;
  sector: L;
  title: L;
  scope: L;
  result: L;
  year: string;
  duration: L;
  kind: "conveyor" | "cooling" | "dust";
};

export const INDUSTRIAL_TEXT = {
  brandSub: l("วิศวกรรมอุตสาหกรรมครบวงจร", "Integrated Industrial Engineering", "综合工业工程"),
  nav: {
    about: l("เกี่ยวกับ", "About", "关于"),
    catalog: l("แคตตาล็อก", "Catalogue", "产品目录"),
    projects: l("ผลงาน", "Projects", "项目案例"),
    survey: l("นัดสำรวจ", "Site Survey", "现场勘测"),
    contact: l("ติดต่อ", "Contact", "联系"),
  },
  hero: {
    badge: l("รหัสงานตัวอย่าง IND-2026 · ชลบุรี / กรุงเทพฯ", "SAMPLE REF IND-2026 · Chonburi / Bangkok", "示例编号 IND-2026 · 春武里 / 曼谷"),
    title: l("ออกแบบ ผลิต และดูแลระบบโรงงานอย่างแม่นยำ", "Precision Engineering for Modern Factory Systems", "精密设计、制造与工厂系统运维"),
    lead: l(
      "เฟืองทองเอ็นจิเนียริ่งให้บริการระบบสายพานลำเลียง ระบบปรับอากาศอุตสาหกรรม ตู้ควบคุมไฟฟ้า และการบำรุงรักษาเชิงป้องกันสำหรับโรงงานขนาดกลางถึงใหญ่ (ข้อมูลทั้งหมดเป็นของสมมติ)",
      "Goldcog Engineering provides conveyor systems, industrial HVAC, electrical control panels, and preventive maintenance for mid-to-large plants. All company data shown is fictional.",
      "金齿工程为大中型工厂提供输送系统、工业暖通空调、电气控制柜及预防性维护服务。本页所有企业信息均为虚构示例。"
    ),
    ctaQuote: l("เปิดใบขอราคา", "Open Quote Sheet", "打开询价单"),
    ctaSurvey: l("นัดสำรวจหน้างาน", "Book Site Survey", "预约现场勘测"),
    svgTitle: l("แผนผังระบบเฟืองและสายพานลำเลียงอุตสาหกรรม", "Industrial gear and conveyor blueprint diagram", "工业齿轮与输送线蓝图示意图"),
    metrics: [
      { value: "18+", label: l("ปีประสบการณ์ (สมมติ)", "Years Experience (Demo)", "年行业经验（示例）") },
      { value: "240+", label: l("โครงการโรงงาน", "Plant Projects", "工厂项目") },
      { value: "48h", label: l("ตอบกลับนัดสำรวจ", "Survey Response", "勘测响应时间") },
      { value: "12", label: l("ทีมวิศวกรประจำ", "Engineering Teams", "工程团队") },
    ],
  },
  about: {
    index: "01",
    title: l("แนวทางการทำงานและศักยภาพ", "Engineering Approach & Capabilities", "工程理念与核心能力"),
    lead: l(
      "ทำงานตามแบบวิศวกรรมจริง ตรวจวัดหน้างานก่อนเสนอราคา และส่งมอบพร้อมคู่มือการใช้งาน",
      "Drawing-led execution, on-site measurement prior to quotation, and complete handover documentation.",
      "以工程图纸为准，报价前实地勘测，交付时附完整操作手册。"
    ),
    pillars: [
      {
        code: "ENG-A",
        title: l("ออกแบบตามโหลดจริง", "Load-Matched Design", "按实际负载设计"),
        body: l(
          "คำนวณกำลังมอเตอร์ การไหลเวียนอากาศ และโครงสร้างรับน้ำหนักให้เหมาะกับสายการผลิตเดิม",
          "Motor sizing, airflow calculations, and structural loads engineered for your existing line.",
          "根据现有产线精确计算电机功率、风量与结构承载。"
        ),
      },
      {
        code: "ENG-B",
        title: l("ประกอบและทดสอบก่อนส่ง", "Factory Acceptance Check", "出厂前测试验收"),
        body: l(
          "ตู้ควบคุมและชุดลำเลียงทุกชุดผ่านการทดสอบเดินเครื่องแบบไม่โหลดก่อนขนส่งเข้าหน้างาน",
          "Every panel and conveyor assembly undergoes dry-run verification prior to dispatch.",
          "每台控制柜与输送总成在发运前均完成空载试运行检测。"
        ),
      },
      {
        code: "ENG-C",
        title: l("ทีมซ่อมบำรุงต่อเนื่อง", "Scheduled Maintenance", "周期性维保支持"),
        body: l(
          "มีตารางตรวจเช็กแบบรายไตรมาสและรายปี เพื่อลดเวลาหยุดเครื่องโดยไม่คาดคิด",
          "Quarterly and annual inspection plans designed to minimize unplanned downtime.",
          "提供季度与年度巡检计划，减少非计划停机时间。"
        ),
      },
    ],
  },
  projects: {
    index: "02",
    title: l("ผลงานตัวอย่างที่ผ่านมา", "Selected Sample Projects", "精选示例项目"),
    lead: l(
      "กรณีศึกษาสมมติเพื่อสาธิตการนำเสนอผลงานทางวิศวกรรม",
      "Fictional case studies demonstrating industrial project presentation.",
      "用于展示工程案例呈现方式的虚构项目。"
    ),
    scopeLabel: l("ขอบเขตงาน", "Scope", "工程范围"),
    resultLabel: l("ผลลัพธ์โครงการ", "Outcome", "交付成果"),
    durationLabel: l("ระยะเวลา", "Duration", "工期"),
    items: [
      {
        id: "prj-1",
        code: "PRJ-2601",
        sector: l("อุตสาหกรรมอาหารแปรรูป (สมมติ)", "Food Processing (Fictional)", "食品加工行业（虚构）"),
        title: l("ระบบสายพานลำเลียงสแตนเลสไลน์บรรจุ", "Stainless Packaging Conveyor Line", "不锈钢包装输送线"),
        scope: l("ออกแบบและติดตั้งสายพานยาว 42 ม. พร้อมระบบปรับความเร็วอินเวอร์เตอร์", "Design and install 42 m conveyor with VFD speed control", "设计并安装42米变频调速输送线"),
        result: l("ลดเวลาขนถ่ายระหว่างสถานีลง 28% (ตัวเลขสมมติ)", "Cut inter-station transfer time by 28% (demo metric)", "工位间转运耗时缩短28%（示例数据）"),
        year: "2026",
        duration: l("6 สัปดาห์", "6 weeks", "6周"),
        kind: "conveyor",
      },
      {
        id: "prj-2",
        code: "PRJ-2514",
        sector: l("โรงงานชิ้นส่วนพลาสติก (สมมติ)", "Plastics Molding Plant (Fictional)", "注塑零件工厂（虚构）"),
        title: l("ปรับปรุงระบบน้ำหล่อเย็นชิลเลอร์กลาง", "Central Chiller Loop Retrofit", "中央冷水机循环改造"),
        scope: l("เปลี่ยนปั๊มแรงดันสูง ท่อหุ้มฉนวน และชุดควบคุมอุณหภูมิอัตโนมัติ", "Replace high-pressure pumps, insulated piping, and auto temp control", "更换高压泵、保温管路与自动温控模块"),
        result: l("ควบคุมอุณหภูมิน้ำนิ่งในช่วง ±0.5°C (ตัวเลขสมมติ)", "Maintained supply temp stability within ±0.5°C (demo metric)", "供水温度波动控制在±0.5°C以内（示例数据）"),
        year: "2025",
        duration: l("4 สัปดาห์", "4 weeks", "4周"),
        kind: "cooling",
      },
      {
        id: "prj-3",
        code: "PRJ-2508",
        sector: l("โรงงานเฟอร์นิเจอร์ไม้ (สมมติ)", "Wood Furniture Factory (Fictional)", "木制家具工厂（虚构）"),
        title: l("ระบบดูดฝุ่นและท่อลมรวม 18 จุด", "18-Point Dust Extraction Network", "18工位集中除尘管网"),
        scope: l("ติดตั้งไซโคลน ถุงกรอง และแดมเปอร์แยกควบคุมแต่ละจุดเครื่องจักร", "Install cyclone separator, baghouse filter, and zone dampers", "安装旋风分离器、布袋除尘与分区风门"),
        result: l("แยกเปิด-ปิดรายจุดได้ ช่วยลดภาระพัดลมหลัก", "Zone isolation lowers main blower load during partial shifts", "可按工位独立启停，降低低负荷时段风机能耗"),
        year: "2025",
        duration: l("5 สัปดาห์", "5 weeks", "5周"),
        kind: "dust",
      },
    ] as ProjectCase[],
  },
  catalog: {
    index: "03",
    title: l("แคตตาล็อกสินค้าและบริการ", "Product & Service Catalogue", "产品与服务目录"),
    lead: l(
      "กรองตามหมวดหมู่ด้วยช่องค้นหา เลือกได้หลายรายการเพื่อรวมใส่ใบขอราคา (ราคาเป็นราคาอ้างอิงเบื้องต้นสมมติ)",
      "Filter categories with the searchable selector and pick multiple items to build your quote request. Prices are fictional reference estimates.",
      "可通过可搜索筛选框按分类查找，并多选加入询价单（价格均为虚构参考价）。"
    ),
    filterCategory: l("หมวดหมู่สินค้า/บริการ", "Category Filter", "分类筛选"),
    searchLabel: l("ค้นหาชื่อหรือรหัสสินค้า", "Search item or SKU", "搜索名称或编号"),
    searchPlaceholder: l("เช่น สายพาน, MDB, ชิลเลอร์...", "e.g. conveyor, MDB, chiller...", "例如：输送带、配电柜、冷水机..."),
    allCategories: l("ทุกหมวดหมู่ (ทั้งหมด)", "All Categories", "全部分类"),
    addToQuote: l("เพิ่มลงใบขอราคา", "Add to Quote", "加入询价单"),
    inQuote: l("อยู่ในใบขอราคา", "Selected", "已选"),
    removeItem: l("ลบ", "Remove", "移除"),
    qty: l("จำนวน", "Qty", "数量"),
    leadTime: l("ระยะเวลาผลิต/ดำเนินการ", "Lead Time", "交付周期"),
    days: l("วัน", "days", "天"),
    refPrice: l("ราคาอ้างอิงเริ่มต้น", "Ref. Starting Price", "参考起步价"),
    emptyResult: l("ไม่พบรายการที่ตรงกับเงื่อนไข", "No catalogue items match your filter.", "没有符合条件的产品或服务。"),
    resetFilter: l("ล้างตัวกรอง", "Reset Filter", "重置筛选"),
    trayTitle: l("ใบขอราคาที่เลือกไว้", "Selected Quote Items", "已选询价项"),
    trayItems: l("รายการ", "items", "项"),
    trayTotal: l("ยอดประมาณการอ้างอิง", "Estimated Reference Total", "参考总计"),
    trayOpen: l("ส่งใบขอราคา", "Review & Request Quote", "确认并提交询价"),
    trayClear: l("ล้างรายการ", "Clear All", "清空"),
  },
  categories: {
    machinery: l("เครื่องจักรและสายพานลำเลียง", "Machinery & Conveyors", "机械与输送系统"),
    hvac: l("ระบบปรับอากาศและดูดฝุ่น", "HVAC & Dust Extraction", "暖通与除尘系统"),
    electrical: l("ระบบไฟฟ้าและตู้ควบคุม", "Electrical & Automation", "电气与自动化控制"),
    maintenance: l("ซ่อมบำรุงและสอบเทียบ", "Maintenance & Calibration", "维保与校准服务"),
  } as Record<CategoryId, L>,
  items: [
    {
      id: "ind-01",
      sku: "GC-CV-120",
      category: "machinery",
      name: l("สายพานลำเลียงลูกกลิ้งขับเคลื่อน", "Motorized Roller Conveyor", "动力滚筒输送机"),
      spec: l("หน้ากว้าง 600 มม. ยาว 6 ม. โครงเหล็กพ่นสีกันสนิม", "600 mm width, 6 m length, powder-coated steel frame", "宽600毫米、长6米，防锈喷塑钢架"),
      unit: l("ชุด", "set", "套"),
      refPrice: 145000,
      leadDays: 21,
      icon: "conveyor",
    },
    {
      id: "ind-02",
      sku: "GC-CV-240",
      category: "machinery",
      name: l("สายพาน PVC ไลน์คัดแยกสแตนเลส", "Stainless PVC Sorting Belt", "不锈钢PVC分拣输送带"),
      spec: l("สแตนเลส 304 พร้อมอินเวอร์เตอร์ปรับความเร็ว 0.2–1.2 ม./วินาที", "SUS304 frame with VFD speed control 0.2–1.2 m/s", "SUS304机身，变频调速 0.2–1.2 米/秒"),
      unit: l("ชุด", "set", "套"),
      refPrice: 185000,
      leadDays: 28,
      icon: "gear",
    },
    {
      id: "ind-03",
      sku: "GC-PR-080",
      category: "machinery",
      name: l("โครงสร้างเหล็กแท่นเครื่องและกันตก", "Machine Skid & Guardrail Fabrication", "设备钢结构底座与护栏定制"),
      spec: l("ตัดพับและเชื่อมเหล็ก H-Beam ตามแบบวิศวกรรมลูกค้า", "Custom welded H-beam skid and safety rails to drawing", "按客户工程图纸切割焊接H型钢底座及防护栏"),
      unit: l("งาน", "job", "项"),
      refPrice: 92000,
      leadDays: 14,
      icon: "press",
    },
    {
      id: "ind-04",
      sku: "GC-HV-300",
      category: "hvac",
      name: l("ติดตั้งระบบชิลเลอร์น้ำเย็นอุตสาหกรรม", "Industrial Water Chiller Package", "工业冷水机组系统"),
      spec: l("ขนาดทำความเย็น 25 ตัน พร้อมปั๊มหมุนเวียนและฉนวนท่อ", "25 RT capacity with circulation pump and insulated headers", "制冷量25冷吨，含循环水泵与保温管路"),
      unit: l("ระบบ", "system", "套"),
      refPrice: 390000,
      leadDays: 35,
      icon: "chiller",
    },
    {
      id: "ind-05",
      sku: "GC-HV-410",
      category: "hvac",
      name: l("ชุดดูดฝุ่นไซโคลนและท่อลมสไปรัล", "Cyclone Dust Collector & Spiral Duct", "旋风除尘器与螺旋风管"),
      spec: l("รองรับ 6–12 จุดเครื่องจักร พร้อมแดมเปอร์เปิดปิดแยกโซน", "Supports 6–12 drop points with zone shutoff dampers", "支持6–12个工位吸尘点，配分区截止风门"),
      unit: l("ระบบ", "system", "套"),
      refPrice: 215000,
      leadDays: 24,
      icon: "duct",
    },
    {
      id: "ind-06",
      sku: "GC-EL-110",
      category: "electrical",
      name: l("ตู้ควบคุมหลัก MDB / DB มาตรฐาน IP54", "MDB / DB Main Panel (IP54)", "MDB / DB 主配电控制柜（IP54）"),
      spec: l("เหล็กหนา 2 มม. เดินสายบัสบาร์ทองแดง พร้อมแบบ Single Line", "2 mm enclosure, copper busbar, full single-line diagram", "2毫米钢板柜体、铜排母线，附完整单线图"),
      unit: l("ตู้", "panel", "台"),
      refPrice: 128000,
      leadDays: 18,
      icon: "panel",
    },
    {
      id: "ind-07",
      sku: "GC-EL-220",
      category: "electrical",
      name: l("ชุด PLC และหน้าจอ HMI คุมสายการผลิต", "PLC + HMI Line Control Upgrade", "PLC与HMI产线控制升级"),
      spec: l("โปรแกรมควบคุม จอสัมผัส 10 นิ้ว บันทึกสถานะการทำงาน", "PLC logic, 10\" HMI touch screen, runtime event logging", "含PLC控制程序、10英寸触摸屏及运行记录"),
      unit: l("ระบบ", "system", "套"),
      refPrice: 165000,
      leadDays: 21,
      icon: "sensor",
    },
    {
      id: "ind-08",
      sku: "GC-EL-330",
      category: "electrical",
      name: l("ระบบปั๊มบูสเตอร์แรงดันคงที่", "Constant-Pressure Booster Pump Skid", "恒压变频增压泵组"),
      spec: l("ปั๊มสแตนเลสคู่พร้อมอินเวอร์เตอร์สลับการทำงานอัตโนมัติ", "Dual stainless pumps with auto-alternating VFD panel", "双不锈钢泵配置，自动交替变频控制"),
      unit: l("ชุด", "set", "套"),
      refPrice: 112000,
      leadDays: 16,
      icon: "pump",
    },
    {
      id: "ind-09",
      sku: "GC-MN-101",
      category: "maintenance",
      name: l("สัญญาระบบบำรุงรักษาเชิงป้องกันรายไตรมาส", "Quarterly Preventive Maintenance Plan", "季度预防性维护合同"),
      spec: l("ตรวจเช็กแบริ่ง ความตึงสายพาน ตู้ไฟ และรายงานภาพถ่าย 4 ครั้ง/ปี", "Bearings, belt tension, electrical checks, 4 photo reports/yr", "含轴承、皮带张紧与电柜检查，每年4次图文报告"),
      unit: l("ปี", "year", "年"),
      refPrice: 78000,
      leadDays: 7,
      icon: "wrench",
    },
    {
      id: "ind-10",
      sku: "GC-MN-205",
      category: "maintenance",
      name: l("ตรวจวัดอุณหภูมิตู้ไฟและปรับตั้งเซนเซอร์", "Thermal Panel Inspection & Calibration", "配电柜红外测温与传感器校准"),
      spec: l("สแกนจุดร้อนด้วยกล้องความร้อน พร้อมรายงานจุดเสี่ยงเบื้องต้น", "IR thermography scan with prioritized risk summary report", "红外热成像扫描发热点，提供风险分级摘要报告"),
      unit: l("ครั้ง", "visit", "次"),
      refPrice: 19500,
      leadDays: 5,
      icon: "gauge",
    },
  ] as CatalogItem[],
  quoteDialog: {
    title: l("ใบขอใบเสนอราคา (ตัวอย่าง)", "Request for Quotation (Demo)", "询价单提交（示例）"),
    company: l("ชื่อบริษัท / โรงงาน", "Company / Plant Name", "公司 / 工厂名称"),
    contact: l("ชื่อผู้ติดต่อ", "Contact Person", "联系人姓名"),
    phone: l("เบอร์โทรศัพท์หรืออีเมล", "Phone or Email", "电话或电子邮箱"),
    province: l("จังหวัดที่ตั้งหน้างาน", "Site Province", "项目所在府/省"),
    targetDate: l("วันที่ต้องการให้ติดต่อหรือติดตั้ง", "Preferred Contact / Target Date", "期望联系或交付日期"),
    notes: l("รายละเอียดหน้างานเพิ่มเติม", "Additional Site Notes", "补充现场说明"),
    selectedList: l("รายการที่เลือก", "Selected Items", "已选产品/服务"),
    emptyWarn: l("กรุณาเลือกอย่างน้อย 1 รายการจากแคตตาล็อกก่อน", "Please select at least 1 item from the catalogue.", "请先在目录中至少选择 1 项。"),
    noItemsHint: l("ยังไม่ได้เลือกรายการ ระบบจะเปิดให้ส่งคำขอแบบทั่วไปได้", "No catalogue item selected yet — you can still submit a general inquiry.", "暂未选择具体项目，也可提交一般咨询。"),
    savedBanner: l("บันทึกคำขอใบเสนอราคาตัวอย่างไว้ในเครื่องแล้ว เลขอ้างอิง:", "Saved demo quote request locally. Reference:", "已在本地保存示例询价记录，参考编号："),
    subtotal: l("ยอดประมาณการอ้างอิง", "Reference Estimate", "参考总价"),
  },
  survey: {
    index: "04",
    title: l("ปฏิทินนัดสำรวจหน้างาน", "Site Survey Calendar", "现场勘测日历"),
    lead: l(
      "เลือกวันว่างบนปฏิทิน (ปิดวันอาทิตย์และวันที่คิวเต็ม) เพื่อดูช่วงเวลาและส่งคำขอนัดหมายทีมวิศวกร",
      "Choose an available date (Sundays and full dates are disabled) to view time slots and schedule an engineering team.",
      "请在日历中选择可约日期（周日及已满日期不可选），查看时段并预约工程团队。"
    ),
    markFull: l("เต็ม", "Full", "已满"),
    markOpen: l("ว่าง", "Open", "可约"),
    markBooked: l("นัดแล้ว", "Booked", "已约"),
    legendOpen: l("วันว่างนัดสำรวจ", "Available date", "可约日期"),
    legendFull: l("คิวเต็ม", "Fully booked", "已排满"),
    legendBooked: l("รายการนัดของคุณ (ตัวอย่าง)", "Your demo booking", "您的示例预约"),
    pickPrompt: l("กรุณาเลือกวันที่บนปฏิทินทางซ้าย", "Select a date on the calendar to inspect slots.", "请先在左侧日历选择日期查看可用时段。"),
    selectedDate: l("วันที่เลือก", "Selected Date", "已选日期"),
    slotLabel: l("เลือกช่วงเวลานัดสำรวจ", "Select Survey Time Slot", "选择勘测时段"),
    bookBtn: l("ขอนัดสำรวจหน้างานวันดังกล่าว", "Book Survey for This Date", "预约该日现场勘测"),
    teamLabel: l("ทีมวิศวกรที่ดูแล", "Assigned Team", "负责团队"),
    dialogTitle: l("ยืนยันนัดสำรวจหน้างาน (ตัวอย่าง)", "Site Survey Booking (Demo)", "确认现场勘测预约（示例）"),
    dateTimeLabel: l("วันและเวลาสำรวจ", "Survey Date & Time", "勘测日期与时间"),
    provinceLabel: l("จังหวัด / นิคมอุตสาหกรรม", "Province / Industrial Estate", "府/省 / 工业园区"),
    scopeLabel: l("หัวข้อที่ต้องการสำรวจ", "Survey Topic", "勘测主题"),
    savedList: l("นัดหมายตัวอย่างที่บันทึกไว้", "Saved Demo Bookings", "已保存的示例预约"),
    teams: [
      l("ทีม A · กลไกและสายพาน", "Team A · Mechanical & Conveyors", "A组 · 机械与输送"),
      l("ทีม B · ไฟฟ้าและ HVAC", "Team B · Electrical & HVAC", "B组 · 电气与暖通"),
    ],
  },
  provinces: [
    { value: "bangkok", label: l("กรุงเทพมหานคร", "Bangkok", "曼谷") },
    { value: "chonburi", label: l("ชลบุรี (นิคมฯ อีสเทิร์น)", "Chonburi (Eastern Zone)", "春武里（东部工业区）") },
    { value: "rayong", label: l("ระยอง", "Rayong", "罗勇") },
    { value: "samutprakan", label: l("สมุทรปราการ", "Samut Prakan", "北榄") },
    { value: "ayutthaya", label: l("พระนครศรีอยุธยา", "Phra Nakhon Si Ayutthaya", "大城") },
    { value: "pathumthani", label: l("ปทุมธานี", "Pathum Thani", "巴吞他尼") },
    { value: "chachoengsao", label: l("ฉะเชิงเทรา", "Chachoengsao", "北柳") },
  ],
  surveyTopics: [
    { value: "conveyor", label: l("ติดตั้งหรือขยายสายพานลำเลียง", "Conveyor installation / expansion", "输送线安装或扩容") },
    { value: "hvac", label: l("ระบบชิลเลอร์ / ปรับอากาศ / ดูดฝุ่น", "Chiller / HVAC / Dust extraction", "冷水机 / 暖通 / 除尘系统") },
    { value: "electrical", label: l("ตู้ควบคุม MDB / ระบบอัตโนมัติ", "MDB panel / Automation upgrade", "配电柜 / 自动化升级") },
    { value: "maintenance", label: l("ตรวจเช็กและทำสัญญาบำรุงรักษา", "Maintenance & thermal audit", "维保与热成像检测") },
  ],
  contact: {
    index: "05",
    title: l("ข้อมูลติดต่อสำนักงานตัวอย่าง", "Sample Office Contact", "示例办公联系方式"),
    addressLabel: l("ที่อยู่", "Address", "地址"),
    address: l("88/12 ถนนตัวอย่าง แขวงอุตสาหกรรม เขตสมมติ กรุงเทพฯ 10000", "88/12 Sample Road, Demo Industrial District, Bangkok 10000", "曼谷示例工业区示例路88/12号 10000"),
    phoneLabel: l("โทรศัพท์", "Phone", "电话"),
    phone: "02-000-0101",
    emailLabel: l("อีเมล", "Email", "电子邮箱"),
    email: "engineering@example.com",
    hoursLabel: l("เวลาทำการ", "Hours", "营业时间"),
    hours: l("จันทร์–เสาร์ 08:30–17:30 น.", "Mon–Sat 08:30–17:30", "周一至周六 08:30–17:30"),
    mapTitle: l("แผนผังที่ตั้งสำนักงานตัวอย่าง", "Sample office location schematic", "示例办公地址示意图"),
  },
};
