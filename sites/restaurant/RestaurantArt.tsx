import type { DishArtId, GalleryArtId } from "./content";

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
