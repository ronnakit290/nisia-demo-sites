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

export function HotelHeroArt({ lang }: { lang: Lang }) {
  return (
    <svg viewBox="0 0 480 560" role="img" aria-label={HERO_ALT[lang]} width="100%" height="100%" style={{ display: "block" }}>
      <title>{HERO_ALT[lang]}</title>
      <defs>
        <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dce3d6" />
          <stop offset="55%" stopColor="#efe4cf" />
          <stop offset="100%" stopColor="#e5c8a2" />
        </linearGradient>
        <linearGradient id="h-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffaf2" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#fffaf2" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="h-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6c8276" />
          <stop offset="100%" stopColor="#2f4a3c" />
        </linearGradient>
      </defs>
      <rect width="480" height="560" fill="url(#h-sky)" />
      <circle cx="330" cy="148" r="56" fill="#c98a4b" opacity="0.34" />
      <circle cx="330" cy="148" r="34" fill="#f7e3c1" opacity="0.9" />
      {/* distant ridges */}
      <path d="M0 290 Q90 200 185 245 T390 215 T480 250 L480 560 L0 560 Z" fill="#8fa394" opacity="0.65" />
      <rect x="0" y="250" width="480" height="70" fill="url(#h-mist)" />
      <path d="M0 335 Q120 265 240 315 T480 285 L480 560 L0 560 Z" fill="#526b5c" />
      <rect x="0" y="315" width="480" height="65" fill="url(#h-mist)" />
      {/* foreground hill */}
      <path d="M0 400 Q140 360 280 395 T480 370 L480 560 L0 560 Z" fill="#2f4a3c" />
      {/* reflective stream */}
      <path d="M0 455 Q150 438 290 462 T480 448 L480 560 L0 560 Z" fill="url(#h-water)" />
      <ellipse cx="326" cy="492" rx="44" ry="5" fill="#f4dfc2" opacity="0.45" />
      <ellipse cx="312" cy="512" rx="28" ry="3.5" fill="#f4dfc2" opacity="0.28" />
      {/* boutique pavilion silhouette */}
      <g transform="translate(115,342)">
        <rect x="26" y="42" width="128" height="46" fill="#22332a" rx="2" />
        <polygon points="8,44 90,6 172,44" fill="#1b2620" />
        <line x1="90" y1="6" x2="90" y2="12" stroke="#c98a4b" strokeWidth="2" />
        <rect x="42" y="50" width="26" height="28" fill="#e9c48c" opacity="0.88" rx="1" />
        <rect x="76" y="50" width="28" height="28" fill="#f2d6a6" opacity="0.92" rx="1" />
        <rect x="112" y="50" width="26" height="28" fill="#e9c48c" opacity="0.85" rx="1" />
        <rect x="18" y="88" width="144" height="6" fill="#6b4e34" />
        <line x1="30" y1="94" x2="30" y2="118" stroke="#22332a" strokeWidth="4" />
        <line x1="150" y1="94" x2="150" y2="118" stroke="#22332a" strokeWidth="4" />
      </g>
      {/* minimalist pine trees */}
      <g fill="#1f3529">
        <polygon points="56,315 36,395 76,395" />
        <polygon points="82,340 66,404 98,404" />
        <polygon points="396,305 372,390 420,390" />
        <polygon points="432,330 412,398 452,398" />
      </g>
      {/* drifting mist lines */}
      <path d="M40 242 H168" stroke="#fffaf2" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      <path d="M268 278 H420" stroke="#fffaf2" strokeWidth="3.5" strokeLinecap="round" opacity="0.58" />
      <path d="M90 426 H204" stroke="#fffaf2" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
    </svg>
  );
}

export function RoomArt({ roomId, palette, lang }: { roomId: RoomId; palette: [string, string, string]; lang: Lang }) {
  const [dark, mid, light] = palette;
  const label = ROOM_ART_TITLES[roomId][lang];
  return (
    <svg viewBox="0 0 420 280" role="img" aria-label={label} width="100%" height="100%" style={{ display: "block" }}>
      <title>{label}</title>
      <rect width="420" height="280" fill={light} />
      {roomId === "mist-canopy" && (
        <>
          <circle cx="315" cy="72" r="28" fill="#fffaf2" opacity="0.85" />
          <path d="M0 155 Q110 95 220 138 T420 110 L420 280 L0 280 Z" fill={mid} opacity="0.72" />
          <path d="M0 198 Q120 152 245 186 T420 162 L420 280 L0 280 Z" fill={dark} />
          {/* arched window frame */}
          <path d="M74 280 V128 A136 108 0 0 1 346 128 V280 H322 V128 A112 84 0 0 0 98 128 V280 Z" fill="#fffaf2" opacity="0.9" />
          <rect x="132" y="214" width="156" height="44" rx="6" fill="#fffaf2" />
          <rect x="142" y="220" width="60" height="18" rx="4" fill={light} />
          <rect x="218" y="220" width="60" height="18" rx="4" fill={light} />
          <rect x="132" y="242" width="156" height="24" rx="4" fill={dark} opacity="0.85" />
        </>
      )}
      {roomId === "river-veranda" && (
        <>
          <path d="M0 140 Q140 90 290 128 T420 105 L420 280 L0 280 Z" fill={mid} opacity="0.55" />
          <path d="M0 185 Q180 155 420 192 L420 280 L0 280 Z" fill={mid} />
          <path d="M60 245 Q210 218 360 248" stroke="#fffaf2" strokeWidth="3" fill="none" opacity="0.6" />
          <path d="M110 264 Q230 246 330 266" stroke="#fffaf2" strokeWidth="2.5" fill="none" opacity="0.45" />
          {/* veranda deck & railing */}
          <rect x="0" y="196" width="420" height="14" fill="#6d4e34" />
          <line x1="0" y1="158" x2="420" y2="158" stroke={dark} strokeWidth="5" />
          {[42, 108, 174, 240, 306, 372].map((x) => (
            <line key={x} x1={x} y1="158" x2={x} y2="198" stroke={dark} strokeWidth="4" />
          ))}
          <circle cx="152" cy="144" r="14" fill="#c98a4b" />
          <rect x="136" y="158" width="32" height="38" rx="4" fill={dark} />
          <circle cx="268" cy="144" r="14" fill="#c98a4b" />
          <rect x="252" y="158" width="32" height="38" rx="4" fill={dark} />
        </>
      )}
      {roomId === "cedar-pavilion" && (
        <>
          <rect x="0" y="192" width="420" height="88" fill={dark} />
          <polygon points="48,136 210,48 372,136" fill={dark} />
          <rect x="78" y="136" width="264" height="66" fill="#fffaf2" />
          <rect x="104" y="148" width="96" height="54" fill={mid} opacity="0.7" />
          <rect x="220" y="148" width="96" height="54" fill={light} />
          {/* steaming mineral bath */}
          <ellipse cx="210" cy="232" rx="108" ry="26" fill="#8fa8a2" />
          <ellipse cx="210" cy="232" rx="92" ry="18" fill="#5e7f78" />
          <path d="M168 214 Q162 198 174 186" stroke="#fffaf2" strokeWidth="3" fill="none" opacity="0.8" strokeLinecap="round" />
          <path d="M210 212 Q204 194 216 180" stroke="#fffaf2" strokeWidth="3" fill="none" opacity="0.85" strokeLinecap="round" />
          <path d="M250 216 Q244 200 256 188" stroke="#fffaf2" strokeWidth="3" fill="none" opacity="0.75" strokeLinecap="round" />
        </>
      )}
      {roomId === "ridge-loft" && (
        <>
          <rect width="420" height="280" fill={dark} />
          {/* starry sky through skylight */}
          <polygon points="84,22 336,22 384,186 36,186" fill="#1e2c2b" />
          {[[132, 62], [176, 44], [228, 72], [278, 52], [308, 92], [156, 110], [250, 118]].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 2.5 : 1.6} fill="#f4dfc2" />
          ))}
          <path d="M294 74 A20 20 0 1 0 318 98 A15 15 0 1 1 294 74 Z" fill="#f4dfc2" />
          <path d="M36 186 Q140 132 248 164 T384 148 L384 186 Z" fill={mid} opacity="0.8" />
          {/* loft timber beams */}
          <line x1="210" y1="0" x2="210" y2="186" stroke={light} strokeWidth="6" />
          <line x1="84" y1="22" x2="36" y2="186" stroke={light} strokeWidth="10" />
          <line x1="336" y1="22" x2="384" y2="186" stroke={light} strokeWidth="10" />
          {/* cozy bed platform */}
          <rect x="86" y="210" width="248" height="44" rx="8" fill="#fffaf2" />
          <rect x="100" y="216" width="106" height="20" rx="5" fill={light} />
          <rect x="214" y="216" width="106" height="20" rx="5" fill={light} />
          <rect x="86" y="236" width="248" height="22" rx="4" fill="#c98a4b" opacity="0.88" />
        </>
      )}
    </svg>
  );
}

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
