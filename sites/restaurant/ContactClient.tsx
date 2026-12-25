"use client";
import { CircleCheck } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { FormDialog, openDialog } from "@/components/Dialog";
import { DateTimeField, TextField } from "@/components/fields";
import { Button } from "@/components/ui";
import { DEFAULT_FORMAT, formatDateTime } from "@/lib/datetime";
import type { Lang } from "@/lib/i18n";
import { REST_COPY } from "./content";

const CONTACT_DIALOG = "restaurant-contact-form";

export function ContactClient({ lang }: { lang: Lang }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [prefDate, setPrefDate] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const missing = !name.trim() || !phone.trim() || !msg.trim();

  return (
    <div {...stylex.props(s.wrap)}>
      <Button onClick={() => openDialog(CONTACT_DIALOG)}>
        {REST_COPY.inquiryBtn[lang]}
      </Button>
      {sent && (
        <p role="status" {...stylex.props(s.ok)}>
          <CircleCheck size={18} aria-hidden /> {REST_COPY.inquirySaved[lang]}
        </p>
      )}
      <FormDialog
        dialogKey={CONTACT_DIALOG}
        lang={lang}
        title={REST_COPY.inquiryDialogTitle[lang]}
        missing={missing}
        onConfirm={() => setSent(true)}
        summary={[
          [REST_COPY.fieldGuestName[lang], name],
          [REST_COPY.fieldPhone[lang], phone],
          [REST_COPY.prefDateLabel[lang], prefDate ? formatDateTime(prefDate, DEFAULT_FORMAT.date[lang]) : "-"],
          [REST_COPY.inquiryMsgLabel[lang], msg],
        ]}
      >
        <TextField label={REST_COPY.fieldGuestName[lang]} value={name} onChange={setName} required />
        <TextField label={REST_COPY.fieldPhone[lang]} value={phone} onChange={setPhone} inputMode="tel" placeholder="02-000-0000" required />
        <DateTimeField lang={lang} label={REST_COPY.prefDateLabel[lang]} type="date" value={prefDate} onChange={setPrefDate} />
        <TextField label={REST_COPY.inquiryMsgLabel[lang]} value={msg} onChange={setMsg} multiline required />
      </FormDialog>
    </div>
  );
}

const s = stylex.create({
  wrap: { display: "grid", gap: 12, justifyItems: "start" },
  ok: { padding: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)", backgroundColor: "#2d241b", fontSize: 14 },
});
