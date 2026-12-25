import * as stylex from "@stylexjs/stylex";

export function ClinicHeroArt({ title }: { title: string }) {
  return (
    <div {...stylex.props(s.archFrame)}>
      <svg viewBox="0 0 360 430" role="img" aria-label={title} {...stylex.props(s.heroSvg)}>
        <title>{title}</title>
        <defs>
          <linearGradient id="cl-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5dfd6" />
            <stop offset="55%" stopColor="#fdf7f5" />
            <stop offset="100%" stopColor="#edd0c7" />
          </linearGradient>
          <radialGradient id="cl-sun" cx="50%" cy="38%" r="42%">
            <stop offset="0%" stopColor="#e9b7a6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e9b7a6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="430" fill="url(#cl-bg)" />
        <circle cx="180" cy="175" r="130" fill="url(#cl-sun)" />
        {/* Soft concentric arches */}
        <path d="M55 430 V200 A125 125 0 0 1 305 200 V430" fill="none" stroke="#9c4a5f" strokeWidth="1.2" opacity="0.35" />
        <path d="M88 430 V210 A92 92 0 0 1 272 210 V430" fill="rgba(255,255,255,0.58)" stroke="#9c4a5f" strokeWidth="1.2" opacity="0.6" />
        {/* Botanical stem & soft leaves */}
        <path d="M180 390 Q176 285 186 185 Q192 140 178 102" fill="none" stroke="#9c4a5f" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M181 300 C138 292 118 256 130 228 C160 242 178 268 181 300 Z" fill="#e9b7a6" opacity="0.88" />
        <path d="M183 272 C226 262 246 226 232 198 C202 214 185 240 183 272 Z" fill="#9c4a5f" opacity="0.72" />
        <path d="M184 218 C148 208 134 182 144 158 C168 172 182 194 184 218 Z" fill="#c97e8e" opacity="0.72" />
        <path d="M185 186 C214 176 228 152 218 132 C196 144 185 162 185 186 Z" fill="#e9b7a6" />
        {/* Delicate dew circles */}
        <circle cx="116" cy="148" r="7" fill="#ffffff" opacity="0.85" />
        <circle cx="246" cy="126" r="10" fill="#ffffff" opacity="0.7" />
        <circle cx="236" cy="322" r="5" fill="#9c4a5f" opacity="0.35" />
        <path d="M122 390 Q180 356 238 390" fill="none" stroke="#9c4a5f" strokeWidth="1.5" opacity="0.45" />
      </svg>
    </div>
  );
}

export function ServiceIcon({ kind, title }: { kind: string; title: string }) {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" role="img" aria-label={title} {...stylex.props(s.icon)}>
      <title>{title}</title>
      <circle cx="22" cy="22" r="21" fill="#f7e7e2" stroke="#e9b7a6" strokeWidth="1" />
      {kind === "drop" && <path d="M22 11 C17 19 14 23 14 27 A8 8 0 0 0 30 27 C30 23 27 19 22 11 Z" fill="none" stroke="#9c4a5f" strokeWidth="2" />}
      {kind === "lotus" && <path d="M22 12 C18 19 18 25 22 30 C26 25 26 19 22 12 Z M12 22 C16 20 20 24 22 30 C16 29 12 26 12 22 Z M32 22 C28 20 24 24 22 30 C28 29 32 26 32 22 Z" fill="none" stroke="#9c4a5f" strokeWidth="1.8" />}
      {kind === "sun" && <><circle cx="22" cy="22" r="5.5" fill="none" stroke="#9c4a5f" strokeWidth="2" /><path d="M22 11 V14 M22 30 V33 M11 22 H14 M30 22 H33 M14.5 14.5 L16.5 16.5 M27.5 27.5 L29.5 29.5 M29.5 14.5 L27.5 16.5 M16.5 27.5 L14.5 29.5" stroke="#9c4a5f" strokeWidth="1.8" strokeLinecap="round" /></>}
      {kind === "wave" && <path d="M11 20 Q16.5 14 22 20 T33 20 M11 27 Q16.5 21 22 27 T33 27" fill="none" stroke="#9c4a5f" strokeWidth="2" strokeLinecap="round" />}
      {kind === "leaf" && <path d="M14 30 C14 18 22 12 31 12 C31 21 25 30 14 30 Z M14 30 L25 19" fill="none" stroke="#9c4a5f" strokeWidth="1.9" strokeLinecap="round" />}
      {kind === "spark" && <path d="M22 10 L24.5 19.5 L34 22 L24.5 24.5 L22 34 L19.5 24.5 L10 22 L19.5 19.5 Z" fill="none" stroke="#9c4a5f" strokeWidth="1.8" strokeLinejoin="round" />}
    </svg>
  );
}

export function DoctorAvatar({ accent, title, variant }: { accent: string; title: string; variant: number }) {
  return (
    <div {...stylex.props(s.avatarArch)}>
      <svg viewBox="0 0 120 140" role="img" aria-label={title} {...stylex.props(s.avatarSvg)}>
        <title>{title}</title>
        <rect width="120" height="140" fill="#f7e7e2" />
        <circle cx="60" cy="48" r="21" fill="#fdf7f5" stroke={accent} strokeWidth="2.5" />
        {variant === 0 && <path d="M39 48 C39 27 81 27 81 48 C81 39 72 34 60 34 C48 34 39 39 39 48 Z" fill={accent} opacity="0.72" />}
        {variant === 1 && <path d="M38 44 Q60 20 82 44 L78 36 Q60 26 42 36 Z" fill={accent} opacity="0.82" />}
        {variant === 2 && <path d="M36 52 C36 25 84 25 84 52 C80 42 73 35 60 35 C47 35 40 42 36 52 Z M80 46 Q90 60 80 74" fill={accent} opacity="0.65" />}
        {/* Coat shoulders */}
        <path d="M22 140 C22 102 38 86 60 86 C82 86 98 102 98 140 Z" fill="#ffffff" stroke={accent} strokeWidth="2" />
        <path d="M48 87 L60 112 L72 87" fill="none" stroke={accent} strokeWidth="2" />
        <circle cx="60" cy="118" r="3" fill="#e9b7a6" />
      </svg>
    </div>
  );
}

const s = stylex.create({
  archFrame: {
    width: "100%",
    maxWidth: 360,
    marginInline: "auto",
    overflow: "hidden",
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    boxShadow: "0 20px 50px rgba(156,74,95,0.12)",
  },
  heroSvg: { width: "100%", height: "auto", display: "block" },
  icon: { flexShrink: 0, display: "block" },
  avatarArch: {
    width: 108,
    overflow: "hidden",
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    marginInline: "auto",
  },
  avatarSvg: { width: "100%", height: "auto", display: "block" },
});
