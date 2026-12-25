import { t, type Business, num } from "../types";
import { customerRef, customers, documents, events } from "../shared";
import { flow, m } from "./short";

const C1 = "บจก.นำเข้าทองดี|Thongdee Imports|通迪进口";
const C2 = "สำนักงานกฎหมายร่มไม้|Rommai Law Office|榕荫律师事务所";

export const services: Business = {
  footer: ["overview", "projects", "linguists", "calendar"],
  roles: [
    { id: "owner", label: t("ผู้จัดการ|Manager|经理"), modules: "*" },
    { id: "pm", label: t("ผู้ประสานงาน|Coordinator|项目协调员"), modules: ["overview", "customers", "quotes", "projects", "linguists", "files", "calendar", "portal"] },
    { id: "finance", label: t("การเงิน|Finance|财务"), modules: ["overview", "documents", "payables", "calendar"] },
  ],
  modules: [
    customers([[C1, "02-000-2201"], [C2, "02-000-2202"]]),
    m("core", "quotes|quote", "ใบเสนอราคาต่อคำ/หน้า|Per-word and per-page quotes|按字数页数报价", "เสนอราคาจากปริมาณงาน|Quote from job volume|按工作量报价",
      ["no:text:เลขที่|No.|单号", customerRef(), "volume:number:จำนวนหน้า|Pages|页数", "amount:money:ยอดเสนอ|Quoted|报价金额"], flow.check,
      [[0, "Q-331", C1, "42", "18900"], [1, "Q-329", C2, "12", "7200"]]),
    m("core", "projects|briefcase", "งานและกำหนดส่ง|Projects and deadlines|项目与交期", "สถานะงานแปลและที่ปรึกษา|Translation and advisory job status|翻译与咨询项目进度",
      ["title:text:ชื่องาน|Project|项目", customerRef(), "who:ref:ผู้รับงาน|Assignee|承接人", "due:date:กำหนดส่ง|Due date|交期"].map((x, i) => (i === 2 ? { key: "who", type: "ref" as const, ref: "linguists", label: t("ผู้รับงาน|Assignee|承接人") } : x)), flow.todo,
      [[1, "คู่มือสินค้า ไทย-จีน|Product manual TH-ZH|产品手册泰译中", C1, "คุณลิน (สมมติ)|Lin (fictional)|Lin（虚构）", "@2"], [0, "สัญญาเช่า ไทย-อังกฤษ|Lease contract TH-EN|租赁合同泰译英", C2, "คุณอาร์ต (สมมติ)|Art (fictional)|Art（虚构）", "@5"]]),
    m("core", "linguists|languages", "ผู้แปลและผู้เชี่ยวชาญ|Linguists and experts|译员与专家", "ภาษา ความถนัด และอัตราจ้าง|Languages, specialty and rate|语言、专长与费率",
      ["name:text:ชื่อ|Name|姓名", "pair:text:คู่ภาษา|Language pair|语言对", "rate:money:อัตราต่อหน้า|Rate per page|每页费率"], flow.on,
      [[1, "คุณลิน (สมมติ)|Lin (fictional)|Lin（虚构）", "ไทย-จีน|Thai-Chinese|泰中", "280"], [1, "คุณอาร์ต (สมมติ)|Art (fictional)|Art（虚构）", "ไทย-อังกฤษ|Thai-English|泰英", "320"]]),
    m("core", "payables|wallet", "ค่าจ้างผู้แปล|Linguist payments|译员付款", "ยอดค้างจ่ายต่อผู้รับงาน|Amounts owed to assignees|应付承接人款项",
      ["payee:text:ผู้รับเงิน|Payee|收款人", "job:text:งาน|Job|项目", "amount:money:ยอดเงิน|Amount|金额", "due:date:นัดจ่าย|Pay date|付款日"], flow.pay,
      [[0, "คุณลิน (สมมติ)|Lin (fictional)|Lin（虚构）", "คู่มือสินค้า|Product manual|产品手册", "9800", "@12"]]),
    m("core", "files|folder", "ไฟล์งาน|Job files|项目文件", "รายการไฟล์พร้อมสิทธิ์และรุ่นแก้ไข|File list with access level and version|文件清单、权限与版本",
      ["name:text:ชื่อไฟล์|File|文件名", "access:select:สิทธิ์เข้าถึง|Access|访问权限", "version:text:รุ่น|Version|版本"].map((x, i) => (i === 1 ? { key: "access", type: "select" as const, label: t("สิทธิ์เข้าถึง|Access|访问权限"), options: [t("เฉพาะทีมงาน|Project team only|仅项目组"), t("ทุกคนในบริษัท|Whole company|全公司")] } : x)), flow.check,
      [[0, "manual-draft.docx", "เฉพาะทีมงาน|Project team only|仅项目组", "v2"], [1, "lease-final.pdf", "เฉพาะทีมงาน|Project team only|仅项目组", "v3"]]),
    documents([[1, "INV-S204", C1, "18900", "@7"], [0, "Q-329", C2, "7200", "@14"]]),
    events([[0, "ประชุมปรึกษาลูกค้า|Client advisory meeting|客户咨询会议", "@1", "ผู้จัดการ|Manager|经理"]]),
    m("addon", "portal|globe", "พอร์ทัลลูกค้า|Client portal|客户门户", "คำขอและการอนุมัติจากลูกค้า|Client requests and approvals|客户申请与确认",
      [customerRef(), "request:text:คำขอ|Request|申请"], flow.todo, [[0, C1, "ขออนุมัติคำศัพท์เฉพาะ|Approve glossary terms|确认术语"]]),
    m("addon", "glossary|book", "คลังคำศัพท์|Glossary|术语库", "คำแปลมาตรฐานของลูกค้าแต่ละราย|Standard terms per client|各客户标准术语",
      ["term:text:คำต้นทาง|Source term|原词", "target:text:คำแปล|Translation|译法", customerRef()], flow.on, [[1, "ใบกำกับสินค้า|invoice|发票", "commercial invoice", C1]]),
    m("addon", "timesheet|clock", "บันทึกชั่วโมงที่ปรึกษา|Consulting timesheet|咨询工时", "เวลาทำงานเพื่อวางบิลรายชั่วโมง|Hours for hourly billing|按小时计费工时",
      [customerRef(), "hours:number:ชั่วโมง|Hours|小时", "date:date:วันที่|Date|日期"], flow.check, [[0, C2, "3", "@-1"]]),
    m("addon", "review|check", "ตรวจคุณภาพงานแปล|Translation QA|译文质检", "คะแนนและข้อแก้ไขก่อนส่งมอบ|Score and fixes before delivery|交付前评分与修改",
      ["job:text:งาน|Job|项目", "score:number:คะแนน|Score|评分"], flow.check, [[0, "คู่มือสินค้า|Product manual|产品手册", "92"]]),
    m("addon", "contracts|signature", "สัญญาและลายเซ็น|Contracts and e-signature|合同与电子签", "สถานะส่งเซ็น ตัวอย่างนี้ไม่มีผลเป็นลายเซ็นจริง|Signing status; this demo is not a real signature|签署状态，演示不构成真实签名",
      [customerRef(), "doc:text:สัญญา|Contract|合同", "date:date:ครบกำหนด|Due|截止日"], flow.check, [[0, C1, "สัญญารักษาความลับ|Non-disclosure agreement|保密协议", "@3"]]),
    m("addon", "profit|chart", "กำไรรายงาน|Job profitability|项目利润", "รายรับเทียบต้นทุนของแต่ละงาน|Income against cost per job|每个项目的收入与成本",
      ["job:text:งาน|Job|项目", "income:money:รายรับ|Income|收入", "cost:money:ต้นทุน|Cost|成本"], flow.check, [[0, "แปลคู่มือเครื่องจักร|Machine manual translation|设备手册翻译", "28000", "16500"]], { computed: [{ label: t("กำไร|Profit|利润"), money: true, value: (r) => num(r.v.income) - num(r.v.cost) }] }),
  ],
};
