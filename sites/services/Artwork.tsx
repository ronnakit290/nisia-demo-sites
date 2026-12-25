import * as stylex from "@stylexjs/stylex";

export function WordbridgeHeroArt({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 420 290" role="img" aria-label={title} {...stylex.props(s.svg)}>
      <title>{title}</title>
      <rect width="420" height="290" fill="#fffdf8" stroke="#c9a45c" strokeWidth="1.5" />
      <rect x="8" y="8" width="404" height="274" fill="none" stroke="#e3ddcd" strokeWidth="1" />
      {/* Bridge arches */}
      <path d="M24 220 Q112 128 210 128 Q308 128 396 220" fill="none" stroke="#1f4d3f" strokeWidth="2.5" />
      <path d="M40 220 Q120 156 210 156 Q300 156 380 220" fill="none" stroke="#c9a45c" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="24" y1="220" x2="396" y2="220" stroke="#1f4d3f" strokeWidth="2" />
      <line x1="24" y1="234" x2="396" y2="234" stroke="#c9a45c" strokeWidth="1.5" />
      {/* Vertical piers */}
      <line x1="120" y1="158" x2="120" y2="220" stroke="#e3ddcd" strokeWidth="1.5" />
      <line x1="210" y1="128" x2="210" y2="220" stroke="#c9a45c" strokeWidth="1.5" />
      <line x1="300" y1="158" x2="300" y2="220" stroke="#e3ddcd" strokeWidth="1.5" />
      {/* Three language document folios */}
      <g transform="translate(54,48)">
        <rect width="84" height="96" fill="#1f4d3f" rx="3" />
        <rect x="12" y="16" width="38" height="4" fill="#c9a45c" />
        <rect x="12" y="28" width="58" height="2" fill="rgba(255,255,255,0.45)" />
        <rect x="12" y="36" width="48" height="2" fill="rgba(255,255,255,0.45)" />
        <text x="42" y="76" textAnchor="middle" fill="#fffdf8" fontSize="22" fontWeight="700">TH</text>
      </g>
      <g transform="translate(168,30)">
        <rect width="84" height="96" fill="#fffdf8" stroke="#1f4d3f" strokeWidth="2" rx="3" />
        <rect x="12" y="16" width="38" height="4" fill="#1f4d3f" />
        <rect x="12" y="28" width="58" height="2" fill="#d3ccb8" />
        <rect x="12" y="36" width="48" height="2" fill="#d3ccb8" />
        <text x="42" y="76" textAnchor="middle" fill="#1f4d3f" fontSize="22" fontWeight="700">EN</text>
      </g>
      <g transform="translate(282,48)">
        <rect width="84" height="96" fill="#c9a45c" rx="3" />
        <rect x="12" y="16" width="38" height="4" fill="#17221e" />
        <rect x="12" y="28" width="58" height="2" fill="rgba(23,34,30,0.35)" />
        <rect x="12" y="36" width="48" height="2" fill="rgba(23,34,30,0.35)" />
        <text x="42" y="76" textAnchor="middle" fill="#17221e" fontSize="22" fontWeight="700">中文</text>
      </g>
      {/* Caption rule */}
      <text x="210" y="260" textAnchor="middle" fill="#5c6a64" fontSize="11" letterSpacing="2">THAI · ENGLISH · CHINESE</text>
    </svg>
  );
}

const s = stylex.create({
  svg: { width: "100%", height: "auto", display: "block" },
});
