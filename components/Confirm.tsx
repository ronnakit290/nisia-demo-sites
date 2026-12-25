"use client";
import * as stylex from "@stylexjs/stylex";
import { useSyncExternalStore } from "react";
import { l, type Lang } from "@/lib/i18n";
import { closeDialog, Dialog, openDialog } from "./Dialog";
import { animate } from "./motion";
import { toast } from "./Toast";

export type Ask = {
  title: string; body?: React.ReactNode; ok?: string; danger?: boolean; run: () => void;
  /** Toast shown after confirming. */
  done?: string;
  /** Dialog to return to afterwards. */
  back?: string;
};

const EVENT = "demo:ask";
let current: Ask | null = null;
const subscribe = (cb: () => void) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); };

/** Ask before an action runs. */
export function ask(next: Ask) {
  current = next;
  window.dispatchEvent(new Event(EVENT));
  openDialog("confirm");
}

const T = { ok: l("ยืนยัน", "Confirm", "确认"), cancel: l("ยกเลิก", "Cancel", "取消"), done: l("บันทึกแล้ว", "Saved", "已保存") };

export function ConfirmHost({ lang }: { lang: Lang }) {
  const a = useSyncExternalStore(subscribe, () => current, () => null);
  const leave = () => (a?.back ? openDialog(a.back) : closeDialog());
  const yes = () => {
    if (!a) return;
    leave();
    // Let the dialog leave first, so the change itself can be seen.
    setTimeout(() => { animate(a.run); toast(a.done ?? T.done[lang]); }, 230);
  };
  return (
    <Dialog dialogKey="confirm" lang={lang} title={a?.title ?? ""}>
      {a?.body && <div {...stylex.props(s.body)}>{a.body}</div>}
      <div {...stylex.props(s.actions)}>
        <button type="button" onClick={leave} {...stylex.props(s.btn)}>{T.cancel[lang]}</button>
        <button type="button" data-confirm data-confirm-delete={a?.danger || undefined} onClick={yes} {...stylex.props(s.btn, s.on, a?.danger && s.danger)}>{a?.ok ?? T.ok[lang]}</button>
      </div>
    </Dialog>
  );
}

const s = stylex.create({
  body: { display: "grid", gap: 6, overflowWrap: "anywhere" },
  actions: { display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 10 },
  btn: { minHeight: 44, paddingInline: 18, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", fontWeight: 600, transform: { default: "none", ":active": "scale(0.96)" }, transition: "transform 150ms" },
  on: { backgroundColor: "var(--brand)", borderColor: "var(--brand)", color: "var(--brandInk)" },
  danger: { backgroundColor: "#c62828", borderColor: "#c62828", color: "#fff" },
});
