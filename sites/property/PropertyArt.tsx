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

export function PropertyHeroArt({ lang }: { lang: Lang }) {
  return (
    <svg viewBox="0 0 460 320" role="img" aria-label={HERO_ALT[lang]} width="100%" height="100%" style={{ display: "block" }}>
      <title>{HERO_ALT[lang]}</title>
      <rect width="460" height="320" fill="#0f172a" />
      {/* subtle architectural grid */}
      <g stroke="#1e293b" strokeWidth="1">
        {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="320" />
        ))}
        {[40, 80, 120, 160, 200, 240, 280].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="460" y2={y} />
        ))}
      </g>
      {/* emerald accent sun/plot pin */}
      <circle cx="360" cy="76" r="24" fill="#10b981" opacity="0.22" />
      <circle cx="360" cy="76" r="10" fill="#10b981" />
      {/* condo tower */}
      <rect x="248" y="64" width="96" height="216" rx="4" fill="#1d4ed8" />
      <rect x="262" y="82" width="18" height="14" rx="2" fill="#bfdbfe" />
      <rect x="288" y="82" width="18" height="14" rx="2" fill="#dbeafe" />
      <rect x="314" y="82" width="18" height="14" rx="2" fill="#93c5fd" />
      <rect x="262" y="110" width="18" height="14" rx="2" fill="#dbeafe" />
      <rect x="288" y="110" width="18" height="14" rx="2" fill="#60a5fa" />
      <rect x="314" y="110" width="18" height="14" rx="2" fill="#bfdbfe" />
      <rect x="262" y="138" width="18" height="14" rx="2" fill="#93c5fd" />
      <rect x="288" y="138" width="18" height="14" rx="2" fill="#dbeafe" />
      <rect x="314" y="138" width="18" height="14" rx="2" fill="#bfdbfe" />
      {/* modern villa */}
      <rect x="52" y="168" width="176" height="112" rx="4" fill="#ffffff" />
      <rect x="36" y="158" width="208" height="16" rx="2" fill="#334155" />
      <rect x="70" y="190" width="76" height="62" rx="2" fill="#dbeafe" />
      <rect x="162" y="190" width="46" height="90" rx="2" fill="#1e293b" />
      <line x1="52" y1="224" x2="146" y2="224" stroke="#93c5fd" strokeWidth="2" />
      {/* land parcel lines */}
      <polygon points="348,218 424,218 438,280 348,280" fill="#10b981" opacity="0.28" stroke="#10b981" strokeWidth="2" strokeDasharray="5 4" />
      {/* dimension baseline */}
      <line x1="24" y1="280" x2="438" y2="280" stroke="#64748b" strokeWidth="2" />
      <circle cx="52" cy="296" r="3" fill="#10b981" />
      <line x1="52" y1="296" x2="228" y2="296" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="228" cy="296" r="3" fill="#10b981" />
    </svg>
  );
}

export function ListingArt({ variant, accent, title }: { variant: ArtVariant; accent: string; title: string }) {
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={title} width="100%" height="100%" style={{ display: "block" }}>
      <title>{title}</title>
      <rect width="360" height="220" fill="#e8eef6" />
      {/* crisp blueprint dots */}
      <rect x="0" y="176" width="360" height="44" fill="#cbd5e1" />
      {(variant === "villa" || variant === "pool-villa") && (
        <>
          <rect x="44" y="106" width="272" height="72" rx="3" fill="#ffffff" />
          <rect x="34" y="94" width="292" height="14" rx="2" fill="#0f172a" />
          <rect x="70" y="54" width="166" height="40" rx="2" fill="#f1f5f9" />
          <rect x="64" y="48" width="178" height="8" rx="1" fill={accent} />
          <rect x="64" y="120" width="94" height="46" rx="2" fill="#bfdbfe" />
          <rect x="176" y="120" width="54" height="58" rx="2" fill="#1e293b" />
          <rect x="246" y="120" width="52" height="36" rx="2" fill="#dbeafe" />
          {variant === "pool-villa" && <rect x="48" y="186" width="210" height="20" rx="4" fill="#0ea5e9" opacity="0.82" />}
        </>
      )}
      {variant === "nordic" && (
        <>
          <polygon points="56,120 156,42 256,120" fill={accent} />
          <rect x="72" y="116" width="168" height="62" fill="#ffffff" />
          <polygon points="104,116 156,74 208,116" fill="#dbeafe" />
          <rect x="136" y="130" width="40" height="48" fill="#334155" />
          {/* detached studio */}
          <polygon points="248,134 290,104 332,134" fill="#10b981" />
          <rect x="258" y="134" width="64" height="44" fill="#ffffff" />
          <rect x="272" y="144" width="36" height="24" fill="#d1fae5" />
        </>
      )}
      {variant === "townhouse" && (
        <>
          {[42, 134, 226].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="66" width="90" height="112" fill={idx === 2 ? "#ffffff" : "#e2e8f0"} stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x={x - 3} y="60" width="96" height="8" fill={idx === 2 ? accent : "#475569"} />
              <rect x={x + 14} y="84" width="26" height="22" rx="2" fill={idx === 2 ? "#93c5fd" : "#cbd5e1"} />
              <rect x={x + 50} y="84" width="26" height="22" rx="2" fill={idx === 2 ? "#bfdbfe" : "#cbd5e1"} />
              <rect x={x + 20} y="128" width="50" height="50" rx="2" fill={idx === 2 ? "#0f172a" : "#94a3b8"} />
            </g>
          ))}
        </>
      )}
      {(variant === "condo" || variant === "duplex") && (
        <>
          <rect x="102" y="24" width="156" height="154" rx="4" fill={accent} />
          <rect x="114" y="38" width="132" height="140" fill="#ffffff" />
          {variant === "condo" ? (
            [48, 76, 104, 132].map((y) => (
              <g key={y}>
                <rect x="128" y={y} width="28" height="18" rx="2" fill="#93c5fd" />
                <rect x="166" y={y} width="28" height="18" rx="2" fill="#dbeafe" />
                <rect x="204" y={y} width="28" height="18" rx="2" fill="#bfdbfe" />
              </g>
            ))
          ) : (
            <>
              <rect x="126" y="48" width="108" height="58" rx="2" fill="#dbeafe" />
              <line x1="126" y1="82" x2="234" y2="82" stroke={accent} strokeWidth="4" />
              <rect x="126" y="116" width="108" height="44" rx="2" fill="#bfdbfe" />
            </>
          )}
          <rect x="44" y="138" width="44" height="40" fill="#94a3b8" />
          <rect x="272" y="124" width="46" height="54" fill="#94a3b8" />
        </>
      )}
      {(variant === "lake-land" || variant === "orchard") && (
        <>
          <rect width="360" height="176" fill="#ecfdf5" />
          <path d="M0 106 Q110 74 230 98 T360 80 L360 176 L0 176 Z" fill="#a7f3d0" opacity="0.7" />
          <polygon points="56,118 286,112 318,168 38,168" fill="#ffffff" stroke={accent} strokeWidth="3" strokeDasharray="8 5" />
          {variant === "lake-land" ? (
            <ellipse cx="268" cy="84" rx="64" ry="20" fill="#38bdf8" opacity="0.65" />
          ) : (
            <>
              <circle cx="102" cy="134" r="18" fill="#059669" />
              <circle cx="164" cy="130" r="22" fill="#10b981" />
              <circle cx="232" cy="136" r="16" fill="#047857" />
            </>
          )}
          {/* survey stake pins */}
          {[[56, 118], [286, 112], [318, 168], [38, 168]].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
          ))}
        </>
      )}
      {variant === "courtyard" && (
        <>
          <rect x="38" y="88" width="96" height="90" fill="#ffffff" />
          <rect x="226" y="88" width="96" height="90" fill="#ffffff" />
          <rect x="32" y="80" width="108" height="10" fill="#0f172a" />
          <rect x="220" y="80" width="108" height="10" fill="#0f172a" />
          <rect x="134" y="138" width="92" height="40" fill="#10b981" opacity="0.28" />
          <rect x="148" y="152" width="64" height="16" rx="4" fill="#38bdf8" />
          <rect x="58" y="108" width="56" height="48" fill="#dbeafe" />
          <rect x="246" y="108" width="56" height="48" fill="#dbeafe" />
          <circle cx="180" cy="122" r="16" fill="#059669" />
        </>
      )}
      {variant === "bungalow" && (
        <>
          <polygon points="48,118 180,68 312,118" fill={accent} />
          <rect x="64" y="118" width="232" height="60" fill="#ffffff" />
          <rect x="86" y="130" width="76" height="36" rx="2" fill="#dbeafe" />
          <rect x="180" y="130" width="42" height="48" rx="2" fill="#334155" />
          <rect x="236" y="130" width="44" height="32" rx="2" fill="#bfdbfe" />
          <rect x="28" y="158" width="34" height="20" fill="#10b981" rx="8" />
          <rect x="298" y="154" width="36" height="24" fill="#059669" rx="10" />
        </>
      )}
    </svg>
  );
}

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
