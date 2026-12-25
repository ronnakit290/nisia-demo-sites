import { l, type Lang } from "@/lib/i18n";
import type { ArtVariant } from "./content";

const HERO_ALT = l(
  "ภาพสถาปัตยกรรมโครงร่างอาคารสมัยใหม่และแผนผังที่ดิน",
  "Architectural blueprint illustration of modern residences and skyline",
  "现代住宅与城市天际线建筑蓝图插画",
);

const EMPTY_ALT = l(
  "ไอคอนแว่นขยายและอาคารสำหรับสถานะไม่พบรายการ",
  "Magnifying glass over blueprint icon for empty search results",
  "未找到房源的放大镜示意图标",
);

export function EmptySearchIcon({ lang }: { lang: Lang }) {
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" role="img" aria-label={EMPTY_ALT[lang]} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <title>{EMPTY_ALT[lang]}</title>
      <circle cx="34" cy="34" r="20" stroke="#1d4ed8" />
      <line x1="49" y1="49" x2="68" y2="68" stroke="#1d4ed8" />
      <line x1="27" y1="34" x2="41" y2="34" stroke="#94a3b8" />
    </svg>
  );
}
