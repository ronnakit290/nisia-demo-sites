import { num, patchRow, t, type Business } from "../types";
import { customerRef, customers, documents, events } from "../shared";
import { flow, m } from "./short";

const P1 = "คุณเมย์ (สมมติ)|May (fictional)|May（虚构）";
const P2 = "คุณต้น (สมมติ)|Ton (fictional)|Ton（虚构）";
const P3 = "คุณฝน (สมมติ)|Fon (fictional)|Fon（虚构）";
const who = () => customerRef("คนไข้|Patient|顾客");

export const clinic: Business = {
  footer: ["overview", "appointments", "records", "calendar"],
  roles: [
    { id: "owner", label: t("ผู้จัดการคลินิก|Clinic manager|诊所经理"), modules: "*" },
    { id: "doctor", label: t("แพทย์|Doctor|医生"), modules: ["overview", "records", "appointments", "calendar", "photos"] },
    { id: "front", label: t("หน้าเคาน์เตอร์|Front desk|前台"), modules: ["overview", "customers", "appointments", "courses", "pos", "documents", "calendar", "line"] },
  ],
  modules: [
    customers([[P1, "08x-000-0001"], [P2, "08x-000-0002"], [P3, "08x-000-0003"]], "ทะเบียนคนไข้|Patients|顾客档案"),
    m("core", "records|clipboard", "เวชระเบียน|Medical records|病历", "บันทึกการตรวจและแผนการดูแลต่อครั้ง|Visit notes and care plan per visit|每次就诊记录与方案",
      [who(), "note:text:บันทึก|Note|记录", "date:date:วันที่ตรวจ|Visit date|就诊日期"], flow.check,
      [[0, P1, "ประเมินผิวก่อนทำทรีตเมนต์|Skin assessment before treatment|治疗前皮肤评估", "@0"], [1, P2, "ติดตามหลังทำเลเซอร์|Laser follow-up|激光术后复诊", "@-7"]]),
    m("core", "appointments|clock", "นัดหมาย|Appointments|预约", "คิวแพทย์และพนักงานรายวัน|Daily doctor and staff schedule|医生与员工排班预约",
      [who(), "service:text:บริการ|Service|项目", "staff:text:ผู้ดูแล|Staff|负责人", "date:date:วันนัด|Date|日期", "time:text:เวลา|Time|时间"], flow.appoint,
      [[1, P1, "ทรีตเมนต์หน้าใส|Brightening facial|亮肤护理", "พญ.ดาว (สมมติ)|Dr. Dao (fictional)|Dao医生（虚构）", "@0", "10:00"], [0, P2, "เลเซอร์ติดตามผล|Laser follow-up|激光复诊", "นพ.กร (สมมติ)|Dr. Korn (fictional)|Korn医生（虚构）", "@0", "11:00"], [0, P3, "เติมความชุ่มชื้น|Hydration care|补水护理", "พยาบาลแพรว (สมมติ)|Nurse Praew (fictional)|Praew护士（虚构）", "@0", "13:00"], [0, P1, "ปรึกษาผิวแพ้ง่าย|Sensitive skin consultation|敏感肌咨询", "นพ.กร (สมมติ)|Dr. Korn (fictional)|Korn医生（虚构）", "@0", "14:30"], [0, P3, "ปรึกษาเรื่องสิว|Acne consultation|祛痘咨询", "พญ.ดาว (สมมติ)|Dr. Dao (fictional)|Dao医生（虚构）", "@1", "10:30"]]),
    m("core", "courses|ticket", "คอร์สและแพ็กเกจ|Courses|疗程套餐", "นับครั้งคงเหลือและวันหมดอายุ|Sessions left and expiry date|剩余次数与有效期",
      [who(), "course:text:คอร์ส|Course|疗程", "left:number:ครั้งคงเหลือ|Sessions left|剩余次数", "expire:date:หมดอายุ|Expires|到期日"], flow.on,
      [[1, P1, "เลเซอร์ 6 ครั้ง|6-session laser|激光6次", "4", "@90"], [1, P2, "นวดหน้า 10 ครั้ง|10-session facial|面部护理10次", "1", "@15"]],
      { actions: [{ id: "use", label: t("ตัดคอร์ส 1 ครั้ง|Use 1 session|扣1次"), when: (r) => num(r.v.left) > 0, run: (rows, r) => patchRow(rows, "courses", r.id, (x) => ({ ...x, v: { ...x.v, left: String(num(x.v.left) - 1) } })) }] }),
    m("core", "pos|card", "ขายและรับชำระ|Point of sale|收银", "ปิดการขายหน้าเคาน์เตอร์|Close sales at the counter|前台结账",
      ["no:text:บิล|Bill|账单号", who(), "amount:money:ยอดเงิน|Amount|金额"], flow.pay,
      [[0, "B-1042", P1, "2400"], [1, "B-1041", P2, "5900"]]),
    m("core", "stock|boxes", "สต็อกยาและวัสดุ|Medical stock|药品耗材库存", "ล็อต วันหมดอายุ และจำนวนคงเหลือ|Lot, expiry and quantity|批号、有效期与数量",
      ["name:text:รายการ|Item|品名", "lot:text:ล็อต|Lot|批号", "qty:number:คงเหลือ|On hand|现存", "expire:date:หมดอายุ|Expires|有效期"], flow.check,
      [[0, "เซรั่มบำรุง|Care serum|护理精华", "A2291", "18", "@45"], [1, "แผ่นมาสก์|Mask sheets|面膜", "M1102", "120", "@300"]]),
    m("core", "df|percent", "ค่ามือแพทย์และคอมมิชชัน|Doctor fees and commission|医师费与提成", "สรุปยอดจ่ายต่อผู้ให้บริการ|Payout summary per provider|按服务人员汇总应付",
      ["staff:text:ผู้ให้บริการ|Provider|服务人员", "period:text:รอบ|Period|周期", "amount:money:ยอดจ่าย|Payout|应付金额"], flow.pay,
      [[0, "พญ.ดาว (สมมติ)|Dr. Dao (fictional)|Dao医生（虚构）", "ครึ่งเดือนแรก|First half|上半月", "18500"], [1, "พนักงานนุ่น (สมมติ)|Noon (fictional)|Noon（虚构）", "ครึ่งเดือนแรก|First half|上半月", "4200"]]),
    documents([[1, "INV-C118", P2, "5900", "@3"], [2, "RC-C117", P1, "2400", "@-2"]]),
    events([[0, "อบรมพนักงาน|Staff training|员工培训", "@2", "ผู้จัดการ|Manager|经理"]]),
    m("addon", "line|message", "แจ้งเตือนผ่าน LINE|LINE reminders|LINE提醒", "คิวข้อความเตือนนัด ตัวอย่างนี้ไม่ได้ส่งจริง|Appointment reminder queue; nothing is sent in this demo|预约提醒队列，演示不实际发送",
      [who(), "message:text:ข้อความ|Message|内容", "date:date:วันส่ง|Send date|发送日期"], flow.send,
      [[0, P3, "เตือนนัดพรุ่งนี้|Reminder for tomorrow|明日预约提醒", "@0"]]),
    m("addon", "photos|image", "ภาพก่อน-หลัง|Before and after|前后对比", "ติดตามผลด้วยรายการภาพตัวอย่าง|Track results with sample photo entries|用示例照片记录跟踪效果",
      [who(), "area:text:ตำแหน่ง|Area|部位", "date:date:วันที่ถ่าย|Taken|拍摄日期"], flow.check,
      [[0, P1, "แก้มซ้าย|Left cheek|左脸颊", "@-14"]]),
    m("addon", "crm|gift", "แต้มและโปรโมชัน|Loyalty and offers|积分与优惠", "สะสมแต้มและคูปองสำหรับลูกค้าเดิม|Points and vouchers for returning patients|老客积分与优惠券",
      [who(), "points:number:แต้ม|Points|积分", "voucher:text:คูปอง|Voucher|优惠券"], flow.on,
      [[1, P2, "320", "ส่วนลดวันเกิด|Birthday voucher|生日券"]]),
    m("addon", "consent|signature", "ใบยินยอมอิเล็กทรอนิกส์|E-consent|电子同意书", "ติดตามสถานะการลงนามใบยินยอม|Track consent form signing|跟踪同意书签署状态",
      [who(), "form:text:แบบฟอร์ม|Form|表单"], flow.check, [[0, P3, "ยินยอมถ่ายภาพ|Photo consent|拍照同意"]]),
    m("addon", "claims|shield", "เคลมประกัน|Insurance claims|保险理赔", "ติดตามเอกสารเคลมของคนไข้ ตัวอย่างนี้ไม่ได้เชื่อมบริษัทประกัน|Track claim paperwork; no insurer is connected|跟踪理赔资料，演示未连接保险公司",
      [who(), "insurer:text:บริษัทประกัน|Insurer|保险公司", "amount:money:ยอดเคลม|Claim|理赔金额", "date:date:วันยื่น|Filed|提交日"], flow.check, [[0, P1, "ประกันตัวอย่าง A|Sample insurer A|示例保险A", "3200", "@-2"]]),
    m("addon", "branches|building", "ค่าใช้จ่ายแยกสาขา|Branch expenses|分店支出", "บันทึกค่าใช้จ่ายของแต่ละสาขา|Expenses per branch|各分店费用记录",
      ["branch:text:สาขา|Branch|分店", "title:text:รายการ|Item|项目", "amount:money:ยอดเงิน|Amount|金额"], flow.pay, [[0, "สาขาตัวอย่าง 2|Sample branch 2|示例分店2", "ค่าเช่าพื้นที่|Rent|租金", "45000"]]),
  ],
};
