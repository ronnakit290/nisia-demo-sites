/** Utilities of each business: plain calculations, no network and no storage. */
import { addDays, daysBetween, parseISODate } from "../datetime";
import type { L } from "../i18n";
import type { SiteId } from "../sites";
import { t } from "./types";

export type ToolInput = { key: string; label: L; type: "number" | "text" | "textarea" | "date" | "select"; def: string; options?: { value: string; label: L }[] };
/** `value` is a number to format (money or plain) or a ready text. */
export type ToolLine = { label: L; value: number | string | L; money?: boolean; tone?: "good" | "warn" | "bad" };
export type Tool = { id: string; title: L; note?: L; inputs: ToolInput[]; run: (v: Record<string, string>, today: string) => ToolLine[] | null };

const n = (s: string | undefined) => (s?.trim() ? Number(s) : NaN);
const ok = (...x: number[]) => x.every((v) => Number.isFinite(v) && v >= 0);
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
const num = (key: string, label: string, def: string): ToolInput => ({ key, label: t(label), type: "number", def });
const date = (key: string, label: string): ToolInput => ({ key, label: t(label), type: "date", def: "" });
const area = (key: string, label: string, def: string): ToolInput => ({ key, label: t(label), type: "textarea", def });
const pick = (key: string, label: string, options: [string, string][]): ToolInput =>
  ({ key, label: t(label), type: "select", def: options[0][0], options: options.map(([value, l]) => ({ value, label: t(l) })) });
const out = (label: string, value: ToolLine["value"], extra: Partial<ToolLine> = {}): ToolLine => ({ label: t(label), value, ...extra });
const money = (label: string, value: number) => out(label, round(value), { money: true });
/** "name, a, b" per line. */
const lines = (s: string) => s.split("\n").map((x) => x.split(",").map((y) => y.trim())).filter((x) => x.length > 1 && x[0]);

export const TAX: Tool = {
  id: "tax", title: t("ภาษีมูลค่าเพิ่มและหัก ณ ที่จ่าย|VAT and withholding tax|增值税与预扣税"),
  note: t("อัตราตั้งต้นสำหรับเดโม โปรดตรวจสอบกับผู้ทำบัญชีก่อนใช้จริง|Demo default rates; confirm with your accountant before real use|演示默认税率，实际使用前请向会计确认"),
  inputs: [num("amount", "ยอดก่อนภาษี (บาท)|Amount before VAT (THB)|税前金额（泰铢）", "10000"),
    pick("wht", "หัก ณ ที่จ่าย|Withholding|预扣税", [["3", "ค่าบริการ 3%|Service 3%|服务费 3%"], ["1", "ค่าขนส่ง 1%|Transport 1%|运输费 1%"], ["5", "ค่าเช่า 5%|Rent 5%|租金 5%"], ["0", "ไม่หัก|None|不预扣"]])],
  run: (v) => {
    const a = n(v.amount);
    if (!ok(a)) return null;
    const vat = a * 0.07, wht = (a * n(v.wht)) / 100;
    return [money("VAT 7%|VAT 7%|增值税 7%", vat), money("ยอดรวม|Total|价税合计", a + vat), money("หัก ณ ที่จ่าย|Withholding|预扣税", wht), money("ยอดรับสุทธิ|Net to receive|实收净额", a + vat - wht)];
  },
};

export const BIZ_TOOLS: Record<SiteId, Tool[]> = {
  industrial: [
    { id: "convert", title: t("แปลงหน่วย|Unit converter|单位换算"), inputs: [num("inch", "นิ้ว|Inches|英寸", "4"), num("lb", "ปอนด์|Pounds|磅", "25")],
      run: (v) => (ok(n(v.inch), n(v.lb)) ? [out("มิลลิเมตร|Millimetres|毫米", round(n(v.inch) * 25.4)), out("กิโลกรัม|Kilograms|公斤", round(n(v.lb) * 0.4536, 3))] : null) },
    { id: "weight", title: t("น้ำหนักวัสดุ|Material weight|材料重量"), inputs: [num("l", "ยาว (ซม.)|Length (cm)|长（厘米）", "100"), num("w", "กว้าง (ซม.)|Width (cm)|宽（厘米）", "50"), num("h", "หนา (ซม.)|Thickness (cm)|厚（厘米）", "1"),
      pick("d", "วัสดุ|Material|材料", [["7.85", "เหล็ก 7.85|Steel 7.85|钢 7.85"], ["7.93", "สแตนเลส 7.93|Stainless 7.93|不锈钢 7.93"], ["2.70", "อะลูมิเนียม 2.70|Aluminium 2.70|铝 2.70"], ["8.50", "ทองเหลือง 8.50|Brass 8.50|黄铜 8.50"]])],
      run: (v) => { const x = [n(v.l), n(v.w), n(v.h), n(v.d)]; return ok(...x) ? [out("น้ำหนัก (กก.)|Weight (kg)|重量（公斤）", round((x[0] * x[1] * x[2] * x[3]) / 1000, 3))] : null; } },
    { id: "piece", title: t("ต้นทุนต่อชิ้น|Cost per piece|单件成本"), inputs: [num("m", "วัตถุดิบ|Material|材料费", "8000"), num("l", "ค่าแรง|Labour|人工费", "3000"), num("k", "ค่าเครื่อง|Machine|机时费", "1500"), num("q", "จำนวนชิ้น|Pieces|件数", "100")],
      run: (v) => { const q = n(v.q); return ok(n(v.m), n(v.l), n(v.k), q) && q > 0 ? [money("ต้นทุนต่อชิ้น|Cost per piece|单件成本", (n(v.m) + n(v.l) + n(v.k)) / q)] : null; } },
    { id: "hours", title: t("ชั่วโมงเครื่อง|Machine hours|机时"), inputs: [num("c", "เวลาต่อชิ้น (วินาที)|Cycle time (s)|节拍（秒）", "90"), num("q", "จำนวนชิ้น|Pieces|件数", "500"), num("o", "OEE (%)|OEE (%)|OEE（%）", "75")],
      run: (v) => { const o = n(v.o); return ok(n(v.c), n(v.q), o) && o > 0 ? [out("ชั่วโมงเครื่องที่ต้องใช้|Machine hours needed|所需机时", round((n(v.c) * n(v.q)) / (o / 100) / 3600))] : null; } },
  ],
  clinic: [
    { id: "bmi", title: t("ดัชนีมวลกาย (BMI)|Body mass index|身体质量指数"), note: t("เกณฑ์ปกติ 18.5–22.9 (เอเชีย)|Normal range 18.5–22.9 (Asian)|正常范围 18.5–22.9（亚洲）"),
      inputs: [num("kg", "น้ำหนัก (กก.)|Weight (kg)|体重（公斤）", "60"), num("cm", "ส่วนสูง (ซม.)|Height (cm)|身高（厘米）", "165")],
      run: (v) => {
        const kg = n(v.kg), m = n(v.cm) / 100;
        if (!ok(kg, m) || m <= 0) return null;
        const b = kg / m ** 2;
        return [out("BMI|BMI|BMI", round(b, 1), { tone: b >= 18.5 && b < 23 ? "good" : "warn" }), out("น้ำหนักเป้าหมาย (กก.)|Target weight (kg)|目标体重（公斤）", `${round(18.5 * m * m, 1)} – ${round(22.9 * m * m, 1)}`)];
      } },
    { id: "visit", title: t("วันนัดครั้งถัดไป|Next visit date|下次复诊日"), note: t("ถ้าตรงวันอาทิตย์จะเลื่อนเป็นวันจันทร์|A Sunday moves to Monday|如遇周日顺延至周一"),
      inputs: [date("last", "มาครั้งล่าสุด|Last visit|上次就诊"), num("gap", "เว้นระยะ (วัน)|Interval (days)|间隔（天）", "28")],
      run: (v, today) => { const gap = n(v.gap); if (!ok(gap)) return null; let d = addDays(v.last || today, gap); if (parseISODate(d)?.getDay() === 0) d = addDays(d, 1); return [out("นัดครั้งถัดไป|Next visit|下次复诊", d)]; } },
    { id: "dose", title: t("ขนาดยาตามน้ำหนัก|Dose by body weight|按体重计算剂量"), note: t("ตัวอย่างการคูณเท่านั้น ต้องให้แพทย์ยืนยันทุกครั้ง|Arithmetic only; a doctor must confirm every dose|仅作乘法演示，每次剂量须经医生确认"),
      inputs: [num("mg", "ขนาด (มก./กก.)|Dose (mg/kg)|剂量（毫克/公斤）", "10"), num("kg", "น้ำหนัก (กก.)|Weight (kg)|体重（公斤）", "60")],
      run: (v) => (ok(n(v.mg), n(v.kg)) ? [out("ขนาดต่อครั้ง (มก.)|Per dose (mg)|单次剂量（毫克）", round(n(v.mg) * n(v.kg)), { tone: "warn" })] : null) },
    { id: "share", title: t("ส่วนแบ่งแพทย์|Doctor share|医师分成"), inputs: [num("a", "ยอดหัตถการ|Treatment total|项目金额", "5900"), num("r", "อัตราแบ่ง (%)|Share rate (%)|分成比例（%）", "30"), num("c", "ต้นทุนหัก|Cost deducted|扣除成本", "200")],
      run: (v) => (ok(n(v.a), n(v.r), n(v.c)) ? [money("ส่วนแบ่งแพทย์|Doctor share|医师应得", Math.max(0, (n(v.a) * n(v.r)) / 100 - n(v.c)))] : null) },
  ],
  hotel: [
    { id: "price", title: t("คิดราคาห้อง|Room price|房费计算"), inputs: [num("r", "ราคาต่อคืน|Nightly rate|每晚房价", "1600"), num("d", "จำนวนคืน|Nights|晚数", "2"), num("x", "ค่าคนเสริมต่อคืน|Extra person per night|加人费/晚", "0")],
      note: t("เดโมคิดค่าบริการ 10% และ VAT 7%|Demo adds 10% service and 7% VAT|演示加收 10% 服务费与 7% 增值税"),
      run: (v) => { if (!ok(n(v.r), n(v.d), n(v.x))) return null; const a = (n(v.r) + n(v.x)) * n(v.d), s = a * 0.1, vat = (a + s) * 0.07; return [money("ค่าห้อง|Room|房费", a), money("ค่าบริการ 10%|Service 10%|服务费", s), money("VAT 7%|VAT 7%|增值税", vat), money("รวมสุทธิ|Grand total|合计", a + s + vat)]; } },
    { id: "adr", title: t("ADR และ RevPAR|ADR and RevPAR|ADR 与 RevPAR"), inputs: [num("rev", "รายได้ห้องพัก|Room revenue|客房收入", "120000"), num("sold", "ห้องที่ขายได้|Rooms sold|已售房晚", "35"), num("all", "ห้องทั้งหมด|Rooms available|可售房晚", "40")],
      run: (v) => (ok(n(v.rev), n(v.sold), n(v.all)) && n(v.sold) > 0 && n(v.all) > 0 ? [money("ADR|ADR|平均房价", n(v.rev) / n(v.sold)), money("RevPAR|RevPAR|每房收益", n(v.rev) / n(v.all))] : null) },
    { id: "net", title: t("รายรับสุทธิหลังค่าคอมช่องทาง|Channel net revenue|渠道净收入"), inputs: [num("p", "ราคาขายบนช่องทาง|Channel price|渠道售价", "1600"), num("c", "ค่าคอมมิชชัน (%)|Commission (%)|佣金（%）", "15")],
      run: (v) => (ok(n(v.p), n(v.c)) ? [money("รับสุทธิ|Net received|实收", n(v.p) * (1 - n(v.c) / 100)), money("ค่าคอม|Commission|佣金", (n(v.p) * n(v.c)) / 100)] : null) },
    { id: "tm6", title: t("ตัวช่วยเตรียมข้อมูลแจ้งที่พักชาวต่างชาติ|Foreign guest notice helper|外籍住客申报助手"), note: t("เตรียมไฟล์ตัวอย่าง ไม่ได้ส่งหน่วยงานใด|Prepares a sample file; nothing is submitted|仅生成示例文件，不会提交"),
      inputs: [{ key: "pass", label: t("เลขพาสปอร์ต (สมมติ)|Passport no. (fictional)|护照号（虚构）"), type: "text", def: "XX0000000" }, { key: "nat", label: t("สัญชาติ|Nationality|国籍"), type: "text", def: "CHN" }, date("in", "วันเข้าพัก|Arrival|入住日")],
      run: (v, today) => (v.pass.trim() && v.nat.trim() ? [out("แถวข้อมูล|Data row|数据行", `${v.pass.trim()},${v.nat.trim()},${v.in || today}`)] : null) },
  ],
  services: [
    { id: "count", title: t("นับคำจากข้อความ|Word count|字数统计"), note: t("คิด 250 คำต่อหน้า|250 words per page|每页按 250 词"),
      inputs: [area("text", "วางข้อความ|Paste text|粘贴文本", "")],
      run: (v) => { const words = (v.text.match(/[\u4e00-\u9fff]|[^\s\u4e00-\u9fff]+/g) ?? []).length; return [out("จำนวนคำ|Words|字数", words), out("จำนวนหน้า|Pages|页数", Math.ceil(words / 250))]; } },
    { id: "quote", title: t("ประเมินราคาแปล|Translation estimate|翻译报价"), inputs: [num("w", "จำนวนคำ|Words|字数", "2500"),
      pick("rate", "คู่ภาษา (อัตราสมมติ)|Language pair (sample rate)|语言对（示例费率）", [["2", "ไทย ↔ อังกฤษ|Thai ↔ English|泰 ↔ 英"], ["3", "ไทย ↔ จีน|Thai ↔ Chinese|泰 ↔ 中"], ["3.5", "ไทย ↔ ญี่ปุ่น|Thai ↔ Japanese|泰 ↔ 日"]]),
      pick("rush", "ความเร่งด่วน|Turnaround|交期", [["0", "ปกติ|Standard|普通"], ["30", "เร่งด่วน +30%|Rush +30%|加急 +30%"]])],
      run: (v) => (ok(n(v.w)) ? [money("ราคาประเมิน|Estimate|报价", n(v.w) * n(v.rate) * (1 + n(v.rush) / 100))] : null) },
    { id: "eta", title: t("ประเมินเวลาส่งงาน|Delivery estimate|交稿时间估算"), inputs: [num("w", "จำนวนคำ|Words|字数", "7000"), num("p", "กำลังแปลต่อวัน|Words per day|日产量", "2000")],
      run: (v, today) => { const p = n(v.p); if (!ok(n(v.w), p) || p <= 0) return null; const days = Math.ceil(n(v.w) / p); return [out("จำนวนวัน|Days|天数", days), out("ส่งได้ประมาณ|Ready around|预计交付", addDays(today, days))]; } },
    { id: "fee", title: t("ค่าตอบแทนผู้แปล|Translator fee|译员报酬"), note: t("หัก ณ ที่จ่าย 3% เป็นค่าตั้งต้นของเดโม|3% withholding is a demo default|3% 预扣税为演示默认值"),
      inputs: [num("w", "จำนวนคำ|Words|字数", "2500"), num("r", "อัตราต่อคำ|Rate per word|每字费率", "1.2")],
      run: (v) => { if (!ok(n(v.w), n(v.r))) return null; const a = n(v.w) * n(v.r); return [money("ค่าแปล|Fee|稿费", a), money("หัก 3%|Withholding 3%|预扣 3%", a * 0.03), money("จ่ายสุทธิ|Net pay|实付", a * 0.97)]; } },
  ],
  property: [
    { id: "pmt", title: t("ค่าผ่อนต่อเดือน|Monthly instalment|月供"), note: t("ประมาณการ ไม่ใช่ข้อเสนอสินเชื่อ|An estimate, not a loan offer|仅为估算，非贷款要约"),
      inputs: [num("p", "ราคาทรัพย์|Price|房价", "3500000"), num("d", "เงินดาวน์|Down payment|首付", "350000"), num("r", "ดอกเบี้ยต่อปี (%)|Yearly rate (%)|年利率（%）", "6"), num("y", "จำนวนปี|Years|年限", "30")],
      run: (v) => { const [p, d, r, y] = [n(v.p), n(v.d), n(v.r) / 1200, Math.round(n(v.y) * 12)]; if (!ok(p, d, r, y) || y <= 0 || d > p) return null; const loan = p - d; return [money("ยอดกู้|Loan|贷款额", loan), money("ผ่อนต่อเดือน|Per month|月供", r ? (loan * r) / (1 - (1 + r) ** -y) : loan / y)]; } },
    { id: "transfer", title: t("ประเมินค่าโอน|Transfer cost estimate|过户费用估算"), note: t("อัตราตั้งต้นของเดโม ต้องยืนยันกับสำนักงานที่ดินก่อนใช้|Demo default rates; confirm with the land office|演示默认税率，请向土地局确认"),
      inputs: [num("a", "ราคาประเมิน|Appraised value|评估价", "3000000"), pick("y", "ถือครอง|Held for|持有年限", [["short", "ไม่ถึง 5 ปี|Under 5 years|不足5年"], ["long", "5 ปีขึ้นไป|5 years or more|5年及以上"]])],
      run: (v) => { const a = n(v.a); if (!ok(a)) return null; const fee = a * 0.02, tax = a * (v.y === "short" ? 0.033 : 0.005); return [money("ค่าธรรมเนียมโอน 2%|Transfer fee 2%|过户费 2%", fee), money(v.y === "short" ? "ภาษีธุรกิจเฉพาะ 3.3%|Specific business tax 3.3%|特别营业税 3.3%" : "อากรแสตมป์ 0.5%|Stamp duty 0.5%|印花税 0.5%", tax), money("รวมโดยประมาณ|Estimated total|预估合计", fee + tax)]; } },
    { id: "split", title: t("แบ่งค่านายหน้า|Commission split|佣金分配"), inputs: [num("p", "ราคาขาย|Sale price|成交价", "3500000"), num("c", "ค่านายหน้า (%)|Commission (%)|佣金（%）", "3"), num("s", "ส่วนของเอเจนต์ (%)|Agent share (%)|经纪人分成（%）", "50")],
      run: (v) => { if (!ok(n(v.p), n(v.c), n(v.s))) return null; const all = (n(v.p) * n(v.c)) / 100, mine = (all * n(v.s)) / 100; return [money("ค่านายหน้ารวม|Total commission|佣金总额", all), money("ของเอเจนต์|Agent|经纪人", mine), money("ของบริษัท|Company|公司", all - mine)]; } },
    { id: "yield", title: t("ผลตอบแทนค่าเช่า|Rental yield|租金回报率"), inputs: [num("r", "ค่าเช่าต่อเดือน|Monthly rent|月租", "14000"), num("p", "ราคาซื้อ|Purchase price|购入价", "2400000")],
      run: (v) => (ok(n(v.r), n(v.p)) && n(v.p) > 0 ? [out("ผลตอบแทนต่อปี (%)|Gross yield (%)|年毛回报（%）", round((n(v.r) * 12 * 100) / n(v.p)))] : null) },
  ],
  florist: [
    { id: "cost", title: t("ต้นทุนช่อดอกไม้|Bouquet cost|花束成本"), inputs: [num("s", "จำนวนก้าน|Stems|枝数", "20"), num("p", "ราคาต่อก้าน|Price per stem|单枝价格", "18"), num("w", "กระดาษห่อ|Wrapping|包装", "45"), num("r", "ริบบิ้น|Ribbon|丝带", "20"), num("l", "ค่าแรง|Labour|人工", "120")],
      run: (v) => { const x = [n(v.s), n(v.p), n(v.w), n(v.r), n(v.l)]; if (!ok(...x)) return null; const c = x[0] * x[1] + x[2] + x[3] + x[4]; return [money("ต้นทุนรวม|Total cost|总成本", c), money("ราคาแนะนำ (กำไร 40%)|Suggested price (40% margin)|建议售价（毛利40%）", c / 0.6)]; } },
    { id: "margin", title: t("ตั้งราคาตามกำไร|Price by margin|按毛利定价"), inputs: [num("c", "ต้นทุน|Cost|成本", "545"), num("m", "กำไรที่ต้องการ (%)|Target margin (%)|目标毛利（%）", "45")],
      run: (v) => (ok(n(v.c), n(v.m)) && n(v.m) < 100 ? [money("ราคาขาย|Sale price|售价", n(v.c) / (1 - n(v.m) / 100))] : null) },
    { id: "ship", title: t("ค่าส่งตามระยะทาง|Delivery fee by distance|按距离计运费"), inputs: [num("k", "ระยะทาง (กม.)|Distance (km)|距离（公里）", "8"), num("r", "อัตราต่อ กม.|Rate per km|每公里费率", "12"), num("m", "ขั้นต่ำ|Minimum|起步价", "60")],
      run: (v) => (ok(n(v.k), n(v.r), n(v.m)) ? [money("ค่าส่ง|Delivery fee|运费", Math.max(n(v.m), n(v.k) * n(v.r)))] : null) },
    { id: "fresh", title: t("อายุความสดคงเหลือ|Days of freshness left|剩余保鲜天数"), inputs: [date("cut", "วันที่ตัด|Cut date|采切日"), num("life", "อายุใช้งาน (วัน)|Vase life (days)|瓶插期（天）", "7")],
      run: (v, today) => { if (!ok(n(v.life))) return null; const left = daysBetween(today, addDays(v.cut || today, n(v.life))); return [out("เหลือ (วัน)|Days left|剩余天数", left, { tone: left > 2 ? "good" : left > 0 ? "warn" : "bad" })]; } },
  ],
  restaurant: [
    { id: "bill", title: t("หารบิล|Split the bill|分账"), inputs: [num("t", "ยอดอาหาร|Food total|餐费", "1240"), num("p", "จำนวนคน|People|人数", "4"), num("s", "ค่าบริการ (%)|Service (%)|服务费（%）", "10"),
      area("items", "หารตามรายการ (ชื่อ, ราคา)|By item (name, price)|按菜品（姓名, 价格）", "")],
      run: (v) => {
        const [total, people, s] = [n(v.t), n(v.p), n(v.s)];
        if (!ok(total, people, s) || people < 1) return null;
        const by = new Map<string, number>();
        for (const [name, price] of lines(v.items)) if (ok(n(price))) by.set(name, (by.get(name) ?? 0) + n(price));
        return by.size ? [...by].map(([name, a]) => ({ label: { th: name, en: name, zh: name }, value: round(a * (1 + s / 100)), money: true })) : [money("คนละ|Each pays|每人", (total * (1 + s / 100)) / people)];
      } },
    { id: "cost", title: t("ต้นทุนเมนู|Menu cost percentage|菜品成本率"), inputs: [area("items", "วัตถุดิบ (ชื่อ, ปริมาณ, ราคาต่อหน่วย)|Ingredients (name, qty, unit price)|食材（名称, 用量, 单价）", "กุ้ง, 0.15, 320\nเส้น, 0.1, 40\nเครื่องปรุง, 1, 12"), num("p", "ราคาขาย|Sale price|售价", "220")],
      run: (v) => { const cost = lines(v.items).reduce((a, x) => a + (Number(x[1]) || 0) * (Number(x[2]) || 0), 0), p = n(v.p); return ok(p) && p > 0 ? [money("ต้นทุนวัตถุดิบ|Ingredient cost|食材成本", cost), out("ต้นทุน (%)|Cost (%)|成本率（%）", round((cost * 100) / p, 1), { tone: cost / p <= 0.35 ? "good" : "warn" })] : null; } },
    { id: "reorder", title: t("จุดสั่งซื้อ|Reorder quantity|补货量"), inputs: [num("t", "สต็อกเป้าหมาย|Target stock|目标库存", "20"), num("h", "คงเหลือ|On hand|现存", "6")],
      run: (v) => (ok(n(v.t), n(v.h)) ? [out("ต้องสั่งเพิ่ม|Order|应订购", Math.max(0, n(v.t) - n(v.h)))] : null) },
    { id: "wait", title: t("ประมาณเวลารอคิว|Queue waiting time|排队等候估算"), inputs: [num("g", "กลุ่มที่รอก่อนหน้า|Groups ahead|前面组数", "4"), num("m", "เวลานั่งเฉลี่ย (นาที)|Average table time (min)|平均用餐（分钟）", "45"), num("k", "โต๊ะที่ใช้ได้|Usable tables|可用桌数", "6")],
      run: (v) => (ok(n(v.g), n(v.m), n(v.k)) && n(v.k) > 0 ? [out("รอประมาณ (นาที)|About (minutes)|约需（分钟）", Math.ceil((n(v.g) * n(v.m)) / n(v.k)))] : null) },
  ],
};
