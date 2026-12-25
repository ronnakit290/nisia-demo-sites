import type { FloristArtId } from "./content";

export function FloristHeroArt({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 420 500" width="100%" height="100%" role="img" aria-label={title}>
      <title>{title}</title>
      <defs>
        <linearGradient id="fl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe5f8" />
          <stop offset="55%" stopColor="#faf2f7" />
          <stop offset="100%" stopColor="#f2e6f5" />
        </linearGradient>
        <radialGradient id="fl-moon" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#fff9fb" />
          <stop offset="70%" stopColor="#f4dbe8" />
          <stop offset="100%" stopColor="#e8c2d8" />
        </radialGradient>
        <linearGradient id="fl-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#657b66" />
          <stop offset="100%" stopColor="#3e5344" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="500" rx="210" fill="url(#fl-sky)" />
      {/* subtle orbital rings */}
      <circle cx="210" cy="220" r="145" fill="none" stroke="#d9c6e8" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx="210" cy="220" r="118" fill="none" stroke="#e86a92" strokeOpacity="0.28" strokeWidth="1" />
      {/* crescent moon */}
      <path d="M245 86a88 88 0 1 0 58 148 72 72 0 1 1-58-148Z" fill="url(#fl-moon)" />
      <circle cx="155" cy="112" r="3" fill="#e86a92" opacity="0.65" />
      <circle cx="305" cy="130" r="2.5" fill="#5b3f8c" opacity="0.5" />
      <circle cx="120" cy="195" r="2" fill="#5b3f8c" opacity="0.4" />
      {/* wreath base ring */}
      <circle cx="210" cy="252" r="102" fill="none" stroke="#4f6454" strokeWidth="16" opacity="0.88" />
      {/* leaves around wreath */}
      <g fill="url(#fl-stem)">
        <ellipse cx="118" cy="220" rx="18" ry="8" transform="rotate(-55 118 220)" />
        <ellipse cx="126" cy="296" rx="18" ry="8" transform="rotate(42 126 296)" />
        <ellipse cx="156" cy="340" rx="17" ry="8" transform="rotate(18 156 340)" />
        <ellipse cx="266" cy="338" rx="17" ry="8" transform="rotate(-22 266 338)" />
        <ellipse cx="298" cy="292" rx="18" ry="8" transform="rotate(-48 298 292)" />
        <ellipse cx="306" cy="218" rx="18" ry="8" transform="rotate(52 306 218)" />
        <ellipse cx="262" cy="164" rx="16" ry="7" transform="rotate(25 262 164)" />
        <ellipse cx="154" cy="166" rx="16" ry="7" transform="rotate(-25 154 166)" />
      </g>
      {/* blooms left cluster */}
      <g transform="translate(120 250)">
        <circle r="22" fill="#ffffff" />
        <circle cx="-12" cy="-10" r="12" fill="#f7d5e2" />
        <circle cx="12" cy="10" r="12" fill="#e8d8f5" />
        <circle r="7" fill="#e86a92" />
      </g>
      {/* blooms top center */}
      <g transform="translate(210 150)">
        <ellipse cx="-16" cy="2" rx="15" ry="10" fill="#e8c8df" transform="rotate(-20 -16 2)" />
        <ellipse cx="16" cy="2" rx="15" ry="10" fill="#e8c8df" transform="rotate(20 16 2)" />
        <circle r="19" fill="#fffdfd" />
        <circle r="8" fill="#5b3f8c" opacity="0.85" />
      </g>
      {/* blooms right cluster */}
      <g transform="translate(302 252)">
        <circle r="24" fill="#fff7fa" />
        <circle cx="-10" cy="12" r="12" fill="#e86a92" opacity="0.82" />
        <circle cx="11" cy="-9" r="11" fill="#cbb2e3" />
        <circle r="7" fill="#f3c563" />
      </g>
      {/* bottom hero lotus */}
      <g transform="translate(210 344)">
        <ellipse cx="-26" cy="0" rx="22" ry="12" fill="#e86a92" opacity="0.72" transform="rotate(-24 -26 0)" />
        <ellipse cx="26" cy="0" rx="22" ry="12" fill="#e86a92" opacity="0.72" transform="rotate(24 26 0)" />
        <ellipse cx="-12" cy="-6" rx="16" ry="11" fill="#f7b7cd" transform="rotate(-12 -12 -6)" />
        <ellipse cx="12" cy="-6" rx="16" ry="11" fill="#f7b7cd" transform="rotate(12 12 -6)" />
        <ellipse cx="0" cy="-10" rx="12" ry="18" fill="#fff9fc" />
        <circle cy="-2" r="6" fill="#5b3f8c" />
      </g>
      {/* hanging garland tassel */}
      <line x1="210" y1="364" x2="210" y2="416" stroke="#5b3f8c" strokeWidth="2.5" strokeDasharray="3 5" />
      <circle cx="210" cy="402" r="8" fill="#ffffff" stroke="#e8ddf0" strokeWidth="2" />
      <circle cx="210" cy="416" r="10" fill="#e86a92" />
      <path d="M204 424l-5 24h22l-5-24z" fill="#5b3f8c" opacity="0.88" />
    </svg>
  );
}

export function FloristProductArt({ art, title }: { art: FloristArtId; title: string }) {
  return (
    <svg viewBox="0 0 280 200" width="100%" height="100%" role="img" aria-label={title}>
      <title>{title}</title>
      {art === "white-moon-wreath" && (
        <>
          <rect width="280" height="200" fill="#f4edf9" />
          <line x1="112" y1="138" x2="96" y2="194" stroke="#4d3d5a" strokeWidth="5" strokeLinecap="round" />
          <line x1="168" y1="138" x2="184" y2="194" stroke="#4d3d5a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="92" r="56" fill="none" stroke="#4f6454" strokeWidth="14" />
          <circle cx="140" cy="38" r="13" fill="#fff" />
          <circle cx="90" cy="84" r="15" fill="#fff" />
          <circle cx="190" cy="84" r="15" fill="#e6d6f5" />
          <circle cx="104" cy="130" r="13" fill="#e6d6f5" />
          <circle cx="176" cy="130" r="13" fill="#fff" />
          <circle cx="140" cy="144" r="14" fill="#fff" />
          <circle cx="140" cy="38" r="5" fill="#5b3f8c" />
          <circle cx="90" cy="84" r="5" fill="#e86a92" />
          <circle cx="190" cy="84" r="5" fill="#5b3f8c" />
          <rect x="92" y="84" width="96" height="22" rx="4" fill="#5b3f8c" />
          <rect x="96" y="88" width="88" height="14" rx="2" fill="none" stroke="#f5d5e0" strokeWidth="1" />
        </>
      )}
      {art === "indigo-fan-wreath" && (
        <>
          <rect width="280" height="200" fill="#eef1fa" />
          <line x1="140" y1="126" x2="140" y2="178" stroke="#3c4460" strokeWidth="8" />
          <ellipse cx="140" cy="182" rx="40" ry="8" fill="#3c4460" />
          <circle cx="140" cy="86" r="46" fill="#dce1f2" stroke="#5b3f8c" strokeWidth="6" />
          <circle cx="140" cy="86" r="32" fill="none" stroke="#5b3f8c" strokeWidth="2" strokeDasharray="3 4" />
          <circle cx="140" cy="86" r="10" fill="#5b3f8c" />
          <circle cx="96" cy="54" r="12" fill="#8b73b9" />
          <circle cx="116" cy="40" r="10" fill="#fff" />
          <circle cx="164" cy="40" r="10" fill="#e8d8f5" />
          <circle cx="184" cy="54" r="12" fill="#5b3f8c" />
          <rect x="94" y="132" width="92" height="20" rx="5" fill="#ffffff" stroke="#5b3f8c" strokeWidth="1.5" />
        </>
      )}
      {art === "silk-round-wreath" && (
        <>
          <rect width="280" height="200" fill="#fbf0f4" />
          <line x1="115" y1="144" x2="100" y2="194" stroke="#6d5664" strokeWidth="5" strokeLinecap="round" />
          <line x1="165" y1="144" x2="180" y2="194" stroke="#6d5664" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="92" r="56" fill="#f2cdd9" stroke="#d49eb0" strokeWidth="10" />
          <circle cx="140" cy="92" r="38" fill="#fff9fb" stroke="#e8c8d4" strokeWidth="6" strokeDasharray="10 6" />
          <circle cx="140" cy="92" r="18" fill="#e86a92" opacity="0.82" />
          <circle cx="140" cy="92" r="8" fill="#fff" />
          <path d="M120 142l20-12 20 12-8 34-12-8-12 8z" fill="#5b3f8c" />
        </>
      )}
      {art === "peach-rose-bouquet" && (
        <>
          <rect width="280" height="200" fill="#fdf2ee" />
          <polygon points="104,96 176,96 154,186 126,186" fill="#ead9c8" />
          <polygon points="94,88 186,88 158,144 122,144" fill="#f6ebe0" />
          <circle cx="116" cy="74" r="17" fill="#f39c7f" />
          <circle cx="144" cy="62" r="19" fill="#f7b297" />
          <circle cx="168" cy="78" r="16" fill="#e86a92" opacity="0.85" />
          <circle cx="132" cy="86" r="15" fill="#fbd2c0" />
          <circle cx="152" cy="88" r="14" fill="#f39c7f" />
          <ellipse cx="98" cy="88" rx="14" ry="7" fill="#5e7c63" transform="rotate(-35 98 88)" />
          <ellipse cx="182" cy="90" rx="14" ry="7" fill="#5e7c63" transform="rotate(35 182 90)" />
          <rect x="122" y="138" width="36" height="8" rx="4" fill="#e86a92" />
        </>
      )}
      {art === "white-lily-bouquet" && (
        <>
          <rect width="280" height="200" fill="#f1f5f1" />
          <polygon points="108,104 172,104 152,188 128,188" fill="#e6e1eb" />
          <path d="M114 98Q100 54 118 40Q130 62 126 98Z" fill="#4f6d52" />
          <path d="M166 98Q184 52 164 42Q152 66 156 98Z" fill="#4f6d52" />
          <g transform="translate(140 68)">
            <ellipse cx="-18" cy="-4" rx="18" ry="8" fill="#fff" transform="rotate(-32 -18 -4)" />
            <ellipse cx="18" cy="-4" rx="18" ry="8" fill="#fff" transform="rotate(32 18 -4)" />
            <ellipse cx="0" cy="-16" rx="9" ry="18" fill="#fff" />
            <ellipse cx="-12" cy="12" rx="14" ry="7" fill="#fff" transform="rotate(24 -12 12)" />
            <ellipse cx="12" cy="12" rx="14" ry="7" fill="#fff" transform="rotate(-24 12 12)" />
            <circle r="5" fill="#d9a441" />
          </g>
          <rect x="124" y="142" width="32" height="8" rx="4" fill="#5b3f8c" />
        </>
      )}
      {art === "pastel-tulip-bouquet" && (
        <>
          <rect width="280" height="200" fill="#f6effc" />
          <polygon points="106,108 174,108 156,186 124,186" fill="#f7eef8" stroke="#dfcde8" strokeWidth="2" />
          {[
            { x: 112, c: "#e86a92", r: -14 },
            { x: 128, c: "#c69fe2", r: -6 },
            { x: 142, c: "#f497b6", r: 2 },
            { x: 158, c: "#9c72c7", r: 10 },
            { x: 170, c: "#e86a92", r: 16 },
          ].map((t) => (
            <g key={t.x} transform={`translate(${t.x} 74) rotate(${t.r})`}>
              <line x1="0" y1="10" x2="0" y2="54" stroke="#5c8260" strokeWidth="4" />
              <path d="M-12 0C-12-18 0-24 0-24S12-18 12 0A12 12 0 0 1-12 0Z" fill={t.c} />
            </g>
          ))}
          <rect x="120" y="144" width="40" height="7" rx="3.5" fill="#5b3f8c" />
        </>
      )}
      {art === "warm-getwell-basket" && (
        <>
          <rect width="280" height="200" fill="#fdf6ec" />
          <path d="M84 114Q140 18 196 114" fill="none" stroke="#b08152" strokeWidth="8" />
          <path d="M80 116h120l-18 62H98Z" fill="#c79563" />
          <line x1="88" y1="138" x2="192" y2="138" stroke="#9e7144" strokeWidth="3" />
          <line x1="94" y1="158" x2="186" y2="158" stroke="#9e7144" strokeWidth="3" />
          <circle cx="108" cy="100" r="17" fill="#f5c05b" />
          <circle cx="140" cy="88" r="20" fill="#fff8e8" />
          <circle cx="172" cy="100" r="16" fill="#f19bb5" />
          <circle cx="108" cy="100" r="6" fill="#8f5d2b" />
          <circle cx="140" cy="88" r="6" fill="#f2a93b" />
          <circle cx="172" cy="100" r="5" fill="#fff" />
        </>
      )}
      {art === "orchid-duo-vase" && (
        <>
          <rect width="280" height="200" fill="#f3eff7" />
          <path d="M104 128h72l-10 56h-52Z" fill="#ffffff" stroke="#d5c9e0" strokeWidth="2" />
          <ellipse cx="140" cy="128" rx="36" ry="7" fill="#6a7f63" />
          <path d="M126 128Q114 68 82 52" fill="none" stroke="#4f6d52" strokeWidth="4" />
          <path d="M154 128Q168 62 198 48" fill="none" stroke="#4f6d52" strokeWidth="4" />
          {[
            [92, 58], [108, 72], [186, 54], [174, 70], [164, 88],
          ].map(([cx, cy], i) => (
            <g key={i} transform={`translate(${cx} ${cy})`}>
              <circle cx="-8" r="8" fill="#fff" />
              <circle cx="8" r="8" fill="#fff" />
              <circle cy="-6" r="7" fill="#f7e6f2" />
              <circle r="4" fill="#5b3f8c" />
            </g>
          ))}
        </>
      )}
      {art === "jasmine-garland" && (
        <>
          <rect width="280" height="200" fill="#f8f2fc" />
          <rect x="66" y="132" width="148" height="46" rx="10" fill="#5b3f8c" />
          <rect x="74" y="138" width="132" height="34" rx="6" fill="none" stroke="#e86a92" strokeWidth="1.5" />
          <circle cx="140" cy="78" r="42" fill="none" stroke="#ffffff" strokeWidth="18" />
          <circle cx="140" cy="78" r="42" fill="none" stroke="#e2d7ec" strokeWidth="2" strokeDasharray="4 6" />
          <circle cx="140" cy="120" r="14" fill="#e86a92" />
          <circle cx="122" cy="116" r="8" fill="#fff" />
          <circle cx="158" cy="116" r="8" fill="#fff" />
          <line x1="140" y1="134" x2="140" y2="156" stroke="#fff" strokeWidth="3" />
          <circle cx="140" cy="158" r="6" fill="#f5c05b" />
        </>
      )}
      {art === "opening-stand" && (
        <>
          <rect width="280" height="200" fill="#f8eff6" />
          <line x1="140" y1="98" x2="112" y2="192" stroke="#5b3f8c" strokeWidth="5" />
          <line x1="140" y1="98" x2="168" y2="192" stroke="#5b3f8c" strokeWidth="5" />
          <line x1="140" y1="98" x2="140" y2="192" stroke="#5b3f8c" strokeWidth="4" />
          <polygon points="104,70 176,70 162,108 118,108" fill="#e0b567" />
          <circle cx="110" cy="54" r="18" fill="#e86a92" />
          <circle cx="140" cy="40" r="22" fill="#8b5fc2" />
          <circle cx="170" cy="54" r="18" fill="#f3c563" />
          <circle cx="128" cy="64" r="14" fill="#fff" />
          <circle cx="152" cy="64" r="14" fill="#f8b6cb" />
          <rect x="108" y="114" width="64" height="22" rx="4" fill="#ffffff" stroke="#e0b567" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}
