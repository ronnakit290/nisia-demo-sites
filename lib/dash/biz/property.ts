import { t, type Business, num, monthly } from "../types";
import { customerRef, customers, documents, events } from "../shared";
import { flow, m } from "./short";

const C1 = "คุณวิน (สมมติ)|Win (fictional)|Win（虚构）";
const C2 = "คุณนภา (สมมติ)|Napa (fictional)|Napa（虚构）";
const L1 = "บ้านสวนลำดวน|Lamduan Garden House|兰花园别墅";
const L2 = "คอนโดริมคลอง|Canalside Condo|运河公寓";
const listing = () => ({ key: "listing", type: "ref" as const, ref: "listings", label: t("ทรัพย์|Property|房源") });
const agent = "เอเจนต์ก้อย (สมมติ)|Agent Koi (fictional)|经纪人Koi（虚构）";

export const property: Business = {
  footer: ["overview", "leads", "listings", "calendar"],
  roles: [
    { id: "owner", label: t("หัวหน้าทีมขาย|Sales lead|销售主管"), modules: "*" },
    { id: "agent", label: t("เอเจนต์|Agent|经纪人"), modules: ["overview", "customers", "leads", "listings", "deals", "viewings", "calendar", "matching"] },
    { id: "admin", label: t("ธุรการ|Back office|行政"), modules: ["overview", "listings", "files", "documents", "commission", "calendar"] },
  ],
  modules: [
    customers([[C1, "08x-000-0021"], [C2, "08x-000-0022"]]),
    m("core", "leads|target", "ลีดและการติดตาม|Leads and follow-up|线索与跟进", "ที่มาของลีดและวันติดตามครั้งถัดไป|Lead source and next follow-up|线索来源与下次跟进",
      [customerRef(), "source:text:ที่มา|Source|来源", "follow:date:ติดตาม|Follow up|跟进日"], flow.todo, [[0, C1, "เพจโซเชียล|Social page|社交主页", "@0"], [1, C2, "คนแนะนำ|Referral|熟人介绍", "@2"]]),
    m("core", "listings|building", "ทรัพย์ในมือ|Listings|房源", "ราคา สถานะ และประเภทสัญญานายหน้า|Price, status and mandate type|价格、状态与委托类型",
      ["name:text:ทรัพย์|Property|房源", "price:money:ราคา|Price|价格", { key: "mandate", type: "select", label: t("สัญญานายหน้า|Mandate|委托方式"), options: [t("เปิด|Open|开放委托"), t("ปิด|Exclusive|独家委托")] }], [{ label: t("ว่าง|Available|在售"), tone: "good" }, { label: t("ติดจอง|Reserved|已订"), tone: "warn" }, { label: t("ขายแล้ว|Sold|已售"), tone: "plain" }],
      [[0, L1, "3900000", "ปิด|Exclusive|独家委托"], [1, L2, "2150000", "เปิด|Open|开放委托"]]),
    m("core", "deals|handshake", "ดีลและไปป์ไลน์|Deal pipeline|成交流程", "สอบถาม นัดชม จอง สัญญา โอน|Enquiry, viewing, booking, contract, transfer|咨询、看房、预订、签约、过户",
      [customerRef(), listing(), "value:money:มูลค่า|Value|金额"], [{ label: t("สอบถาม|Enquiry|咨询"), tone: "plain" }, { label: t("นัดชม|Viewing|看房"), tone: "info" }, { label: t("จอง|Booked|预订"), tone: "warn" }, { label: t("ทำสัญญา|Contract|签约"), tone: "warn" }, { label: t("โอนแล้ว|Transferred|已过户"), tone: "good" }],
      [[1, C1, L1, "3900000"], [2, C2, L2, "2100000"]]),
    m("core", "viewings|clock", "นัดชมทรัพย์|Viewings|看房预约", "คิวพาชมของเอเจนต์|Agent viewing schedule|经纪人带看安排",
      [customerRef(), listing(), "agent:text:เอเจนต์|Agent|经纪人", "date:date:วันนัด|Date|日期"], flow.appoint, [[0, C1, L1, agent, "@1"]]),
    m("core", "commission|percent", "ค่านายหน้าและส่วนแบ่ง|Commission split|佣金分成", "ยอดค่านายหน้าที่แบ่งต่อคน|Commission share per person|个人佣金分成",
      [listing(), "payee:text:ผู้รับ|Payee|收款人", "amount:money:ยอดเงิน|Amount|金额"], flow.pay, [[0, L2, agent, "31500"]]),
    m("core", "files|folder", "เอกสารประกอบดีล|Deal documents|成交文件", "เช็กเอกสารที่ได้รับแล้วต่อดีล|Checklist of documents received|成交资料收集清单",
      [customerRef(), "doc:text:เอกสาร|Document|文件"], flow.check, [[1, C2, "สัญญาจอง|Booking agreement|认购书"], [0, C2, "หนังสือมอบอำนาจ|Power of attorney|委托书"]]),
    documents([[1, "INV-P31", C2, "31500", "@8"]]),
    events([[0, "ประชุมทีมขาย|Sales team meeting|销售例会", "@0", "หัวหน้าทีม|Sales lead|销售主管"]]),
    m("addon", "syndicate|globe", "กระจายประกาศ|Listing syndication|房源发布", "คิวประกาศไปช่องทางภายนอก ตัวอย่างนี้ไม่ได้เชื่อมจริง|Publishing queue; no portal is connected|发布队列，演示未连接任何平台",
      [listing(), "channel:text:ช่องทาง|Channel|渠道"], flow.send, [[0, L1, "พอร์ทัลประกาศ A|Listing portal A|房源平台A"]]),
    m("addon", "matching|target", "จับคู่ลูกค้ากับทรัพย์|Buyer matching|智能匹配", "ทรัพย์ที่ตรงงบและทำเล|Properties matching budget and area|符合预算与区域的房源",
      [customerRef(), listing(), "budget:money:งบประมาณ|Budget|预算"], flow.check, [[0, C1, L1, "4000000"]]),
    m("addon", "website|image", "เว็บแสดงทรัพย์ของบริษัท|Company listing site|公司房源网站", "เลือกทรัพย์ที่จะแสดงบนเว็บ|Choose which listings appear on your site|选择上架到官网的房源",
      [listing(), "headline:text:พาดหัว|Headline|标题"], flow.on, [[1, L1, "บ้านพร้อมสวน ใกล้ตลาด|House with garden near the market|近市场带花园住宅"]]),
    m("addon", "referral|gift", "ผู้แนะนำ|Referrals|推荐人", "ติดตามค่าตอบแทนผู้แนะนำ|Track referral rewards|跟踪推荐奖励",
      ["name:text:ผู้แนะนำ|Referrer|推荐人", "amount:money:ค่าตอบแทน|Reward|奖励"], flow.pay, [[0, "คุณเอ (สมมติ)|A (fictional)|A（虚构）", "5000"]]),
    m("addon", "loans|calculator", "คำนวณค่างวดสินเชื่อ|Loan calculator|贷款计算", "กรอกดอกเบี้ยเอง ผลเป็นค่าประมาณ ไม่ใช่ข้อเสนอของธนาคาร|You enter the rate; an estimate, not a bank offer|利率自行填写，仅为估算，非银行报价",
      [customerRef(), "amount:money:ยอดกู้|Loan|贷款额", "rate:number:ดอกเบี้ยต่อปี %|Yearly rate %|年利率%", "years:number:จำนวนปี|Years|年限"], flow.check, [[0, C1, "3000000", "6", "30"]], { computed: [{ label: t("ค่างวดต่อเดือนโดยประมาณ|Monthly estimate|预计月供"), money: true, value: (r) => monthly(num(r.v.amount), num(r.v.rate), num(r.v.years)) }] }),
    m("addon", "esign|signature", "ส่งเอกสารให้เซ็น|E-signature|电子签署", "สถานะส่งเซ็น ตัวอย่างนี้ไม่มีผลเป็นลายเซ็นจริง|Signing status; this demo is not a real signature|签署状态，演示不构成真实签名",
      [customerRef(), "doc:text:เอกสาร|Document|文件", "date:date:ครบกำหนด|Due|截止日"], flow.check, [[0, C2, "สัญญาจอง|Booking agreement|认购书", "@4"]]),
  ],
};
