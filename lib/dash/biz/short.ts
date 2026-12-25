/** Compact module builder for the lighter business configs. */
import { f, mod, statuses, t, type Field, type Module, type Status } from "../types";

export const flow = {
  todo: statuses(["รอดำเนินการ|To do|待处理", "warn"], ["กำลังทำ|In progress|进行中", "info"], ["เสร็จแล้ว|Done|已完成", "good"]),
  appoint: statuses(["จองแล้ว|Booked|已预约", "info"], ["มาถึงแล้ว|Arrived|已到店", "warn"], ["เสร็จสิ้น|Completed|已完成", "good"]),
  send: statuses(["รอส่ง|Queued|待发送", "warn"], ["ส่งแล้ว (ตัวอย่าง)|Sent (demo)|已发送（示例）", "good"]),
  pay: statuses(["รอจ่าย|Unpaid|待支付", "warn"], ["จ่ายแล้ว|Paid|已支付", "good"]),
  on: statuses(["ร่าง|Draft|草稿", "plain"], ["เปิดใช้|Active|启用", "good"]),
  check: statuses(["รอตรวจ|Pending|待确认", "warn"], ["เรียบร้อย|Confirmed|已确认", "good"]),
};

/** `head` is "id|icon", `title` and `desc` are trilingual. */
export function m(group: "core" | "addon", head: string, title: string, desc: string, fields: (string | Field)[], flowOf: Status[], seed: [number, ...string[]][], extra: Partial<Module> = {}): Module {
  const [id, icon] = head.split("|");
  const list = fields.map((x) => (typeof x === "string" ? f(x) : x));
  return mod({ ...extra, id, icon, group, title: t(title), desc: t(desc), fields: list, statuses: flowOf, seed, calendar: list.some((x) => x.type === "date") });
}
