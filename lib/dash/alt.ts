/** Alternative text of the scene pictures; item pictures use the item's own name. */
import { t } from "./types";
import type { L } from "../i18n";
import type { SiteId } from "../sites";

export const SCENE_ALT: Record<SiteId, { hero: L; banner: L; space: L }> = {
  industrial: { hero: t("ไลน์ผลิตสแตนเลสในโรงงาน|Stainless production line in a factory|工厂里的不锈钢生产线"), banner: t("แผนกประกอบเฟืองและไฮดรอลิก|Gear and hydraulic assembly bay|齿轮与液压装配区"), space: t("พื้นที่โรงงาน|Factory floor|工厂车间") },
  clinic: { hero: t("ล็อบบี้คลินิกโทนครีมและโรส|Clinic lobby in cream and rose|米色与玫瑰色的诊所大厅"), banner: t("ห้องทรีตเมนต์ดูแลผิว|Skin treatment room|皮肤护理室"), space: t("มุมพักรับรองและชาสมุนไพร|Waiting lounge with herbal tea|配有草本茶的休息区") },
  services: { hero: t("โต๊ะทำงานของผู้เชี่ยวชาญ ไม้สักและทองเหลือง|Specialist's desk in teak and brass|柚木与黄铜的专家书桌"), banner: t("ห้องประชุมที่ปรึกษา|Consultation meeting room|咨询会议室"), space: t("ห้องรับรองลูกค้าในสำนักงาน|Client lounge in the office|办公室客户接待区") },
  hotel: { hero: t("ศาลาไม้ของรีสอร์ตกลางหมอกเช้า|Timber resort pavilion in morning mist|晨雾中的木质度假亭"), banner: t("อ่างแช่น้ำร้อนหินกลางแจ้งวิวหุบเขา|Outdoor stone hot tub over the valley|俯瞰山谷的户外石质温泉池"), space: t("พื้นที่รีสอร์ต|Resort grounds|度假村园区") },
  property: { hero: t("วิลล่าโมเดิร์นทรอปิคอลกลางสวน|Modern tropical villa in a garden|花园中的现代热带别墅"), banner: t("โครงการบ้านริมทะเลสาบจากมุมสูง|Lakeside homes seen from above|俯瞰湖畔住宅区"), space: t("คลับเฮาส์ริมสระและสวนส่วนกลาง|Poolside clubhouse and shared garden|泳池会所与公共花园") },
  florist: { hero: t("เคาน์เตอร์หินอ่อนของร้านดอกไม้|Marble counter of a flower shop|花店的大理石柜台"), banner: t("โต๊ะจัดดอกไม้และริบบิ้นจากมุมบน|Flower arranging table with ribbons|摆放丝带的插花台"), space: t("ชั้นวางแจกันเซรามิกและลาเวนเดอร์|Shelf of ceramic vases and lavender|陶瓷花瓶与薰衣草置物架") },
  restaurant: { hero: t("ห้องอาหารไทยไม้สักกับโคมทองเหลือง|Teak Thai dining room with brass lanterns|黄铜灯笼的柚木泰式餐厅"), banner: t("สำรับอาหารไทยบนโต๊ะใบตอง|Thai dishes laid out on banana leaf|蕉叶上的泰式菜肴"), space: t("ระเบียงสวนของร้าน|Garden terrace of the restaurant|餐厅花园露台") },
};
