import { l, type L } from "@/lib/i18n";
import { addDays } from "@/lib/datetime";

export type Stage = "rfq" | "survey" | "quote" | "production" | "install";
export const STAGES: Stage[] = ["rfq", "survey", "quote", "production", "install"];

export type Deal = {
  id: string;
  code: string;
  client: L;
  sku: string;
  title: L;
  teamId: "a" | "b";
  stage: Stage;
  value: number;
  dueDate: string;
  daysSinceFollowUp: number;
  followedUpToday?: boolean;
};

export type PmContract = {
  id: string;
  code: string;
  client: L;
  asset: L;
  teamId: "a" | "b";
  nextDate: string;
  scheduled: boolean;
};

export type IndustrialDashState = {
  deals: Deal[];
  pms: PmContract[];
};

export const IND_DASH_TEXT = {
  title: l("ศูนย์ควบคุมงานวิศวกรรม", "Engineering Operations", "工程项目看板"),
  tabs: {
    today: l("วันนี้", "Today", "今日"),
    pipeline: l("ไปป์ไลน์งาน", "Pipeline", "项目流程"),
    pm: l("PM และกำหนดส่ง", "PM & Deadlines", "维保与交期"),
    schedule: l("ปฏิทินและกราฟ", "Calendar & Charts", "日历与图表"),
  },
  stages: {
    rfq: l("ใบขอราคา", "RFQ", "询价"),
    survey: l("สำรวจหน้างาน", "Site Survey", "勘测"),
    quote: l("เสนอราคา", "Quoted", "已报价"),
    production: l("กำลังผลิต", "Production", "生产中"),
    install: l("ติดตั้ง", "Install", "安装"),
  } as Record<Stage, L>,
  teams: {
    all: l("ทุกทีมวิศวกร", "All Teams", "全部团队"),
    a: l("ทีม A · กลไกและสายพาน", "Team A · Mechanical", "A组 · 机械输送"),
    b: l("ทีม B · ไฟฟ้าและ HVAC", "Team B · Electrical & HVAC", "B组 · 电气暖通"),
  },
  kpi: {
    pipelineVal: l("มูลค่างานในมือ", "Open Pipeline Value", "在手项目总额"),
    staleQuotes: l("ใบเสนอราคาค้างตาม", "Stale Quotes", "待跟进报价"),
    atRisk: l("กำหนดส่งเสี่ยงล่าช้า", "At-Risk Deadlines", "延误风险"),
    pmDue: l("สัญญา PM ใกล้รอบ", "PM Visits Due", "待排期维保"),
    activeDeals: l("โครงการทั้งหมด", "active projects", "个在途项目"),
    staleNote: l("เกิน 3 วันไม่ติดต่อ", "Over 3 days idle", "超过3天未跟进"),
    riskNote: l("เหลือไม่เกิน 4 วัน", "Due within 4 days", "4天内到期"),
    pmNote: l("รอบภายใน 14 วัน", "Due within 14 days", "14天内到期"),
  },
  actions: {
    todayTitle: l("สิ่งที่ต้องทำวันนี้", "Action Queue for Today", "今日待办"),
    todayNote: l("กดเปลี่ยนสถานะเพื่ออัปเดตตัวเลขทั้งแดชบอร์ด", "Click actions to update live demo KPIs.", "点击操作即时更新看板数据。"),
    advance: l("เลื่อนขั้น", "Advance", "推进阶段"),
    doneInstall: l("ขั้นสุดท้าย", "Final Stage", "最终阶段"),
    followUp: l("บันทึกว่าตามแล้ว", "Mark Followed Up", "已跟进"),
    followed: l("ตามแล้ววันนี้", "Followed Today", "今日已跟进"),
    schedulePm: l("นัดรอบ PM", "Schedule PM", "安排维保"),
    pmScheduled: l("นัดหมายแล้ว", "Scheduled", "已排期"),
    allClear: l("ไม่มีงานค้างเร่งด่วนแล้ว", "All urgent actions are cleared.", "暂无紧急待办。"),
    filterTeam: l("กรองตามทีมวิศวกร", "Filter by Team", "按工程团队筛选"),
    overdueLabel: l("เสี่ยงล่าช้า", "At Risk", "有风险"),
    onTrackLabel: l("ตามแผน", "On Track", "正常"),
    staleBadge: l("ค้าง", "Idle", "滞留"),
    daysUnit: l("วัน", "d", "天"),
    duePrefix: l("กำหนดส่ง", "Due", "交期"),
    stalePanel: l("ใบเสนอราคาค้างตาม", "Quotes Needing Follow-Up", "待跟进报价单"),
    riskPanel: l("งานเสี่ยงเกินกำหนด", "At-Risk Delivery Jobs", "临期风险项目"),
    pmPanel: l("สัญญา PM ใกล้รอบตรวจเช็ก", "PM Contracts Due Soon", "即将到期维保合同"),
  },
  charts: {
    stageQ: l("มูลค่างานกระจุกตัวอยู่ที่ขั้นไหนมากที่สุด?", "Which stage holds the most pipeline value?", "哪个阶段沉淀的项目金额最高？"),
    stageAns: (stage: string, val: string) => l(
      `สูงสุดที่ขั้น ${stage} มูลค่า ${val}`,
      `Highest at ${stage} with ${val}.`,
      `最高集中在「${stage}」，合计 ${val}。`
    ),
    weekQ: l("กำหนดส่งมอบกระจุกตัวในสัปดาห์ไหน?", "Which upcoming window has the most due dates?", "未来哪个时间段交付最集中？"),
    weekAns: (bucket: string, count: number) => l(
      `ช่วงที่แน่นที่สุดคือ ${bucket} (${count} งาน)`,
      `Busiest window is ${bucket} (${count} jobs).`,
      `最集中的是「${bucket}」（${count} 项）。`
    ),
    buckets: [
      l("วันนี้–3 วัน", "0–3 days", "0–3天"),
      l("4–7 วัน", "4–7 days", "4–7天"),
      l("8–14 วัน", "8–14 days", "8–14天"),
      l("15+ วัน", "15+ days", "15+天"),
    ],
  },
  cal: {
    title: l("ปฏิทินกำหนดส่งและรอบ PM", "Deliveries & PM Calendar", "交付与维保日历"),
    note: l("แตะวันที่มีป้ายเพื่อดูรายการของวันนั้น", "Select a marked day to inspect its items.", "点击有标记的日期查看当日安排。"),
    emptyDay: l("ไม่มีกำหนดส่งหรือรอบ PM ในวันนี้", "No deliveries or PM visits on this date.", "该日无交付或维保任务。"),
    markDue: l("ส่ง", "Due", "交"),
    markPm: l("PM", "PM", "保"),
    deliveryTag: l("กำหนดส่งโครงการ", "Project Due", "项目交付"),
    pmTag: l("รอบ PM", "PM Visit", "维保巡检"),
  },
};

export function seedIndustrial(today: string): IndustrialDashState {
  return {
    deals: [
      {
        id: "d1", code: "RFQ-261", client: l("บจก. สยามฟู้ดแพ็ค (สมมติ)", "Siam Foodpack Co. (Demo)", "暹罗食品包装（示例）"),
        sku: "GC-CV-240", title: l("สายพาน PVC ไลน์คัดแยกสแตนเลส", "Stainless PVC Sorting Belt", "不锈钢PVC分拣输送带"),
        teamId: "a", stage: "rfq", value: 370000, dueDate: addDays(today, 12), daysSinceFollowUp: 2,
      },
      {
        id: "d2", code: "RFQ-258", client: l("โรงงาน พลาสติกตะวันออก (สมมติ)", "Eastern Plastics (Demo)", "东部塑料厂（示例）"),
        sku: "GC-HV-300", title: l("ติดตั้งระบบชิลเลอร์น้ำเย็น 25 ตัน", "25 RT Water Chiller Package", "25冷吨冷水机组系统"),
        teamId: "b", stage: "survey", value: 390000, dueDate: addDays(today, 9), daysSinceFollowUp: 1,
      },
      {
        id: "d3", code: "QT-412", client: l("บจก. วู้ดคราฟท์เดโม", "Woodcraft Demo Co.", "示例木艺工厂"),
        sku: "GC-HV-410", title: l("ชุดดูดฝุ่นไซโคลนและท่อลมสไปรัล", "Cyclone Dust Collector & Duct", "旋风除尘器与螺旋风管"),
        teamId: "b", stage: "quote", value: 215000, dueDate: addDays(today, 6), daysSinceFollowUp: 5,
      },
      {
        id: "d4", code: "QT-409", client: l("บจก. โมเดิร์นเมทัล (สมมติ)", "Modern Metal Demo", "现代金属示例厂"),
        sku: "GC-EL-110", title: l("ตู้ควบคุมหลัก MDB IP54 ×2", "MDB Main Panel IP54 ×2", "MDB主配电柜 ×2"),
        teamId: "b", stage: "quote", value: 256000, dueDate: addDays(today, 3), daysSinceFollowUp: 6,
      },
      {
        id: "d5", code: "PR-118", client: l("บจก. กรีนแพ็คโลจิสติกส์ (สมมติ)", "Greenpack Logistics (Demo)", "绿包物流（示例）"),
        sku: "GC-CV-120", title: l("สายพานลำเลียงลูกกลิ้งขับเคลื่อน", "Motorized Roller Conveyor", "动力滚筒输送机"),
        teamId: "a", stage: "production", value: 290000, dueDate: addDays(today, 2), daysSinceFollowUp: 0,
      },
      {
        id: "d6", code: "PR-121", client: l("บจก. แสงไทยพาร์ท (สมมติ)", "Saengthai Parts (Demo)", "泰光零件（示例）"),
        sku: "GC-PR-080", title: l("โครงสร้างเหล็กแท่นเครื่องและกันตก", "Machine Skid & Guardrail", "设备钢结构底座与护栏"),
        teamId: "a", stage: "production", value: 184000, dueDate: addDays(today, 16), daysSinceFollowUp: 0,
      },
      {
        id: "d7", code: "IN-088", client: l("โรงงานน้ำดื่มสมมติ", "Sample Beverage Plant", "示例饮品工厂"),
        sku: "GC-EL-220", title: l("ชุด PLC และหน้าจอ HMI คุมสายผลิต", "PLC + HMI Line Upgrade", "PLC与HMI产线升级"),
        teamId: "b", stage: "install", value: 165000, dueDate: addDays(today, 1), daysSinceFollowUp: 0,
      },
    ],
    pms: [
      {
        id: "pm1", code: "PM-901", client: l("บจก. สยามฟู้ดแพ็ค (สมมติ)", "Siam Foodpack Co. (Demo)", "暹罗食品包装（示例）"),
        asset: l("สายพานลำเลียงไลน์ 1–2 (GC-MN-101)", "Conveyor Lines 1–2 (GC-MN-101)", "1-2号输送线（GC-MN-101）"),
        teamId: "a", nextDate: addDays(today, 3), scheduled: false,
      },
      {
        id: "pm2", code: "PM-904", client: l("บจก. อีสเทิร์นโคลด์ (สมมติ)", "Eastern Cold Demo", "东部冷链示例"),
        asset: l("ตรวจวัดอุณหภูมิตู้ไฟ (GC-MN-205)", "Thermal Panel Scan (GC-MN-205)", "配电柜红外测温（GC-MN-205）"),
        teamId: "b", nextDate: addDays(today, 7), scheduled: false,
      },
      {
        id: "pm3", code: "PM-907", client: l("บจก. อัลฟ่าออโต้พาร์ท (สมมติ)", "Alpha Autoparts Demo", "示例汽配厂"),
        asset: l("บำรุงรักษาระบบปั๊มบูสเตอร์ (GC-MN-101)", "Booster Pump Skid PM (GC-MN-101)", "增压泵组维保（GC-MN-101）"),
        teamId: "b", nextDate: addDays(today, 11), scheduled: true,
      },
    ],
  };
}
