"use client";
import { CircleCheck, X } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { l, type Lang } from "@/lib/i18n";
import { useExit } from "./motion";
import { Button } from "./ui";

const EVENT = "demo:dialog";
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => { window.removeEventListener("popstate", cb); window.removeEventListener(EVENT, cb); };
};
const read = () => new URLSearchParams(window.location.search).get("dialog");

function write(key: string | null, mode: "push" | "replace") {
  const url = new URL(window.location.href);
  if (key) url.searchParams.set("dialog", key); else url.searchParams.delete("dialog");
  window.history[mode === "push" ? "pushState" : "replaceState"](window.history.state, "", url);
  window.dispatchEvent(new Event(EVENT));
}
/** The control that opened the first dialog; focus returns to it when the last one closes. */
let opener: HTMLElement | null = null;
export function openDialog(key: string) {
  const now = read();
  if (!now) opener = document.activeElement as HTMLElement | null;
  write(key, now ? "replace" : "push");
}
export const closeDialog = () => write(null, "replace");
export const useDialogKey = () => useSyncExternalStore(subscribe, read, () => null);

const T = {
  close: l("ปิด", "Close", "关闭"), fill: l("กรอกข้อมูล", "Details", "填写信息"), review: l("สรุปข้อมูล", "Summary", "确认信息"),
  next: l("ถัดไป", "Next", "下一步"), back: l("แก้ไข", "Edit", "返回修改"), confirm: l("ยืนยัน", "Confirm", "确认提交"),
  required: l("กรุณากรอกช่องที่มี * ให้ครบ", "Please complete the fields marked *", "请填写带 * 的必填项"),
  done: l("รับคำขอแล้ว (ตัวอย่าง ไม่ได้ส่งข้อมูลจริง)", "Request received (demo: nothing was sent)", "已收到申请（示例，未实际发送）"),
};

/**
 * Central dialog. Opens when the URL has ?dialog=<dialogKey>. A native modal dialog, so focus stays inside.
 * Centred on desktop, bottom sheet on phones; `drawer` slides in from the left.
 */
export function Dialog({ dialogKey, lang, title, children, drawer, head, footer }: {
  dialogKey: string; lang: Lang; title: string; children: React.ReactNode; drawer?: boolean; head?: React.ReactNode; footer?: React.ReactNode;
}) {
  const open = useDialogKey() === dialogKey;
  const { mounted, leaving } = useExit(open, 220);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !open || el.open) return;
    el.showModal();
    // Start typing straight away with a mouse; on touch screens the keyboard would cover the sheet.
    if (window.matchMedia("(pointer: fine)").matches) el.querySelector<HTMLElement>("[data-body] input:not([type=file]):not([role=combobox]), [data-body] textarea")?.focus();
  }, [open]);
  useEffect(() => {
    const el = ref.current;
    if (!el || mounted || !el.open) return;
    el.close();
    if (!read() && opener?.isConnected) opener.focus({ preventScroll: true });
  }, [mounted]);
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); closeDialog(); }} onClose={() => { if (read() === dialogKey) closeDialog(); }} onClick={(e) => { if (e.target === ref.current) closeDialog(); }}
      {...stylex.props(s.dialog, drawer && s.drawer, leaving && s.leaving, leaving && drawer && s.drawerLeaving)}>
      {mounted && (
        <div {...stylex.props(s.inner, drawer && s.innerDrawer)}>
          {!drawer && <span aria-hidden {...stylex.props(s.grip)} />}
          <div {...stylex.props(s.head)}>
            {head ?? <h2 {...stylex.props(s.title)}>{title}</h2>}
            <button type="button" data-close aria-label={T.close[lang]} onClick={closeDialog} {...stylex.props(s.x)}><X size={18} aria-hidden /></button>
          </div>
          <div data-body {...stylex.props(s.body)}>{children}</div>
          {footer && <div {...stylex.props(s.foot)}>{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

/**
 * Dialog that accepts data: "Details" tab, then "Summary" tab, then confirm.
 * `missing` true blocks moving on. `onConfirm` runs once on confirm.
 */
export function FormDialog({ dialogKey, lang, title, missing, summary, done, onConfirm, children }: {
  dialogKey: string; lang: Lang; title: string; missing: boolean; summary: [string, React.ReactNode][]; done?: string; onConfirm?: () => void; children: React.ReactNode;
}) {
  return (
    <Dialog dialogKey={dialogKey} lang={lang} title={title}>
      <Steps lang={lang} missing={missing} summary={summary} done={done} onConfirm={onConfirm}>{children}</Steps>
    </Dialog>
  );
}

function Steps({ lang, missing, summary, done, onConfirm, children }: { lang: Lang; missing: boolean; summary: [string, React.ReactNode][]; done?: string; onConfirm?: () => void; children: React.ReactNode }) {
  const [step, setStep] = useState<"fill" | "review" | "done">("fill");
  const [warn, setWarn] = useState(false);
  const go = () => { if (missing) setWarn(true); else { setWarn(false); setStep("review"); } };
  if (step === "done") return (
    <>
      <p role="status" {...stylex.props(s.done)}><CircleCheck size={20} aria-hidden /> {done ?? T.done[lang]}</p>
      <Button onClick={closeDialog}>{T.close[lang]}</Button>
    </>
  );
  return (
    <>
      <div role="tablist" {...stylex.props(s.tabs)}>
        <span aria-hidden {...stylex.props(s.ink(step === "fill" ? "translateX(0%)" : "translateX(100%)"))} />
        <button type="button" role="tab" aria-selected={step === "fill"} onClick={() => setStep("fill")} {...stylex.props(s.tab)}>1. {T.fill[lang]}</button>
        <button type="button" role="tab" aria-selected={step === "review"} onClick={go} {...stylex.props(s.tab)}>2. {T.review[lang]}</button>
      </div>
      {step === "fill" ? (
        <>
          <div {...stylex.props(s.fields)}>{children}</div>
          {warn && missing && <p role="alert" {...stylex.props(s.warn)}>{T.required[lang]}</p>}
          <Button onClick={go}>{T.next[lang]}</Button>
        </>
      ) : (
        <>
          <dl {...stylex.props(s.list)}>
            {summary.map(([k, v]) => (
              <div key={k} {...stylex.props(s.row)}><dt {...stylex.props(s.dt)}>{k}</dt><dd {...stylex.props(s.dd)}>{v || "-"}</dd></div>
            ))}
          </dl>
          <div {...stylex.props(s.actions)}>
            <Button variant="ghost" onClick={() => setStep("fill")}>{T.back[lang]}</Button>
            <Button onClick={() => { onConfirm?.(); setStep("done"); }}>{T.confirm[lang]}</Button>
          </div>
        </>
      )}
    </>
  );
}

const phone = "@media (max-width: 600px)";
const popIn = stylex.keyframes({ from: { opacity: 0, transform: "scale(0.94) translateY(12px)" }, to: { opacity: 1, transform: "none" } });
const popOut = stylex.keyframes({ to: { opacity: 0, transform: "scale(0.95) translateY(10px)" } });
const sheetIn = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } });
const sheetOut = stylex.keyframes({ to: { transform: "translateY(100%)" } });
const slideIn = stylex.keyframes({ from: { transform: "translateX(-100%)" }, to: { transform: "none" } });
const slideOut = stylex.keyframes({ to: { transform: "translateX(-100%)" } });
const fadeIn = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
const fadeOut = stylex.keyframes({ to: { opacity: 0 } });
const s = stylex.create({
  dialog: {
    width: { default: "min(480px, 92vw)", [phone]: "100%" }, maxWidth: { default: "92vw", [phone]: "100%" }, maxHeight: { default: "86dvh", [phone]: "90dvh" }, padding: 0, overflow: "hidden", borderWidth: 0,
    borderRadius: { default: 22, [phone]: "20px 20px 0 0" }, marginBottom: { default: "auto", [phone]: 0 }, backgroundColor: "var(--surface)", color: "var(--ink)",
    animationName: { default: popIn, [phone]: sheetIn }, animationDuration: { default: "300ms", [phone]: "350ms" }, animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)",
    "::backdrop": { backgroundColor: "rgba(10,12,20,0.55)", backdropFilter: "blur(3px)", animationName: fadeIn, animationDuration: "250ms" },
  },
  leaving: {
    animationName: { default: popOut, [phone]: sheetOut }, animationDuration: "220ms", animationTimingFunction: "ease-in", animationFillMode: "forwards",
    "::backdrop": { animationName: fadeOut, animationDuration: "220ms", animationFillMode: "forwards" },
  },
  drawer: { position: "fixed", insetBlock: 0, left: 0, right: "auto", margin: 0, width: "min(300px, 84vw)", maxWidth: "84vw", height: "100dvh", maxHeight: "100dvh", borderRadius: 0, animationName: slideIn, animationDuration: "350ms" },
  drawerLeaving: { animationName: slideOut, animationDuration: "220ms" },
  inner: { display: "flex", flexDirection: "column", maxHeight: { default: "86dvh", [phone]: "90dvh" } },
  innerDrawer: { height: "100%", maxHeight: "100%" },
  grip: { display: { default: "none", [phone]: "block" }, width: 40, height: 4, flexShrink: 0, borderRadius: 99, marginTop: 8, marginInline: "auto", backgroundColor: "var(--line)" },
  head: { display: "flex", flexShrink: 0, justifyContent: "space-between", alignItems: "center", gap: 12, paddingTop: { default: 16, [phone]: 6 }, paddingBottom: 10, paddingInline: 20 },
  body: { display: "flex", flexDirection: "column", gap: 14, flex: "1 1 auto", minHeight: 0, overflowY: "auto", overscrollBehavior: "contain", paddingTop: 4, paddingBottom: "calc(20px + env(safe-area-inset-bottom, 0px))", paddingInline: 20 },
  foot: { display: "flex", flexDirection: "column", gap: 8, flexShrink: 0, padding: 14, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)" },
  title: { fontSize: "1.25rem" },
  x: { width: 40, height: 40, flexShrink: 0, borderRadius: 99, borderWidth: 0, backgroundColor: "transparent" },
  tabs: { position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  tab: { paddingBlock: 10, borderWidth: 0, backgroundColor: "transparent", fontWeight: 600 },
  ink: (transform: string) => ({ position: "absolute", bottom: -1, left: 0, width: "50%", height: 3, backgroundColor: "var(--brand)", transform, transition: "transform 300ms" }),
  fields: { display: "grid", gap: 12 },
  warn: { color: "#e5484d", fontSize: 14 },
  list: { margin: 0, display: "grid", gap: 8 },
  row: { display: "flex", justifyContent: "space-between", gap: 16, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)", paddingBottom: 6 },
  dt: { color: "var(--muted)" },
  dd: { margin: 0, textAlign: "end", fontWeight: 600, overflowWrap: "anywhere", whiteSpace: "pre-wrap" },
  actions: { display: "flex", gap: 10, justifyContent: "flex-end" },
  done: { fontSize: "1.1rem", paddingBlock: 20, textAlign: "center" },
});
