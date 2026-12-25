import { l, type L } from "@/lib/i18n";
import { addDays } from "@/lib/datetime";

export type JobStage = "waiting_docs" | "translating" | "reviewing" | "ready" | "delivered";
export const JOB_STAGES: JobStage[] = ["waiting_docs", "translating", "reviewing", "ready", "delivered"];

export type Translator = {
  id: string;
  name: L;
  pairs: L;
  capacityPages: number;
};

export type TranslationJob = {
  id: string;
  code: string;
  client: L;
  serviceCode: string;
  title: L;
  pairLabel: L;
  pages: number;
  fee: number;
  stage: JobStage;
  translatorId: string;
  dueDate: string;
  paid: boolean;
  docsMissing: boolean;
};

export type ServicesDashState = {
  jobs: TranslationJob[];
};

export const TRANSLATORS: Translator[] = [
  { id: "tr-araya", name: l("อารยา (ไทย-อังกฤษ)", "Araya (TH-EN)", "Araya（泰英）"), pairs: l("กฎหมาย / ราชการ", "Legal / Official", "法律 / 证件"), capacityPages: 25 },
  { id: "tr-wei", name: l("เวย์หลิน (ไทย-จีน)", "Weilin (TH-CN)", "Weilin（泰中）"), pairs: l("ธุรกิจ / การค้า", "Business / Trade", "商务 / 贸易"), capacityPages: 22 },
  { id: "tr-kavin", name: l("กวิน (อังกฤษ-จีน)", "Kavin (EN-CN)", "Kavin（英中）"), pairs: l("เทคนิค / SOP", "Technical / SOP", "技术 / SOP"), capacityPages: 20 },
];

export const SVC_DASH_TEXT = {
  title: l("บอร์ดงานแปลและที่ปรึกษา", "Translation Operations Desk", "翻译与咨询业务看板"),
  tabs: {
    today: l("วันนี้", "Today", "今日"),
    workboard: l("บอร์ดงานเอกสาร", "Document Workboard", "文档任务板"),
    billing: l("ภาระงานและการชำระ", "Workload & Billing", "负荷与账款"),
    calendar: l("ปฏิทินและรายงาน", "Calendar & Reports", "日历与报表"),
  },
  stages: {
    waiting_docs: l("รอเอกสารลูกค้า", "Waiting Docs", "待收原件"),
    translating: l("กำลังแปล", "Translating", "翻译中"),
    reviewing: l("ตรวจทาน", "Reviewing", "审校中"),
    ready: l("พร้อมส่ง", "Ready", "待交付"),
    delivered: l("ส่งมอบแล้ว", "Delivered", "已交付"),
  } as Record<JobStage, L>,
  kpi: {
    activeJobs: l("งานที่กำลังดำเนินการ", "Active Jobs", "进行中任务"),
    waitingDocs: l("รอเอกสารจากลูกค้า", "Waiting on Client", "待客户补件"),
    dueSoon: l("เส้นตายภายใน 2 วัน", "Due in ≤2 Days", "2天内截止"),
    unpaid: l("ยอดค้างชำระ", "Unpaid Balance", "待收款总额"),
    pagesNote: l("หน้ารวมที่ยังไม่ส่งมอบ", "open pages in queue", "页待处理"),
    docsNote: l("ติดตามไฟล์ต้นฉบับ", "Need source files", "需催收原件"),
    dueNote: l("จัดลำดับความสำคัญก่อน", "Prioritize delivery", "优先安排交付"),
    unpaidNote: (n: number) => l(`${n} รายการยังไม่ชำระ`, `${n} unpaid invoices`, `${n} 笔待收款`),
  },
  actions: {
    allStages: l("ทุกขั้นตอน", "All Stages", "全部阶段"),
    filterStage: l("กรองตามขั้นตอน", "Filter Stage", "按阶段筛选"),
    assignLabel: l("มอบหมายผู้แปล", "Translator", "指派译员"),
    docsIn: l("ได้รับเอกสารแล้ว", "Docs Received", "已收原件"),
    nextStage: l("ขั้นถัดไป", "Next Stage", "推进阶段"),
    deliveredLabel: l("ส่งแล้ว", "Delivered", "已交付"),
    markPaid: l("รับชำระแล้ว", "Mark Paid", "确认收款"),
    paidBadge: l("ชำระแล้ว", "Paid", "已付款"),
    unpaidBadge: l("ค้างชำระ", "Unpaid", "待收款"),
    dueLabel: l("เส้นตาย", "Due", "截止"),
    pagesUnit: l("หน้า", "p.", "页"),
    urgentTitle: l("งานด่วน / รอเอกสาร / ค้างชำระ", "Urgent Deadlines, Missing Docs & Billing", "紧急交期、待补件与待收款"),
    urgentNote: l("กดอัปเดตสถานะเพื่อเปลี่ยนตัวเลขและกราฟทันที", "Updates reflect instantly across KPIs and charts.", "操作后指标与图表实时同步。"),
    allClear: l("ไม่มีงานค้างเร่งด่วนในวันนี้", "Nothing urgent remaining today.", "今日无紧急待办。"),
    billingTitle: l("รายการค้างชำระและประวัติการรับเงิน", "Invoice & Payment Ledger", "账款与收款明细"),
    workloadNote: l("เปลี่ยนผู้แปลได้ในหน้าบอร์ดงานเอกสาร", "Reassign translators in the Document Workboard.", "可在文档任务板中调整译员分配。"),
    missingDocsTag: l("ขาดเอกสาร", "Missing Docs", "缺原件"),
  },
  charts: {
    loadQ: l("ผู้แปลคนไหนมีภาระงานหน้าเอกสารสูงสุด?", "Who carries the heaviest active page load?", "哪位译员当前待译页数最多？"),
    loadAns: (name: string, pages: number) => l(
      `${name} รับผิดชอบสูงสุด ${pages} หน้า`,
      `${name} leads with ${pages} active pages.`,
      `${name} 负荷最高（${pages} 页）。`
    ),
    dueQ: l("เส้นตายงานกระจุกตัวในช่วงวันไหน?", "When are upcoming document deadlines clustered?", "近期交付截止集中在哪些时间？"),
    dueAns: (bucket: string, n: number) => l(
      `แน่นที่สุดช่วง ${bucket} (${n} งาน)`,
      `Peak window is ${bucket} (${n} jobs).`,
      `最集中在「${bucket}」（${n} 单）。`
    ),
    stageQ: l("จำนวนงานกระจายอยู่แต่ละขั้นอย่างไร?", "How many jobs sit in each stage?", "各阶段任务分布如何？"),
    stageAns: (stage: string, n: number) => l(
      `มากที่สุดที่ขั้น ${stage} (${n} งาน)`,
      `Most jobs sit in ${stage} (${n}).`,
      `最多集中在「${stage}」（${n} 单）。`
    ),
    buckets: [
      l("วันนี้", "Today", "今日"),
      l("1–2 วัน", "1–2d", "1–2天"),
      l("3–5 วัน", "3–5d", "3–5天"),
      l("6+ วัน", "6+d", "6天+"),
    ],
  },
  cal: {
    title: l("ปฏิทินเส้นตายงานเอกสาร", "Document Deadlines Calendar", "文档截止日历"),
    note: l("แตะวันที่มีป้ายเพื่อดูรายการงานที่ต้องส่ง", "Click a marked date to inspect due jobs.", "点击有标记日期查看当日应交任务。"),
    emptyDay: l("ไม่มีกำหนดส่งงานในวันนี้", "No deadlines on this date.", "该日无截止任务。"),
    markDue: l("ส่ง", "Due", "交"),
  },
};

export function seedServices(today: string): ServicesDashState {
  return {
    jobs: [
      {
        id: "j1", code: "WB-301", client: l("คุณกมลชนก (สมมติ)", "K. Kamonchanok (Demo)", "Kamonchanok（示例）"),
        serviceCode: "TR-01", title: l("แปลเอกสารราชการชุดสมรส", "Official Marriage Certificate Set", "婚姻证明官方文件翻译"),
        pairLabel: l("ไทยเป็นอังกฤษ", "TH to EN", "泰译英"), pages: 4, fee: 1800,
        stage: "waiting_docs", translatorId: "tr-araya", dueDate: addDays(today, 2), paid: false, docsMissing: true,
      },
      {
        id: "j2", code: "WB-304", client: l("บจก. ลิงค์เทรด (สมมติ)", "Linktrade Demo Co.", "示例贸易公司"),
        serviceCode: "TR-02", title: l("สัญญาร่วมทุนและข้อตกลง NDA", "Joint Venture & NDA Pack", "合资协议与保密协议"),
        pairLabel: l("ไทยเป็นจีน", "TH to CN", "泰译中"), pages: 12, fee: 13100,
        stage: "translating", translatorId: "tr-wei", dueDate: addDays(today, 1), paid: false, docsMissing: false,
      },
      {
        id: "j3", code: "WB-308", client: l("โรงงาน พริซิชันเดโม", "Precision Demo Plant", "示例精密工厂"),
        serviceCode: "TR-03", title: l("คู่มือ SOP ความปลอดภัยไลน์ผลิต", "Safety SOP Manual", "产线安全SOP手册"),
        pairLabel: l("อังกฤษเป็นจีน", "EN to CN", "英译中"), pages: 14, fee: 13440,
        stage: "translating", translatorId: "tr-kavin", dueDate: addDays(today, 4), paid: true, docsMissing: false,
      },
      {
        id: "j4", code: "WB-311", client: l("บจก. ฮาร์เบอร์สตูดิโอ (สมมติ)", "Harbor Studio (Demo)", "示例工作室"),
        serviceCode: "TR-04", title: l("โปรไฟล์บริษัท 3 ภาษา", "Trilingual Company Profile", "三语企业简介"),
        pairLabel: l("อังกฤษเป็นไทย", "EN to TH", "英译泰"), pages: 8, fee: 5600,
        stage: "reviewing", translatorId: "tr-araya", dueDate: today, paid: false, docsMissing: false,
      },
      {
        id: "j5", code: "WB-315", client: l("คุณธนพร (สมมติ)", "K. Thanaporn (Demo)", "Thanaporn（示例）"),
        serviceCode: "AD-01", title: l("ตรวจชุดเอกสารยื่นต่างประเทศ", "Cross-Border Filing Checklist", "跨境材料清单核对"),
        pairLabel: l("ไทยเป็นจีน", "TH to CN", "泰译中"), pages: 6, fee: 3600,
        stage: "waiting_docs", translatorId: "tr-wei", dueDate: addDays(today, 3), paid: true, docsMissing: true,
      },
      {
        id: "j6", code: "WB-319", client: l("บจก. นอร์ธเอเชีย (สมมติ)", "North Asia Demo", "示例北亚商贸"),
        serviceCode: "TR-02", title: l("ข้อตกลงตัวแทนจำหน่าย", "Distribution Agreement", "经销代理协议"),
        pairLabel: l("จีนเป็นไทย", "CN to TH", "中译泰"), pages: 10, fee: 10900,
        stage: "ready", translatorId: "tr-kavin", dueDate: addDays(today, 1), paid: false, docsMissing: false,
      },
      {
        id: "j7", code: "WB-295", client: l("คุณปริญญา (สมมติ)", "K. Parinya (Demo)", "Parinya（示例）"),
        serviceCode: "TR-01", title: l("หนังสือรับรองบริษัทและรายชื่อ", "Company Affidavit & Shareholder List", "公司注册证明与股东名册"),
        pairLabel: l("ไทยเป็นอังกฤษ", "TH to EN", "泰译英"), pages: 5, fee: 2250,
        stage: "delivered", translatorId: "tr-araya", dueDate: addDays(today, -1), paid: true, docsMissing: false,
      },
    ],
  };
}
