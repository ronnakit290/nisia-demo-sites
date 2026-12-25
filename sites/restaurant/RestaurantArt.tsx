import type { DishArtId, GalleryArtId } from "./content";

export function RestaurantHeroArt({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 460 400" width="100%" height="100%" role="img" aria-label={title}>
      <title>{title}</title>
      <defs>
        <radialGradient id="rs-glow" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#e0a526" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#b23a1e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1d1712" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rs-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#587c4b" />
          <stop offset="100%" stopColor="#264023" />
        </linearGradient>
        <linearGradient id="rs-bowl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9b489" />
          <stop offset="100%" stopColor="#8c5432" />
        </linearGradient>
      </defs>
      <rect width="460" height="400" rx="12" fill="#231b15" />
      <circle cx="230" cy="180" r="190" fill="url(#rs-glow)" />
      {/* brass hanging lantern */}
      <line x1="230" y1="0" x2="230" y2="56" stroke="#e0a526" strokeWidth="2.5" />
      <path d="M206 56h48l10 22-10 26h-48l-10-26z" fill="#2d2219" stroke="#e0a526" strokeWidth="2.5" />
      <ellipse cx="230" cy="80" rx="12" ry="16" fill="#f7cb5c" opacity="0.9" />
      {/* fine diamond border frame */}
      <rect x="20" y="20" width="420" height="360" fill="none" stroke="#e0a526" strokeOpacity="0.28" strokeWidth="1" />
      {/* banana leaves */}
      <path d="M50 286C110 210 260 198 410 262C330 330 160 344 50 286Z" fill="url(#rs-leaf)" />
      <path d="M88 292Q228 242 384 266" fill="none" stroke="#7aa367" strokeWidth="2" opacity="0.6" />
      <path d="M120 272l26-26M168 258l28-26M224 252l26-24M276 254l26-22M322 258l22-18" stroke="#1e331b" strokeWidth="1.5" opacity="0.45" />
      {/* ceramic bowl */}
      <ellipse cx="230" cy="264" rx="108" ry="30" fill="#1b140e" opacity="0.55" />
      <path d="M132 232h196c-8 66-42 86-98 86s-90-20-98-86Z" fill="url(#rs-bowl)" stroke="#e0a526" strokeWidth="1.5" />
      <ellipse cx="230" cy="232" rx="98" ry="28" fill="#4f3322" stroke="#e0a526" strokeWidth="1.5" />
      <ellipse cx="230" cy="230" rx="84" ry="22" fill="#8b3b1f" />
      {/* garnish inside */}
      <ellipse cx="204" cy="228" rx="22" ry="9" fill="#d9a441" />
      <ellipse cx="252" cy="232" rx="20" ry="8" fill="#f2d2a2" />
      <circle cx="228" cy="220" r="8" fill="#5e8749" />
      <circle cx="242" cy="218" r="6" fill="#7da962" />
      <path d="M196 218l16-6" stroke="#c83d25" strokeWidth="3.5" strokeLinecap="round" />
      {/* steam curls */}
      <path d="M198 188c-8-14 8-22 0-38" fill="none" stroke="#f8efe2" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M230 180c8-16-8-26 0-42" fill="none" stroke="#f8efe2" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M262 190c-6-12 8-20 0-34" fill="none" stroke="#f8efe2" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
      {/* small spice dishes */}
      <ellipse cx="96" cy="322" rx="34" ry="12" fill="#3a291e" stroke="#e0a526" strokeWidth="1" />
      <ellipse cx="96" cy="320" rx="24" ry="7" fill="#b23a1e" />
      <ellipse cx="364" cy="322" rx="34" ry="12" fill="#3a291e" stroke="#e0a526" strokeWidth="1" />
      <ellipse cx="364" cy="320" rx="24" ry="7" fill="#6b8e4e" />
    </svg>
  );
}

export function DishArt({ art, title }: { art: DishArtId; title: string }) {
  return (
    <svg viewBox="0 0 280 176" width="100%" height="100%" role="img" aria-label={title}>
      <title>{title}</title>
      <rect width="280" height="176" fill="#231b15" />
      <circle cx="140" cy="90" r="64" fill="#32251b" stroke="#e0a526" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="140" cy="90" r="52" fill="#3c2d22" />
      {art === "miang-leaf" && (
        <>
          {[[118, 86], [156, 78], [140, 108]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-20 6C-10-16 14-16 22 4C12 18-10 18-20 6Z" fill="#4f7b42" />
              <circle cx="-4" cy="0" r="5" fill="#e0a526" />
              <circle cx="6" cy="2" r="4" fill="#d9754f" />
            </g>
          ))}
        </>
      )}
      {art === "crispy-herb-roll" && (
        <>
          <rect x="92" y="64" width="76" height="18" rx="9" fill="#c98e46" transform="rotate(-18 130 73)" />
          <rect x="98" y="92" width="76" height="18" rx="9" fill="#d79e55" transform="rotate(14 136 101)" />
          <circle cx="182" cy="112" r="14" fill="#b23a1e" stroke="#e0a526" strokeWidth="1.5" />
        </>
      )}
      {art === "pomelo-salad" && (
        <>
          <circle cx="140" cy="90" r="34" fill="#f3c5b2" opacity="0.22" />
          <circle cx="122" cy="82" r="11" fill="#f5b3a0" />
          <circle cx="152" cy="78" r="12" fill="#f29b82" />
          <circle cx="136" cy="102" r="11" fill="#f7c8b8" />
          <path d="M116 68c16-8 38-6 48 12" fill="none" stroke="#e06f3b" strokeWidth="8" strokeLinecap="round" />
          <circle cx="156" cy="102" r="4" fill="#5e8749" />
        </>
      )}
      {art === "steamed-fish-leaf" && (
        <>
          <ellipse cx="140" cy="92" rx="56" ry="30" fill="#3a6636" />
          <ellipse cx="140" cy="88" rx="40" ry="18" fill="#f1e1c8" />
          <path d="M108 88c20-10 44-10 64 0" fill="none" stroke="#c89a64" strokeWidth="2.5" />
          <circle cx="126" cy="84" r="4" fill="#b23a1e" />
          <circle cx="148" cy="90" r="5" fill="#5b8b49" />
          <circle cx="160" cy="82" r="3" fill="#e0a526" />
        </>
      )}
      {art === "grilled-river-prawn" && (
        <>
          <ellipse cx="140" cy="96" rx="54" ry="26" fill="#335b2f" />
          <path d="M102 84c18-24 52-20 68 6" fill="none" stroke="#d95f2e" strokeWidth="14" strokeLinecap="round" />
          <path d="M108 106c18-16 44-14 58 4" fill="none" stroke="#e67e3e" strokeWidth="12" strokeLinecap="round" />
          <circle cx="176" cy="108" r="10" fill="#4f8b42" stroke="#e0a526" strokeWidth="1.5" />
        </>
      )}
      {art === "pad-thai-heritage" && (
        <>
          <ellipse cx="140" cy="90" rx="44" ry="30" fill="#c98444" />
          <path d="M108 84c20-14 48 16 64-2M110 98c18 12 44-18 62 2" fill="none" stroke="#f0c888" strokeWidth="4" strokeLinecap="round" />
          <path d="M98 78c10-18 28-22 38-8" fill="none" stroke="#e06f3b" strokeWidth="6" strokeLinecap="round" />
          <circle cx="162" cy="76" r="6" fill="#6b964e" />
        </>
      )}
      {art === "green-curry-pot" && (
        <>
          <circle cx="140" cy="90" r="42" fill="#4b3526" stroke="#e0a526" strokeWidth="2" />
          <circle cx="140" cy="90" r="34" fill="#6d8a4b" />
          <circle cx="126" cy="82" r="8" fill="#a2bc78" />
          <circle cx="154" cy="94" r="7" fill="#c6d89e" />
          <circle cx="138" cy="104" r="5" fill="#b23a1e" />
          <circle cx="152" cy="76" r="5" fill="#3a6332" />
        </>
      )}
      {art === "massaman-slow" && (
        <>
          <circle cx="140" cy="90" r="42" fill="#523724" stroke="#e0a526" strokeWidth="2" />
          <circle cx="140" cy="90" r="34" fill="#9c4824" />
          <circle cx="124" cy="86" r="10" fill="#d8a258" />
          <circle cx="156" cy="84" r="9" fill="#c98e46" />
          <circle cx="140" cy="104" r="8" fill="#6c341d" />
        </>
      )}
      {art === "tom-yum-clay" && (
        <>
          <circle cx="140" cy="90" r="42" fill="#473124" stroke="#e0a526" strokeWidth="2" />
          <circle cx="140" cy="90" r="34" fill="#be5527" opacity="0.88" />
          <ellipse cx="128" cy="82" rx="10" ry="6" fill="#f3e0c2" />
          <ellipse cx="156" cy="96" rx="9" ry="5" fill="#6c9a52" />
          <path d="M122 104l34-18" stroke="#f7cb5c" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {art === "mango-sticky" && (
        <>
          <ellipse cx="124" cy="94" rx="26" ry="20" fill="#f7f0e2" />
          <path d="M142 66c28-4 36 44 6 52-18 4-24-48-6-52Z" fill="#f2b830" />
          <path d="M148 72l8 36M138 92l24-8" stroke="#d4931a" strokeWidth="1.5" />
          <circle cx="120" cy="84" r="4" fill="#e0a526" opacity="0.7" />
        </>
      )}
      {art === "coconut-pudding" && (
        <>
          {[[120, 76], [160, 76], [120, 108], [160, 108]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r="16" fill="#4c382a" stroke="#e0a526" strokeWidth="1.2" />
              <circle r="11" fill="#70a362" />
              <circle r="7" fill="#faf3e3" />
            </g>
          ))}
        </>
      )}
      {art === "butterfly-tea" && (
        <>
          <rect x="118" y="48" width="44" height="82" rx="8" fill="#3a4c9e" stroke="#e0a526" strokeWidth="2" />
          <rect x="122" y="54" width="36" height="24" rx="4" fill="#7a57b5" opacity="0.7" />
          <circle cx="140" cy="52" r="10" fill="#d9c64b" />
          <line x1="150" y1="30" x2="136" y2="96" stroke="#f2e4ce" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export function GalleryArt({ art, title }: { art: GalleryArtId; title: string }) {
  return (
    <svg viewBox="0 0 360 240" width="100%" height="100%" role="img" aria-label={title}>
      <title>{title}</title>
      {art === "dining-lanterns" && (
        <>
          <rect width="360" height="240" fill="#1b140f" />
          <rect x="0" y="150" width="360" height="90" fill="#2c2017" />
          {[90, 180, 270].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2={48 + i * 8} stroke="#e0a526" strokeWidth="2" />
              <circle cx={x} cy={70 + i * 8} r="28" fill="#e0a526" opacity="0.22" />
              <rect x={x - 16} y={48 + i * 8} width="32" height="44" rx="10" fill="#f7c858" opacity="0.88" stroke="#b23a1e" strokeWidth="2" />
            </g>
          ))}
          <rect x="52" y="170" width="256" height="16" rx="4" fill="#4f3624" stroke="#e0a526" strokeOpacity="0.5" />
          <rect x="110" y="186" width="12" height="46" fill="#3a281c" />
          <rect x="238" y="186" width="12" height="46" fill="#3a281c" />
        </>
      )}
      {art === "banana-leaf-fish" && (
        <>
          <rect width="360" height="240" fill="#241b14" />
          <path d="M36 140C100 62 250 58 326 122C260 198 118 206 36 140Z" fill="#3d6b38" />
          <ellipse cx="180" cy="126" rx="88" ry="34" fill="#f4e6d0" />
          <path d="M110 126c40-20 100-20 140 0" fill="none" stroke="#c5935f" strokeWidth="4" />
          <circle cx="152" cy="116" r="6" fill="#b23a1e" />
          <circle cx="198" cy="128" r="8" fill="#5e8d4d" />
          <circle cx="216" cy="112" r="5" fill="#e0a526" />
        </>
      )}
      {art === "green-curry-table" && (
        <>
          <rect width="360" height="240" fill="#221912" />
          <circle cx="132" cy="126" r="68" fill="#493324" stroke="#e0a526" strokeWidth="2.5" />
          <circle cx="132" cy="126" r="54" fill="#6f8d4e" />
          <circle cx="110" cy="112" r="14" fill="#a8c27c" />
          <circle cx="152" cy="134" r="12" fill="#d0dfa8" />
          <circle cx="136" cy="148" r="8" fill="#b23a1e" />
          <circle cx="264" cy="132" r="46" fill="#3e2c20" stroke="#e0a526" strokeWidth="1.5" />
          <circle cx="264" cy="132" r="36" fill="#f8efe2" />
        </>
      )}
      {art === "herb-mortar" && (
        <>
          <rect width="360" height="240" fill="#292019" />
          <path d="M108 110h124c-10 72-32 92-62 92s-52-20-62-92Z" fill="#5f5852" />
          <ellipse cx="170" cy="110" rx="62" ry="18" fill="#776f68" />
          <ellipse cx="170" cy="110" rx="46" ry="12" fill="#b23a1e" />
          <line x1="184" y1="106" x2="246" y2="38" stroke="#857d76" strokeWidth="18" strokeLinecap="round" />
          <ellipse cx="86" cy="184" rx="34" ry="10" fill="#4f7c42" transform="rotate(-24 86 184)" />
          <ellipse cx="276" cy="176" rx="38" ry="11" fill="#6d9656" transform="rotate(18 276 176)" />
        </>
      )}
      {art === "courtyard-garden" && (
        <>
          <rect width="360" height="240" fill="#182019" />
          <rect x="0" y="158" width="360" height="82" fill="#292017" />
          <path d="M40 160Q90 40 160 120" fill="#386435" />
          <path d="M320 160Q270 30 200 122" fill="#2e562c" />
          <circle cx="180" cy="70" r="24" fill="#e0a526" opacity="0.28" />
          <circle cx="180" cy="70" r="10" fill="#f7cf62" />
          <rect x="116" y="168" width="128" height="14" rx="4" fill="#5b3e28" />
        </>
      )}
      {art === "mango-dessert" && (
        <>
          <rect width="360" height="240" fill="#241c16" />
          <ellipse cx="180" cy="132" rx="116" ry="62" fill="#36281e" stroke="#e0a526" strokeWidth="1.5" />
          <ellipse cx="144" cy="132" rx="46" ry="32" fill="#faf1e1" />
          <path d="M188 84c52-8 66 78 12 92-32 8-44-84-12-92Z" fill="#f2b830" />
          <path d="M196 96l16 62M178 130l46-14" stroke="#cf8e1a" strokeWidth="2.5" />
        </>
      )}
      {art === "claypot-prawns" && (
        <>
          <rect width="360" height="240" fill="#211812" />
          <ellipse cx="180" cy="132" rx="118" ry="54" fill="#345c30" />
          <path d="M106 116c32-44 96-38 128 10" fill="none" stroke="#d95f2e" strokeWidth="22" strokeLinecap="round" />
          <path d="M118 152c30-28 84-26 114 8" fill="none" stroke="#e88242" strokeWidth="18" strokeLinecap="round" />
          <circle cx="256" cy="152" r="18" fill="#4f8b42" stroke="#e0a526" strokeWidth="2" />
        </>
      )}
      {art === "evening-tea" && (
        <>
          <rect width="360" height="240" fill="#1e1714" />
          <path d="M92 98h78v64a34 34 0 0 1-39 34 34 34 0 0 1-39-34Z" fill="#4c392d" stroke="#e0a526" strokeWidth="2" />
          <path d="M170 118l44 12" stroke="#4a63b5" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="242" cy="156" rx="34" ry="14" fill="#3e2e24" stroke="#e0a526" strokeWidth="1.5" />
          <ellipse cx="242" cy="154" rx="26" ry="9" fill="#3a4fa8" />
          <circle cx="242" cy="154" r="6" fill="#7055b3" />
        </>
      )}
    </svg>
  );
}

export function ContactMapArt({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 560 300" width="100%" height="100%" role="img" aria-label={title}>
      <title>{title}</title>
      <rect width="560" height="300" rx="12" fill="#231c16" />
      {/* river */}
      <path d="M0 220C140 190 280 265 420 225C490 205 530 195 560 190V300H0Z" fill="#1f3b44" opacity="0.85" />
      {/* roads */}
      <path d="M0 110H560" stroke="#473a2f" strokeWidth="24" />
      <path d="M0 110H560" stroke="#c3b3a0" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="10 10" />
      <path d="M220 0V215" stroke="#473a2f" strokeWidth="20" />
      <path d="M390 0V220" stroke="#3c3027" strokeWidth="14" />
      {/* garden block */}
      <rect x="242" y="34" width="128" height="54" rx="8" fill="#2e4d2e" />
      {/* transit station */}
      <rect x="86" y="72" width="44" height="22" rx="6" fill="#e0a526" />
      <text x="108" y="88" textAnchor="middle" fill="#1d1712" fontSize="11" fontWeight="700">MRT*</text>
      {/* restaurant pin */}
      <circle cx="288" cy="146" r="24" fill="#b23a1e" fillOpacity="0.28" />
      <circle cx="288" cy="146" r="12" fill="#b23a1e" stroke="#f8efe2" strokeWidth="3" />
      {/* parking box */}
      <rect x="318" y="134" width="38" height="24" rx="4" fill="#3a2f26" stroke="#e0a526" strokeWidth="1.5" />
      <text x="337" y="151" textAnchor="middle" fill="#f8efe2" fontSize="12" fontWeight="700">P</text>
      {/* compass mark */}
      <circle cx="516" cy="44" r="18" fill="#2a211a" stroke="#e0a526" strokeOpacity="0.5" />
      <text x="516" y="49" textAnchor="middle" fill="#e0a526" fontSize="12" fontWeight="700">N</text>
    </svg>
  );
}
