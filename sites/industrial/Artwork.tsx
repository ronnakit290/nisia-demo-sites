import * as stylex from "@stylexjs/stylex";
import type { L, Lang } from "@/lib/i18n";

export function BlueprintHeroArt({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 460 320" role="img" aria-label={title} {...stylex.props(s.heroSvg)}>
      <title>{title}</title>
      <defs>
        <pattern id="ind-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="460" height="320" fill="url(#ind-grid)" />
      {/* Frame ticks */}
      <path d="M20 40 L20 20 L40 20 M420 20 L440 20 L440 40 M20 280 L20 300 L40 300 M420 300 L440 300 L440 280" fill="none" stroke="#f2a20c" strokeWidth="2" />
      {/* Main gear */}
      <g transform="translate(155,148)">
        <circle r="70" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle r="54" fill="rgba(242,162,12,0.14)" stroke="#f2a20c" strokeWidth="2.5" />
        <circle r="24" fill="#14324a" stroke="#ffffff" strokeWidth="2" />
        <circle r="8" fill="#f2a20c" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-9" y="-66" width="18" height="16" rx="2" fill="#f2a20c" transform={`rotate(${deg})`} />
        ))}
      </g>
      {/* Secondary gear */}
      <g transform="translate(262,102)">
        <circle r="36" fill="rgba(255,255,255,0.08)" stroke="#ffffff" strokeWidth="2" />
        <circle r="14" fill="#14324a" stroke="#f2a20c" strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <rect key={deg} x="-6" y="-44" width="12" height="11" rx="1" fill="#ffffff" opacity="0.88" transform={`rotate(${deg})`} />
        ))}
      </g>
      {/* Conveyor belt schematic */}
      <g transform="translate(70,224)">
        <rect x="0" y="0" width="320" height="30" rx="15" fill="none" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="20" y1="30" x2="20" y2="54" stroke="#f2a20c" strokeWidth="3" />
        <line x1="300" y1="30" x2="300" y2="54" stroke="#f2a20c" strokeWidth="3" />
        <line x1="160" y1="30" x2="160" y2="54" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
        {[24, 72, 120, 168, 216, 264, 296].map((cx) => (
          <circle key={cx} cx={cx} cy="15" r="7" fill="#14324a" stroke="#f2a20c" strokeWidth="2" />
        ))}
        {/* Crate */}
        <rect x="195" y="-26" width="44" height="24" fill="rgba(242,162,12,0.22)" stroke="#f2a20c" strokeWidth="2" />
        <rect x="250" y="-20" width="36" height="18" fill="rgba(255,255,255,0.16)" stroke="#ffffff" strokeWidth="1.5" />
      </g>
      {/* Dimension callouts */}
      <line x1="70" y1="286" x2="390" y2="286" stroke="#f2a20c" strokeWidth="1.2" />
      <line x1="70" y1="280" x2="70" y2="292" stroke="#f2a20c" strokeWidth="1.2" />
      <line x1="390" y1="280" x2="390" y2="292" stroke="#f2a20c" strokeWidth="1.2" />
      <rect x="196" y="276" width="68" height="20" fill="#14324a" />
      <text x="230" y="290" textAnchor="middle" fill="#f2a20c" fontSize="11" fontFamily="monospace">L = 6.0 m</text>
      <text x="308" y="64" fill="rgba(255,255,255,0.75)" fontSize="11" fontFamily="monospace">REV 03</text>
      <line x1="296" y1="88" x2="346" y2="48" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
    </svg>
  );
}

export function ProjectArt({ kind, title }: { kind: "conveyor" | "cooling" | "dust"; title: string }) {
  return (
    <svg viewBox="0 0 320 140" role="img" aria-label={title} {...stylex.props(s.projSvg)}>
      <title>{title}</title>
      <rect width="320" height="140" fill="#14324a" />
      <path d="M0 35 H320 M0 70 H320 M0 105 H320 M80 0 V140 M160 0 V140 M240 0 V140" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      {kind === "conveyor" && (
        <g>
          <rect x="30" y="72" width="260" height="26" rx="13" fill="none" stroke="#ffffff" strokeWidth="2.5" />
          {[52, 92, 132, 172, 212, 252].map((cx) => <circle key={cx} cx={cx} cy="85" r="6" fill="#f2a20c" />)}
          <rect x="64" y="42" width="38" height="28" fill="rgba(242,162,12,0.28)" stroke="#f2a20c" strokeWidth="2" />
          <rect x="148" y="46" width="46" height="24" fill="rgba(255,255,255,0.16)" stroke="#ffffff" strokeWidth="2" />
          <rect x="228" y="38" width="34" height="32" fill="rgba(242,162,12,0.28)" stroke="#f2a20c" strokeWidth="2" />
          <path d="M55 118 H265" stroke="#f2a20c" strokeWidth="2" strokeDasharray="8 6" />
        </g>
      )}
      {kind === "cooling" && (
        <g>
          <rect x="44" y="32" width="82" height="76" fill="rgba(255,255,255,0.1)" stroke="#ffffff" strokeWidth="2" />
          <circle cx="85" cy="70" r="22" fill="none" stroke="#f2a20c" strokeWidth="2.5" />
          <path d="M85 48 V92 M63 70 H107" stroke="#f2a20c" strokeWidth="2" />
          <path d="M126 54 H210 V36 H274" fill="none" stroke="#7fd8f5" strokeWidth="4" />
          <path d="M126 88 H210 V104 H274" fill="none" stroke="#f2a20c" strokeWidth="4" />
          <rect x="226" y="48" width="52" height="44" fill="rgba(242,162,12,0.18)" stroke="#ffffff" strokeWidth="2" />
        </g>
      )}
      {kind === "dust" && (
        <g>
          <path d="M40 46 H220 V74" fill="none" stroke="#ffffff" strokeWidth="8" />
          <path d="M90 46 V98 M145 46 V98 M200 46 V98" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="4" />
          <polygon points="215,34 275,34 256,92 234,92" fill="rgba(242,162,12,0.24)" stroke="#f2a20c" strokeWidth="2.5" />
          <rect x="228" y="92" width="34" height="22" fill="#f2a20c" />
          <line x1="28" y1="112" x2="210" y2="112" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

export function CatalogGlyph({ icon, title }: { icon: string; title: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" role="img" aria-label={title} {...stylex.props(s.glyph)}>
      <title>{title}</title>
      <rect x="1" y="1" width="38" height="38" fill="#14324a" />
      <rect x="1" y="1" width="8" height="4" fill="#f2a20c" />
      {icon === "conveyor" && (<><rect x="6" y="21" width="28" height="8" rx="4" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="12" cy="25" r="2" fill="#f2a20c" /><circle cx="20" cy="25" r="2" fill="#f2a20c" /><circle cx="28" cy="25" r="2" fill="#f2a20c" /><rect x="15" y="12" width="10" height="8" fill="#f2a20c" /></>)}
      {icon === "gear" && (<><circle cx="20" cy="20" r="8" fill="none" stroke="#f2a20c" strokeWidth="3" strokeDasharray="4 2" /><circle cx="20" cy="20" r="3" fill="#fff" /></>)}
      {icon === "press" && (<><path d="M10 30 V12 H30 V30 M10 22 H30" fill="none" stroke="#fff" strokeWidth="2.2" /><rect x="15" y="24" width="10" height="6" fill="#f2a20c" /></>)}
      {icon === "chiller" && (<><rect x="9" y="11" width="22" height="18" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="20" cy="20" r="6" fill="none" stroke="#f2a20c" strokeWidth="2" /><path d="M20 14 V26 M14 20 H26" stroke="#f2a20c" strokeWidth="1.5" /></>)}
      {icon === "duct" && (<><path d="M8 16 H26 V28" fill="none" stroke="#fff" strokeWidth="5" /><path d="M14 16 V28" stroke="#f2a20c" strokeWidth="2.5" /></>)}
      {icon === "panel" && (<><rect x="10" y="9" width="20" height="22" fill="none" stroke="#fff" strokeWidth="2" /><line x1="20" y1="9" x2="20" y2="31" stroke="#fff" strokeWidth="1.5" /><rect x="13" y="14" width="4" height="4" fill="#f2a20c" /><rect x="23" y="14" width="4" height="4" fill="#f2a20c" /></>)}
      {icon === "sensor" && (<><rect x="9" y="12" width="22" height="15" fill="none" stroke="#fff" strokeWidth="2" /><path d="M12 22 L17 17 L21 21 L27 15" fill="none" stroke="#f2a20c" strokeWidth="2" /></>)}
      {icon === "pump" && (<><circle cx="20" cy="22" r="7" fill="none" stroke="#fff" strokeWidth="2" /><path d="M20 15 V11 H29 M9 22 H13" stroke="#f2a20c" strokeWidth="2.2" /></>)}
      {icon === "wrench" && (<><path d="M12 28 L24 16 M22 12 A5 5 0 0 1 28 18 L24 16 Z" fill="none" stroke="#f2a20c" strokeWidth="2.5" /></>)}
      {icon === "gauge" && (<><path d="M10 26 A10 10 0 1 1 30 26" fill="none" stroke="#fff" strokeWidth="2" /><line x1="20" y1="24" x2="26" y2="16" stroke="#f2a20c" strokeWidth="2.5" /></>)}
    </svg>
  );
}

export function OfficeMapArt({ title, lang }: { title: string; lang: Lang }) {
  const label: L = { th: "เฟืองทองฯ", en: "Goldcog", zh: "金齿工程" };
  return (
    <svg viewBox="0 0 360 180" role="img" aria-label={title} {...stylex.props(s.mapSvg)}>
      <title>{title}</title>
      <rect width="360" height="180" fill="#e6ecf1" />
      <path d="M0 92 H360" stroke="#ffffff" strokeWidth="18" />
      <path d="M150 0 V180" stroke="#ffffff" strokeWidth="14" />
      <path d="M0 92 H360" stroke="#9aa8b6" strokeWidth="1.5" strokeDasharray="8 6" />
      <rect x="172" y="28" width="96" height="48" fill="#14324a" />
      <rect x="172" y="28" width="96" height="6" fill="#f2a20c" />
      <text x="220" y="59" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">{label[lang]}</text>
      <circle cx="172" cy="92" r="7" fill="#f2a20c" stroke="#14324a" strokeWidth="2" />
    </svg>
  );
}

const s = stylex.create({
  heroSvg: { width: "100%", height: "auto", display: "block", borderWidth: 1, borderStyle: "solid", borderColor: "rgba(255,255,255,0.22)" },
  projSvg: { width: "100%", height: "auto", display: "block" },
  glyph: { flexShrink: 0, display: "block" },
  mapSvg: { width: "100%", height: "auto", display: "block", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
});
