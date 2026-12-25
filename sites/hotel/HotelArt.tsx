import { l, type Lang } from "@/lib/i18n";
import type { AmenityKey, RoomId } from "./content";

const HERO_ALT = l(
  "ภาพวาดภูเขาหมอกยามเช้าและเรือนไม้ริมลำธาร",
  "Illustration of misty morning mountain ridges and a lakeside timber pavilion",
  "晨雾山峦与溪畔木亭插画",
);

const MAP_ALT = l(
  "แผนที่จำลองเส้นทางขึ้นเรือนริมหมอก",
  "Stylized contour map leading to Mistside House",
  "通往雾畔小筑的等高线示意地图",
);

const ROOM_ART_TITLES: Record<RoomId, { th: string; en: string; zh: string }> = {
  "mist-canopy": l("ภาพห้องหมอกยอดไม้และวิวป่าสน", "Mist Canopy room view illustration", "云雾林冠房松林景插画"),
  "river-veranda": l("ภาพห้องระเบียงริมธารและสะพานไม้", "River Veranda suite over a stream", "溪畔露台套房插画"),
  "cedar-pavilion": l("ภาพเรือนไม้ซีดาร์และอ่างน้ำแร่กลางสวน", "Cedar Pavilion garden mineral bath", "雪松庭院别墅泡池插画"),
  "ridge-loft": l("ภาพห้องใต้หลังคาสันเขาชมดาว", "Ridge Starlight Loft skylight view", "山脊星空阁楼天窗插画"),
};

export function AmenityIcon({ type }: { type: AmenityKey }) {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === "onsen" && (
        <>
          <path d="M5 20c0 4 5 7 11 7s11-3 11-7-5-5-11-5-11 1-11 5z" />
          <path d="M11 11c-1-2 1-4 0-6M16 10c-1-2 1-4 0-6M21 11c-1-2 1-4 0-6" />
        </>
      )}
      {type === "breakfast" && (
        <>
          <path d="M5 17h22a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" />
          <path d="M10 13c0-2 2-3 2-5M16 13c0-2 2-3 2-5M22 13c0-2 2-3 2-5" />
        </>
      )}
      {type === "tea" && (
        <>
          <path d="M6 12h15v7a7.5 7.5 0 0 1-15 0z" />
          <path d="M21 14h2a3 3 0 0 1 0 6h-2" />
          <path d="M5 27h18" />
        </>
      )}
      {type === "trail" && (
        <>
          <path d="M4 26l8-14 5 8 4-6 7 12H4z" />
          <circle cx="24" cy="8" r="2.5" />
        </>
      )}
      {type === "stars" && (
        <>
          <path d="M21 19a8 8 0 0 1-9-11 8 8 0 1 0 9 11z" />
          <circle cx="22" cy="8" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="26" cy="13" r="1" fill="currentColor" stroke="none" />
        </>
      )}
      {type === "shuttle" && (
        <>
          <rect x="4" y="13" width="24" height="10" rx="3" />
          <path d="M8 13l3-6h10l3 6" />
          <circle cx="10" cy="23" r="2.2" />
          <circle cx="22" cy="23" r="2.2" />
        </>
      )}
    </svg>
  );
}

export function ContourMapArt({ lang }: { lang: Lang }) {
  return (
    <svg viewBox="0 0 420 260" role="img" aria-label={MAP_ALT[lang]} width="100%" height="100%" style={{ display: "block" }}>
      <title>{MAP_ALT[lang]}</title>
      <rect width="420" height="260" fill="#ebe3d5" />
      {/* topographic contour rings */}
      <path d="M-20 180 Q90 120 190 155 T440 120" fill="none" stroke="#c8baa2" strokeWidth="1.6" />
      <path d="M-20 140 Q100 72 215 110 T440 82" fill="none" stroke="#c8baa2" strokeWidth="1.6" />
      <path d="M-20 218 Q130 165 250 198 T440 165" fill="none" stroke="#c8baa2" strokeWidth="1.6" />
      <ellipse cx="265" cy="96" rx="92" ry="44" fill="none" stroke="#c8baa2" strokeWidth="1.4" />
      <ellipse cx="265" cy="96" rx="54" ry="26" fill="none" stroke="#c8baa2" strokeWidth="1.4" />
      {/* scenic route */}
      <path d="M36 226 C110 210, 128 160, 190 142 S248 118, 265 96" fill="none" stroke="#2f4a3c" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
      <circle cx="36" cy="226" r="6" fill="#6b6f63" />
      <circle cx="265" cy="96" r="14" fill="#c98a4b" opacity="0.28" />
      <circle cx="265" cy="96" r="7" fill="#2f4a3c" stroke="#fffaf2" strokeWidth="2.5" />
      {/* simplified icon labels */}
      <rect x="282" y="76" width="96" height="26" rx="13" fill="#2f4a3c" />
      <text x="330" y="93" textAnchor="middle" fill="#fffaf2" fontSize="11" fontWeight="600">{lang === "th" ? "920 ม." : lang === "zh" ? "920 米" : "920 m"}</text>
      <rect x="44" y="198" width="66" height="22" rx="11" fill="#fffaf2" />
      <text x="77" y="213" textAnchor="middle" fill="#22271f" fontSize="10" fontWeight="600">{lang === "th" ? "45 นาที" : lang === "zh" ? "45 分钟" : "45 min"}</text>
    </svg>
  );
}
