import * as stylex from "@stylexjs/stylex";

/** Server-safe layout primitives. Colors come from the CSS variables set by SiteShell. */
export function Section({ id, title, lead, children }: { id?: string; title?: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} {...stylex.props(s.section)}>
      <div {...stylex.props(s.wrap)}>
        {title && <h2 {...stylex.props(s.title)}>{title}</h2>}
        {lead && <p {...stylex.props(s.lead)}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function Grid({ min = 260, children }: { min?: number; children: React.ReactNode }) {
  return <div {...stylex.props(s.grid(`repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))`))}>{children}</div>;
}

export function Card({ children }: { children: React.ReactNode }) {
  return <article className={`reveal ${stylex.props(s.card).className ?? ""}`}>{children}</article>;
}

export const buttonStyles = stylex.create({
  base: {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 44, paddingInline: 20,
    borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--brand)", fontWeight: 600,
    transform: { default: "none", ":hover": "translateY(-2px)", ":active": "translateY(0)" },
    transition: "transform 160ms, box-shadow 160ms",
    boxShadow: { default: "none", ":hover": "0 8px 20px rgba(0,0,0,0.18)" },
  },
  primary: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  ghost: { backgroundColor: "transparent", color: "var(--ink)" },
  disabled: { opacity: 0.5, cursor: "not-allowed" },
});

export function Button({ variant = "primary", ...props }: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style"> & { variant?: "primary" | "ghost" }) {
  return <button type="button" {...props} {...stylex.props(buttonStyles.base, buttonStyles[variant], props.disabled && buttonStyles.disabled)} />;
}

export function LinkButton({ variant = "primary", ...props }: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & { variant?: "primary" | "ghost" }) {
  return <a {...props} {...stylex.props(buttonStyles.base, buttonStyles[variant])} />;
}

const s = stylex.create({
  section: { paddingBlock: { default: 72, "@media (max-width: 700px)": 48 }, paddingInline: 20 },
  wrap: { maxWidth: 1120, marginInline: "auto" },
  title: { fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", marginBottom: 8 },
  lead: { color: "var(--muted)", marginBottom: 28, maxWidth: 640 },
  grid: (cols: string) => ({ display: "grid", gap: 20, gridTemplateColumns: cols }),
  card: { backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", borderRadius: 18, padding: 20, display: "flex", flexDirection: "column", gap: 10 },
});
