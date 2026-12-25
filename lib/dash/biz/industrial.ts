import { m, flow } from "./short";
import { addRow, f, mod, num, patchRow, same, statuses, t, type Business, type Module, type Row, type Rows } from "../types";
import { customerRef, customers, documents, events, ledger } from "../shared";

const C1 = "บจก.ไทยเจริญฟู้ด|Thai Charoen Foods|泰昌食品";
const C2 = "หจก.สยามแพ็ค|Siam Pack|暹罗包装";
const C3 = "บจก.บูรพาพลาสติก|Burapha Plastics|东方塑胶";

const moveStock = (rows: Rows, id: string, delta: number) =>
  patchRow(rows, "stock", id, (r) => {
    const qty = Math.max(0, num(r.v.qty) + delta);
    return { ...r, s: qty <= num(r.v.min) ? 1 : 0, v: { ...r.v, qty: String(qty) } };
  });

/** Cost booked against a work order. */
export const jobCost = (row: Row, rows: Rows) =>
  (rows.costs ?? []).filter((c) => same(c.v.job, row.v.no)).reduce((a, c) => a + num(c.v.amount), 0);

const workorders = mod({
  id: "workorders", group: "core", icon: "factory", title: t("ใบสั่งงาน|Work orders|工单"),
  desc: t("ติดตามงานผลิตและติดตั้ง พร้อมต้นทุนจริงและกำไรต่องาน|Production and installation jobs with actual cost and margin|生产安装工单，含实际成本与毛利"),
  fields: [f("no:text:เลขที่งาน|Job no.|工单号"), f("title:text:ชื่องาน|Job|项目"), customerRef(), f("price:money:ราคาขาย|Price|售价"), f("due:date:กำหนดส่ง|Due date|交期")],
  statuses: statuses(["รอวางแผน|Planning|待排产", "plain"], ["กำลังผลิต|In production|生产中", "info"], ["ติดตั้ง|Installing|安装中", "warn"], ["ส่งมอบแล้ว|Delivered|已交付", "good"]),
  computed: [
    { label: t("ต้นทุนจริง|Actual cost|实际成本"), money: true, value: jobCost },
    { label: t("กำไรขั้นต้น|Gross margin|毛利"), money: true, value: (r, rows) => num(r.v.price) - jobCost(r, rows) },
  ],
  calendar: true,
  seed: [
    [1, "WO-2601", "สายพานลำเลียง 12 ม.|12 m belt conveyor|12米皮带输送机", C1, "480000", "@9"],
    [2, "WO-2602", "โครงเหล็กชั้นลอย|Steel mezzanine|钢结构夹层", C2, "265000", "@3"],
    [0, "WO-2603", "ถังผสมสแตนเลส|Stainless mixing tank|不锈钢搅拌罐", C3, "190000", "@18"],
    [3, "WO-2598", "ท่อลมโรงงาน|Factory air ducting|车间风管", C1, "98000", "@-6"],
  ],
});

const quotes = mod({
  id: "quotes", group: "core", icon: "quote", title: t("ใบเสนอราคา|Quotations|报价单"),
  desc: t("เสนอราคา อนุมัติ แล้วเปิดใบสั่งงานต่อได้ทันที|Quote, approve, then open a work order from it|报价、确认后直接开工单"),
  fields: [f("no:text:เลขที่|No.|单号"), f("title:text:งานที่เสนอ|Scope|报价内容"), customerRef(), f("amount:money:มูลค่า|Value|金额"), f("follow:date:ติดตามครั้งถัดไป|Next follow-up|下次跟进")],
  statuses: statuses(["ร่าง|Draft|草稿", "plain"], ["ส่งลูกค้าแล้ว|Sent|已发送", "warn"], ["ลูกค้าอนุมัติ|Approved|已确认", "good"]),
  actions: [{
    id: "to-wo", label: t("เปิดใบสั่งงาน|Open work order|开工单"),
    when: (r) => r.s === 2,
    run: (rows, r) => {
      const no = String(r.v.no).replace("QT", "WO");
      if ((rows.workorders ?? []).some((w) => same(w.v.no, no))) return rows;
      return addRow(rows, "workorders", { no, title: r.v.title, customer: r.v.customer, price: r.v.amount, due: r.v.follow });
    },
  }],
  calendar: true,
  seed: [
    [1, "QT-2611", "ไลน์บรรจุกึ่งอัตโนมัติ|Semi-automatic packing line|半自动包装线", C2, "720000", "@1"],
    [2, "QT-2609", "แท่นยกไฮดรอลิก|Hydraulic lift table|液压升降台", C3, "145000", "@6"],
    [0, "QT-2614", "ตู้คอนโทรลเครื่องจักร|Machine control cabinet|设备控制柜", C1, "86000", "@4"],
  ],
});

const costs = mod({
  id: "costs", group: "core", icon: "calculator", title: t("ต้นทุนงาน|Job costing|项目成本"),
  desc: t("บันทึกวัตถุดิบ ค่าแรง และค่าใช้จ่ายเข้าแต่ละใบสั่งงาน|Book material, labour and expenses to each work order|按工单记录材料、人工与费用"),
  fields: [f("job:ref:ใบสั่งงาน|Work order|工单", { ref: "workorders" }), f("kind:select:ประเภท|Type|类型", { options: [t("วัตถุดิบ|Material|材料"), t("ค่าแรง|Labour|人工"), t("ค่าใช้จ่ายอื่น|Other|其他")] }), f("detail:text:รายละเอียด|Detail|明细"), f("amount:money:จำนวนเงิน|Amount|金额")],
  statuses: statuses(["รอตรวจ|To check|待核对", "warn"], ["ตรวจแล้ว|Checked|已核对", "good"]),
  seed: [
    [1, "WO-2601", "วัตถุดิบ|Material|材料", "เหล็กกล่องและมอเตอร์|Box steel and motor|方钢与电机", "186000"],
    [1, "WO-2601", "ค่าแรง|Labour|人工", "ช่างประกอบ 6 วัน|Assembly, 6 days|装配6天", "54000"],
    [0, "WO-2602", "วัตถุดิบ|Material|材料", "เหล็กเอชบีม|H-beams|H型钢", "121000"],
    [1, "WO-2598", "ค่าใช้จ่ายอื่น|Other|其他", "ขนส่งและเครน|Transport and crane|运输与吊车", "14500"],
  ],
});

const stock = mod({
  id: "stock", group: "core", auto: (v) => (num(v.qty) <= num(v.min) ? 1 : 0), icon: "boxes", title: t("คลังวัตถุดิบ|Inventory|库存"),
  desc: t("ยอดคงเหลือ จุดสั่งซื้อ รับเข้าและเบิกออก|On-hand quantity, reorder point, receive and issue|库存量、补货点、入库与领用"),
  fields: [f("name:text:รายการ|Item|物料"), f("lot:text:ล็อต|Lot|批次"), f("qty:number:คงเหลือ|On hand|现存"), f("min:number:จุดสั่งซื้อ|Reorder point|补货点")],
  statuses: statuses(["เพียงพอ|In stock|充足", "good"], ["ต้องสั่งเพิ่ม|Reorder|需补货", "bad"]),
  actions: [
    { id: "in", label: t("รับเข้า 10|Receive 10|入库10"), run: (rows, r) => moveStock(rows, r.id, 10) },
    { id: "out", label: t("เบิก 5|Issue 5|领用5"), when: (r) => num(r.v.qty) > 0, run: (rows, r) => moveStock(rows, r.id, -5) },
  ],
  seed: [
    [0, "เหล็กกล่อง 50x50|Box steel 50x50|方钢50x50", "LT-0412", "84", "30"],
    [1, "มอเตอร์เกียร์ 1.5 kW|1.5 kW gear motor|1.5kW减速电机", "LT-0398", "2", "4"],
    [1, "ลูกปืน 6205|Bearing 6205|轴承6205", "LT-0401", "12", "20"],
    [0, "แผ่นสแตนเลส 2 มม.|2 mm stainless sheet|2毫米不锈钢板", "LT-0420", "26", "10"],
  ],
});

const purchasing = mod({
  id: "purchasing", group: "core", icon: "cart", title: t("จัดซื้อ|Purchasing|采购"),
  desc: t("ขอซื้อ อนุมัติ สั่ง และรับของเข้าคลังอัตโนมัติ|Request, approve, order; receiving updates stock|请购、审批、下单，收货自动入库"),
  fields: [f("no:text:เลขที่|No.|单号"), f("item:ref:วัสดุ|Item|物料", { ref: "stock" }), f("qty:number:จำนวน|Quantity|数量"), f("amount:money:ยอดเงิน|Amount|金额"), f("eta:date:กำหนดรับ|Expected|预计到货")],
  statuses: statuses(["ขอซื้อ|Requested|请购", "plain"], ["อนุมัติแล้ว|Approved|已审批", "info"], ["สั่งซื้อแล้ว|Ordered|已下单", "warn"], ["รับของแล้ว|Received|已收货", "good"]),
  onStatus: (rows, r) => {
    if (r.s !== 3) return rows;
    const item = (rows.stock ?? []).find((x) => same(x.v.name, r.v.item));
    return item ? moveStock(rows, item.id, num(r.v.qty)) : rows;
  },
  calendar: true,
  seed: [
    [2, "PO-2607", "มอเตอร์เกียร์ 1.5 kW|1.5 kW gear motor|1.5kW减速电机", "4", "38000", "@2"],
    [0, "PR-2612", "ลูกปืน 6205|Bearing 6205|轴承6205", "40", "4800", "@7"],
  ],
});

const addon = (def: Omit<Parameters<typeof mod>[0], "group">): Module => mod({ ...def, group: "addon" });

export const industrial: Business = {
  footer: ["overview", "workorders", "stock", "calendar"],
  roles: [
    { id: "owner", label: t("ผู้จัดการ|Manager|经理"), modules: "*" },
    { id: "sales", label: t("ฝ่ายขาย|Sales|销售"), modules: ["overview", "customers", "quotes", "documents", "calendar", "warranty"] },
    { id: "tech", label: t("ช่าง|Technician|技师"), modules: ["overview", "workorders", "calendar", "maintenance", "field", "qc"] },
    { id: "store", label: t("คลังและจัดซื้อ|Store and purchasing|仓库采购"), modules: ["overview", "stock", "purchasing", "calendar"] },
  ],
  modules: [
    customers([[C1, "02-000-1101"], [C2, "02-000-1102"], [C3, "038-000-103"]]),
    quotes, workorders, costs, stock, purchasing,
    documents([[1, "INV-2605", C1, "240000", "@5"], [0, "QT-2614", C1, "86000", "@12"], [2, "RC-2588", C2, "132500", "@-8"]]),
    events([[0, "สำรวจหน้างานสายพาน|Conveyor site survey|输送线现场勘测", "@1", "ทีม A|Team A|A组"], [0, "ประชุมแผนผลิต|Production planning meeting|排产会议", "@0", "ผู้จัดการ|Manager|经理"]]),
    addon({
      id: "maintenance", icon: "wrench", title: t("ซ่อมบำรุง|Maintenance|设备维保"), desc: t("ทะเบียนเครื่องจักรและรอบบำรุงรักษา|Asset register and preventive maintenance rounds|设备台账与预防性保养"),
      fields: [f("asset:text:เครื่องจักร|Asset|设备"), f("task:text:งานบำรุงรักษา|Task|保养内容"), f("next:date:รอบถัดไป|Next round|下次日期")],
      statuses: statuses(["ถึงรอบ|Due|到期", "warn"], ["กำลังทำ|In progress|进行中", "info"], ["เสร็จแล้ว|Done|已完成", "good"]), calendar: true,
      seed: [[0, "ปั๊มลม AC-01|Air compressor AC-01|空压机AC-01", "เปลี่ยนไส้กรอง|Replace filters|更换滤芯", "@2"], [1, "เครื่องกลึง L-03|Lathe L-03|车床L-03", "หล่อลื่นและตั้งศูนย์|Lubricate and align|润滑与校准", "@0"]],
    }),
    addon({
      id: "field", icon: "phone", title: t("งานช่างหน้างาน|Field service|现场服务"), desc: t("จ่ายงานช่างและปิดงานจากมือถือ|Dispatch technicians and close jobs on a phone|派工并用手机结单"),
      fields: [f("job:text:งาน|Job|任务"), customerRef(), f("tech:text:ช่าง|Technician|技师"), f("date:date:วันเข้างาน|Visit date|上门日期")],
      statuses: statuses(["รอจ่ายงาน|Unassigned|待派工", "plain"], ["เดินทาง|On the way|途中", "info"], ["กำลังทำ|Working|作业中", "warn"], ["ปิดงาน|Closed|已结单", "good"]), calendar: true,
      seed: [[1, "ติดตั้งชั้นลอย|Install mezzanine|安装夹层", C2, "ช่างเอก|Ek|阿Ek", "@0"], [0, "แก้สายพานเพี้ยน|Fix belt tracking|皮带跑偏处理", C1, "ยังไม่ระบุ|Unassigned|未指定", "@3"]],
    }),
    addon({
      id: "qc", icon: "check", title: t("ตรวจคุณภาพ|Quality control|质量检验"), desc: t("จุดตรวจก่อนส่งมอบของแต่ละงาน|Inspection points before delivery|交付前检验项目"),
      fields: [f("job:ref:ใบสั่งงาน|Work order|工单", { ref: "workorders" }), f("point:text:จุดตรวจ|Checkpoint|检验项"), f("note:text:ผลที่วัดได้|Measurement|实测结果")],
      statuses: statuses(["รอตรวจ|Pending|待检", "warn"], ["ผ่าน|Passed|合格", "good"]),
      seed: [[0, "WO-2602", "แนวเชื่อมโครงสร้าง|Structural welds|结构焊缝", "-"], [1, "WO-2598", "รอยรั่วท่อลม|Duct leakage|风管漏风", "ไม่พบ|None found|未发现"]],
    }),
    addon({
      id: "warranty", icon: "shield", title: t("สัญญาบริการและประกัน|Service contracts and warranty|服务合同与质保"), desc: t("ติดตามวันหมดประกันและสัญญาดูแล|Track warranty and service contract end dates|跟踪质保与维护合同到期"),
      fields: [f("no:text:เลขที่|No.|编号"), customerRef(), f("scope:text:ขอบเขต|Coverage|范围"), f("end:date:สิ้นสุด|Ends|到期日")],
      statuses: statuses(["ใกล้หมดอายุ|Expiring|即将到期", "warn"], ["ต่ออายุแล้ว|Renewed|已续期", "good"]), calendar: true,
      seed: [[0, "SC-104", C1, "ดูแลสายพานรายไตรมาส|Quarterly conveyor care|输送线季度维护", "@20"], [1, "WR-221", C3, "ประกันงานเชื่อม|Weld warranty|焊接质保", "@210"]],
    }),
    m("addon", "salesorders|clipboard", "ใบสั่งขาย|Sales orders|销售订单", "คำสั่งซื้อที่ยืนยันแล้วและวันนัดส่ง|Confirmed orders and delivery dates|已确认订单与交货日期",
      ["no:text:เลขที่|No.|单号", customerRef(), "amount:money:ยอดเงิน|Amount|金额", "date:date:นัดส่ง|Delivery|交货日"], flow.todo, [[1, "SO-2601", C1, "240000", "@6"], [0, "SO-2602", C2, "86000", "@14"]]),
    m("addon", "planning|calendar", "วางแผนการผลิต|Production planning|生产排程", "จัดคิวงานตามเครื่องจักรและวันเริ่ม|Schedule jobs by machine and start date|按设备与开工日排程",
      ["job:text:งาน|Job|任务", "machine:text:เครื่องจักร|Machine|设备", "hours:number:ชั่วโมง|Hours|工时", "date:date:วันเริ่ม|Start|开工日"], flow.todo, [[0, "ตัดแผ่นโครงสายพาน|Cut conveyor frame plates|切割输送架板材", "เลเซอร์ 1|Laser 1|激光机1", "6", "@1"], [1, "กลึงเพลาขับ|Turn drive shaft|车削传动轴", "เครื่องกลึง L-03|Lathe L-03|车床L-03", "4", "@0"]]),
    m("addon", "hr|users", "บุคลากรและการเข้างาน|Staff and attendance|员工与考勤", "ลางาน ล่วงเวลา และผู้อนุมัติ|Leave, overtime and approval|请假、加班与审批",
      ["name:text:พนักงาน|Employee|员工", "request:text:คำขอ|Request|申请", "date:date:วันที่|Date|日期"], flow.check, [[0, "ช่างเอก (สมมติ)|Ek (fictional)|Ek（虚构）", "ล่วงเวลา 3 ชั่วโมง|3 hours overtime|加班3小时", "@0"]]),
    ledger([[1, "รับเงินมัดจำงานสายพาน|Deposit for conveyor job|输送线订金", "รายรับ|Income|收入", "24000", "@-1"], [0, "ซื้อเหล็กแผ่น|Steel plate purchase|钢板采购", "รายจ่าย|Expense|支出", "7800", "@0"]]),
  ],
};
