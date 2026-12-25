import * as stylex from "@stylexjs/stylex";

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
