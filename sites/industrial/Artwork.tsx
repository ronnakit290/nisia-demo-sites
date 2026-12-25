import * as stylex from "@stylexjs/stylex";
import type { L, Lang } from "@/lib/i18n";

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
