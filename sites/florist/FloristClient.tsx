"use client";
import { CalendarDays, Check, Eye, MessageCircle } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useMemo, useState } from "react";
import { Calendar } from "@/components/Calendar";
import { Dialog, FormDialog, openDialog } from "@/components/Dialog";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { Button, Grid } from "@/components/ui";
import { DEFAULT_FORMAT, addDays, formatDateTime, parseISODate, toISODate } from "@/lib/datetime";
import { money, type Lang } from "@/lib/i18n";
import {
  FLORIST_CATEGORIES,
  FLORIST_COPY,
  FLORIST_PRODUCTS,
  FLORIST_SLOTS,
  type FloristCategory,
  type FloristProduct,
} from "./content";
import { Photo } from "@/components/Photo";
import { itemImage } from "@/lib/dash/assets";
import { Tip } from "@/components/dash/widgets";

type DemoOrder = {
  id: string;
  productId: string;
  productName: string;
  price: number;
  ribbon: string;
  dateTime: string;
  location: string;
  sender: string;
  phone: string;
  note: string;
  message: string;
  createdAt: string;
};

const STORAGE_KEY = "nisia-demo-florist-orders";
const ORDER_DIALOG = "florist-line-order";
const DETAIL_DIALOG = "florist-product-detail";

function dayCapacity(iso: string, today: string): "closed" | "full" | "few" | "open" {
  const dow = parseISODate(iso).getDay();
  if (dow === 1) return "closed";
  if (!today) return "open";
  const seed = Number(iso.replaceAll("-", "")) % 11;
  if (iso === addDays(today, 3) || seed === 0) return "full";
  if (iso === addDays(today, 1) || seed === 4 || seed === 8) return "few";
  return "open";
}

function buildLineMessage(
  lang: Lang,
  product: FloristProduct | undefined,
  ribbon: string,
  dateTime: string,
  location: string,
  sender: string,
  phone: string,
  note: string,
): string {
  const lines = [
    FLORIST_COPY.msgHeader[lang],
    `${FLORIST_COPY.msgProduct[lang]}: ${product ? product.name[lang] : "-"}`,
    `${FLORIST_COPY.msgPrice[lang]}: ${product ? money(product.price, lang) : "-"}`,
    `${FLORIST_COPY.msgRibbon[lang]}: ${ribbon || "-"}`,
    `${FLORIST_COPY.msgWhen[lang]}: ${dateTime ? formatDateTime(dateTime, DEFAULT_FORMAT.datetime[lang]) : "-"}`,
    `${FLORIST_COPY.msgWhere[lang]}: ${location || "-"}`,
    `${FLORIST_COPY.msgFrom[lang]}: ${sender || "-"}`,
  ];
  if (phone.trim()) lines.push(`${FLORIST_COPY.msgTel[lang]}: ${phone.trim()}`);
  if (note.trim()) lines.push(`${FLORIST_COPY.msgNote[lang]}: ${note.trim()}`);
  return lines.join("\n");
}

export function FloristHeroCta({ lang }: { lang: Lang }) {
  return (
    <div {...stylex.props(s.heroCtas)}>
      <Button onClick={() => openDialog(ORDER_DIALOG)}>
        <MessageCircle size={18} aria-hidden />
        {FLORIST_COPY.ctaOrder[lang]}
      </Button>
      <a href="#schedule" {...stylex.props(s.ghostAnchor)}>
        <CalendarDays size={18} aria-hidden />
        {FLORIST_COPY.ctaSchedule[lang]}
      </a>
    </div>
  );
}

export function FloristCatalogue({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<FloristCategory>("all");
  const [q, setQ] = useState("");
  const [detail, setDetail] = useState<FloristProduct>(FLORIST_PRODUCTS[0]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FLORIST_PRODUCTS.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!query) return true;
      return (
        p.name[lang].toLowerCase().includes(query) ||
        p.short[lang].toLowerCase().includes(query) ||
        p.flowers[lang].toLowerCase().includes(query)
      );
    });
  }, [cat, q, lang]);

  const startOrder = (productId: string) => {
    window.dispatchEvent(new CustomEvent("florist:select-product", { detail: { productId } }));
    openDialog(ORDER_DIALOG);
  };

  const openDetails = (p: FloristProduct) => {
    setDetail(p);
    openDialog(DETAIL_DIALOG);
  };

  return (
    <div {...stylex.props(s.stack)}>
      <div {...stylex.props(s.toolbar)}>
        <div role="tablist" aria-label={FLORIST_COPY.filterLabel[lang]} {...stylex.props(s.pills)}>
          {FLORIST_CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c.id)}
                {...stylex.props(s.pill, active && s.pillOn)}
              >
                {c.label[lang]}
              </button>
            );
          })}
        </div>
        <div {...stylex.props(s.searchBox)}>
          <TextField
            label={FLORIST_COPY.searchLabel[lang]}
            value={q}
            onChange={setQ}
            inputMode="search"
            placeholder={FLORIST_COPY.searchPlaceholder[lang]}
          />
        </div>
      </div>

      <p {...stylex.props(s.count)}>
        {FLORIST_COPY.countPrefix[lang]} <strong>{filtered.length}</strong> {FLORIST_COPY.countUnit[lang]}
      </p>

      {filtered.length === 0 ? (
        <div {...stylex.props(s.emptyBox)}>
          <p>{FLORIST_COPY.emptyFilter[lang]}</p>
          <Button variant="ghost" onClick={() => { setCat("all"); setQ(""); }}>
            {FLORIST_COPY.resetFilter[lang]}
          </Button>
        </div>
      ) : (
        <Grid min={250}>
          {filtered.map((p) => (
            <div key={p.id} className="reveal">
              <article {...stylex.props(s.card)}>
                <div {...stylex.props(s.artFrame)}>
                  <Photo src={itemImage("florist", p.id)} alt={p.name[lang]} styles={s.fill} />
                  {p.tag && <span {...stylex.props(s.badge)}>{p.tag[lang]}</span>}
                </div>
                <div {...stylex.props(s.cardBody)}>
                  <div {...stylex.props(s.catMeta)}>
                    <span>{FLORIST_CATEGORIES.find((c) => c.id === p.category)?.label[lang]}</span>
                    <span>
                      {FLORIST_COPY.leadPrefix[lang]} {p.leadTimeHours} {FLORIST_COPY.hoursUnit[lang]}
                    </span>
                  </div>
                  <h3 {...stylex.props(s.cardTitle)}>{p.name[lang]}</h3>
                  <p {...stylex.props(s.cardShort)}>{p.short[lang]}</p>
                  <div {...stylex.props(s.priceRow)}>
                    <strong {...stylex.props(s.price)}>{money(p.price, lang)}</strong>
                    <span {...stylex.props(s.sizeNote)}>{p.size[lang]}</span>
                  </div>
                  <div {...stylex.props(s.cardActions)}>
                    <Tip label={FLORIST_COPY.btnDetails[lang]} onClick={() => openDetails(p)}>
                      <Eye size={18} aria-hidden />
                    </Tip>
                    <Button onClick={() => startOrder(p.id)}>
                      {FLORIST_COPY.btnOrderThis[lang]}
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </Grid>
      )}

      <Dialog dialogKey={DETAIL_DIALOG} lang={lang} title={detail.name[lang]}>
        <div {...stylex.props(s.detailWrap)}>
          <div {...stylex.props(s.detailArt)}>
            <Photo src={itemImage("florist", detail.id)} alt={detail.name[lang]} styles={s.fill} />
          </div>
          <p {...stylex.props(s.detailText)}>{detail.detail[lang]}</p>
          <dl {...stylex.props(s.specList)}>
            <div {...stylex.props(s.specRow)}>
              <dt {...stylex.props(s.specKey)}>{FLORIST_COPY.sizeLabel[lang]}</dt>
              <dd {...stylex.props(s.specVal)}>{detail.size[lang]}</dd>
            </div>
            <div {...stylex.props(s.specRow)}>
              <dt {...stylex.props(s.specKey)}>{FLORIST_COPY.flowersLabel[lang]}</dt>
              <dd {...stylex.props(s.specVal)}>{detail.flowers[lang]}</dd>
            </div>
            <div {...stylex.props(s.specRow)}>
              <dt {...stylex.props(s.specKey)}>{FLORIST_COPY.leadPrefix[lang]}</dt>
              <dd {...stylex.props(s.specVal)}>{detail.leadTimeHours} {FLORIST_COPY.hoursUnit[lang]}</dd>
            </div>
            <div {...stylex.props(s.specRow)}>
              <dt {...stylex.props(s.specKey)}>{FLORIST_COPY.summaryPrice[lang]}</dt>
              <dd {...stylex.props(s.specVal)}>{money(detail.price, lang)}</dd>
            </div>
          </dl>
          <Button onClick={() => startOrder(detail.id)}>
            <MessageCircle size={18} aria-hidden /> {FLORIST_COPY.ctaOrder[lang]}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

export function FloristScheduleAndOrder({ lang }: { lang: Lang }) {
  const [today, setToday] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Order dialog fields
  const [productId, setProductId] = useState(FLORIST_PRODUCTS[0].id);
  const [ribbon, setRibbon] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [location, setLocation] = useState("");
  const [sender, setSender] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  // Demo chat preview state
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const t = toISODate(new Date());
    setToday(t);
    const firstOpen = parseISODate(t).getDay() === 1 ? addDays(t, 1) : t;
    setSelectedDate(firstOpen);
    setDateTime(`${firstOpen}T13:00`);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOrders(JSON.parse(raw) as DemoOrder[]);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onPick = (e: Event) => {
      const d = (e as CustomEvent<{ productId?: string; date?: string }>).detail;
      if (d?.productId) setProductId(d.productId);
      if (d?.date) setDateTime(`${d.date}T13:00`);
    };
    window.addEventListener("florist:select-product", onPick);
    return () => window.removeEventListener("florist:select-product", onPick);
  }, []);

  const marks = useMemo(() => {
    if (!today) return {};
    const out: Record<string, string> = {};
    for (let i = 0; i < 45; i++) {
      const d = addDays(today, i);
      const st = dayCapacity(d, today);
      if (st === "closed") out[d] = FLORIST_COPY.legendClosed[lang];
      else if (st === "full") out[d] = FLORIST_COPY.legendFull[lang];
      else if (st === "few") out[d] = FLORIST_COPY.legendFew[lang];
      else out[d] = FLORIST_COPY.legendOpen[lang];
    }
    return out;
  }, [today, lang]);

  const productOptions = useMemo(
    () => FLORIST_PRODUCTS.map((p) => ({ value: p.id, label: `${p.name[lang]} — ${money(p.price, lang)}` })),
    [lang],
  );
  const currentProduct = FLORIST_PRODUCTS.find((p) => p.id === productId);
  const liveMessage = buildLineMessage(lang, currentProduct, ribbon, dateTime, location, sender, phone, note);
  const missing = !productId || !ribbon.trim() || !dateTime || !location.trim() || !sender.trim();

  const selectedStatus = selectedDate ? dayCapacity(selectedDate, today) : "open";

  const handleConfirm = () => {
    const order: DemoOrder = {
      id: `ML-${Math.floor(1000 + Math.random() * 9000)}`,
      productId,
      productName: currentProduct?.name[lang] ?? "-",
      price: currentProduct?.price ?? 0,
      ribbon: ribbon.trim(),
      dateTime,
      location: location.trim(),
      sender: sender.trim(),
      phone: phone.trim(),
      note: note.trim(),
      message: liveMessage,
      createdAt: formatDateTime(toISODate(new Date()) + "T" + new Date().toTimeString().slice(0, 5), DEFAULT_FORMAT.datetime[lang]),
    };
    const next = [order, ...orders].slice(0, 5);
    setOrders(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const clearHistory = () => {
    setOrders([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const latest = orders[0];

  return (
    <div {...stylex.props(s.scheduleGrid)}>
      <div className="reveal">
        <div {...stylex.props(s.calCard)}>
          <div {...stylex.props(s.legend)}>
            <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot("#5b3f8c"))} />{FLORIST_COPY.legendOpen[lang]}</span>
            <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot("#e86a92"))} />{FLORIST_COPY.legendFew[lang]}</span>
            <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot("#b6a8c4"))} />{FLORIST_COPY.legendFull[lang]}</span>
            <span {...stylex.props(s.legendItem)}><i {...stylex.props(s.dot("#9b8fa8"))} />{FLORIST_COPY.legendClosed[lang]}</span>
          </div>
          <Calendar
            lang={lang}
            value={selectedDate}
            min={today || undefined}
            isDisabled={(iso) => dayCapacity(iso, today) === "closed"}
            marks={marks}
            onSelect={(d) => {
              setSelectedDate(d);
              setDateTime(`${d}T13:00`);
            }}
          />
        </div>
      </div>

      <div className="reveal">
        <div {...stylex.props(s.slotCard)}>
          <h3 {...stylex.props(s.slotHeading)}>
            {selectedDate
              ? `${FLORIST_COPY.selectedDateLabel[lang]} ${formatDateTime(selectedDate, DEFAULT_FORMAT.date[lang])}`
              : FLORIST_COPY.pickDateHint[lang]}
          </h3>
          {selectedDate && selectedStatus === "closed" ? (
            <p {...stylex.props(s.mutedText)}>{FLORIST_COPY.dayClosedMsg[lang]}</p>
          ) : selectedDate && selectedStatus === "full" ? (
            <p {...stylex.props(s.mutedText)}>{FLORIST_COPY.dayFullMsg[lang]}</p>
          ) : (
            <div {...stylex.props(s.slotList)}>
              {FLORIST_SLOTS.map((slot, i) => {
                const slotState = selectedStatus === "few" && i === 0 ? "full" : selectedStatus === "few" && i === 1 ? "few" : "open";
                return (
                  <div key={slot.id} {...stylex.props(s.slotRow, slotState === "full" && s.slotRowOff)}>
                    <div>
                      <strong>{slot.label[lang]}</strong>
                      <p {...stylex.props(s.slotMeta)}>
                        {slot.fee === 0 ? FLORIST_COPY.freeFee[lang] : `+ ${money(slot.fee, lang)}`}
                        {" · "}
                        {slotState === "full"
                          ? FLORIST_COPY.slotFull[lang]
                          : slotState === "few"
                            ? FLORIST_COPY.slotLimited[lang]
                            : FLORIST_COPY.slotAvailable[lang]}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      disabled={slotState === "full"}
                      onClick={() => {
                        const startTime = slot.window.slice(0, 5);
                        if (selectedDate) setDateTime(`${selectedDate}T${startTime}`);
                        openDialog(ORDER_DIALOG);
                      }}
                    >
                      {startTimeLabel(slot.window)}
                    </Button>
                  </div>
                );
              })}
            </div>
          )}

          <div {...stylex.props(s.orderPanelFooter)}>
            <p {...stylex.props(s.noteSmall)}>{FLORIST_COPY.noExternalNote[lang]}</p>
            <Button
              disabled={selectedStatus === "full" || selectedStatus === "closed"}
              onClick={() => openDialog(ORDER_DIALOG)}
            >
              <MessageCircle size={18} aria-hidden /> {FLORIST_COPY.btnBookDate[lang]}
            </Button>
          </div>
        </div>
      </div>

      {/* Live simulated LINE chat preview panel */}
      <div {...stylex.props(s.previewSpan)}>
        <div {...stylex.props(s.chatBox)}>
          <div {...stylex.props(s.chatHeader)}>
            <span aria-hidden {...stylex.props(s.chatAvatar)}>月</span>
            <div>
              <strong>{FLORIST_COPY.chatShopLabel[lang]}</strong>
              <p {...stylex.props(s.chatSub)}>{FLORIST_COPY.previewSub[lang]}</p>
            </div>
            <Button variant="ghost" onClick={() => openDialog(ORDER_DIALOG)}>
              {FLORIST_COPY.btnNewOrder[lang]}
            </Button>
          </div>

          <div {...stylex.props(s.chatBody)}>
            <div {...stylex.props(s.bubbleOutWrap)}>
              <span {...stylex.props(s.bubbleLabel)}>{FLORIST_COPY.chatSenderLabel[lang]}</span>
              <pre {...stylex.props(s.bubbleOut)}>
                {latest ? latest.message : liveMessage}
              </pre>
              <div {...stylex.props(s.bubbleMeta)}>
                <span>{latest ? `${latest.id} · ${latest.createdAt}` : FLORIST_COPY.previewHeading[lang]}</span>
                <button
                  type="button"
                  onClick={() => copyText(latest ? latest.id : "draft", latest ? latest.message : liveMessage)}
                  {...stylex.props(s.copyBtn)}
                >
                  {copiedId === (latest ? latest.id : "draft") ? <><Check size={14} aria-hidden /> {FLORIST_COPY.btnCopied[lang]}</> : FLORIST_COPY.btnCopyMsg[lang]}
                </button>
              </div>
            </div>

            {latest && (
              <div {...stylex.props(s.bubbleInWrap)}>
                <span {...stylex.props(s.bubbleLabel)}>{FLORIST_COPY.chatShopLabel[lang]}</span>
                <div {...stylex.props(s.bubbleIn)}>{FLORIST_COPY.shopReply[lang]}</div>
              </div>
            )}
          </div>

          {orders.length > 0 && (
            <div {...stylex.props(s.historyBar)}>
              <span>{FLORIST_COPY.historyHeading[lang]}: <strong>{orders.length}</strong></span>
              <button type="button" onClick={clearHistory} {...stylex.props(s.linkBtn)}>
                {FLORIST_COPY.btnClearHistory[lang]}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Central FormDialog for ordering */}
      <FormDialog
        dialogKey={ORDER_DIALOG}
        lang={lang}
        title={FLORIST_COPY.dialogTitle[lang]}
        missing={missing}
        onConfirm={handleConfirm}
        summary={[
          [FLORIST_COPY.fieldProduct[lang], currentProduct?.name[lang] ?? "-"],
          [FLORIST_COPY.summaryPrice[lang], currentProduct ? money(currentProduct.price, lang) : "-"],
          [FLORIST_COPY.fieldRibbon[lang], ribbon],
          [FLORIST_COPY.fieldDateTime[lang], dateTime ? formatDateTime(dateTime, DEFAULT_FORMAT.datetime[lang]) : "-"],
          [FLORIST_COPY.fieldLocation[lang], location],
          [FLORIST_COPY.fieldSender[lang], sender],
          [FLORIST_COPY.summaryMessage[lang], liveMessage],
        ]}
      >
        <Autocomplete
          lang={lang}
          label={FLORIST_COPY.fieldProduct[lang]}
          options={productOptions}
          value={productId}
          onChange={setProductId}
          required
        />
        <TextField
          label={FLORIST_COPY.fieldRibbon[lang]}
          value={ribbon}
          onChange={setRibbon}
          multiline
          required
          placeholder={FLORIST_COPY.fieldRibbonPh[lang]}
        />
        <DateTimeField
          lang={lang}
          label={FLORIST_COPY.fieldDateTime[lang]}
          type="datetime"
          value={dateTime}
          onChange={setDateTime}
          min={today || undefined}
          isDisabled={(iso) => dayCapacity(iso, today) === "closed" || dayCapacity(iso, today) === "full"}
          hours={[9, 19]}
          step={30}
          required
        />
        <TextField
          label={FLORIST_COPY.fieldLocation[lang]}
          value={location}
          onChange={setLocation}
          required
          placeholder={FLORIST_COPY.fieldLocationPh[lang]}
        />
        <TextField
          label={FLORIST_COPY.fieldSender[lang]}
          value={sender}
          onChange={setSender}
          required
        />
        <TextField
          label={FLORIST_COPY.fieldPhone[lang]}
          value={phone}
          onChange={setPhone}
          inputMode="tel"
          placeholder={FLORIST_COPY.fieldPhonePh[lang]}
        />
        <TextField
          label={FLORIST_COPY.fieldNote[lang]}
          value={note}
          onChange={setNote}
          multiline
          placeholder={FLORIST_COPY.fieldNotePh[lang]}
        />
      </FormDialog>
    </div>
  );
}

const startTimeLabel = (windowStr: string) => windowStr.slice(0, 5);

const s = stylex.create({
  fill: { height: "100%" },
  heroCtas: { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" },
  ghostAnchor: {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 44, paddingInline: 20,
    borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--brand)", fontWeight: 600,
    color: "var(--brand)", backgroundColor: "transparent",
    transition: "transform 160ms",
    transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  stack: { display: "grid", gap: 20 },
  toolbar: {
    display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16,
    padding: 16, borderRadius: 20, backgroundColor: "var(--surface)",
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
  },
  pills: { display: "flex", flexWrap: "wrap", gap: 8 },
  pill: {
    minHeight: 40, paddingInline: 16, borderRadius: 999,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    backgroundColor: "transparent", fontWeight: 600, fontSize: 14,
    transition: "background-color 180ms, color 180ms, transform 180ms",
  },
  pillOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  searchBox: { flex: "1 1 240px", maxWidth: 320, minWidth: 0 },
  count: { fontSize: 14, color: "var(--muted)" },
  emptyBox: {
    padding: 36, textAlign: "center", borderRadius: 20,
    borderWidth: 1, borderStyle: "dashed", borderColor: "var(--line)",
    display: "grid", gap: 14, justifyItems: "center",
  },
  card: {
    height: "100%", display: "flex", flexDirection: "column", overflow: "hidden",
    backgroundColor: "var(--surface)", borderRadius: 24,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    transition: "transform 220ms, box-shadow 220ms",
    transform: { default: "none", ":hover": "translateY(-4px)" },
    boxShadow: { default: "0 4px 16px rgba(91,63,140,0.05)", ":hover": "0 14px 32px rgba(91,63,140,0.12)" },
  },
  artFrame: { position: "relative", aspectRatio: "14 / 10", overflow: "hidden", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  badge: {
    position: "absolute", top: 12, right: 12, paddingBlock: 4, paddingInline: 10, borderRadius: 999,
    backgroundColor: "var(--accent)", color: "#fff", fontSize: 12, fontWeight: 700,
  },
  cardBody: { padding: 18, display: "flex", flexDirection: "column", gap: 8, flexGrow: 1 },
  catMeta: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12, color: "var(--muted)" },
  cardTitle: { fontSize: "1.1rem", fontWeight: 700 },
  cardShort: { fontSize: 14, color: "var(--muted)", flexGrow: 1 },
  priceRow: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, paddingTop: 6 },
  price: { fontSize: "1.15rem", color: "var(--brand)" },
  sizeNote: { fontSize: 12, color: "var(--muted)" },
  cardActions: { display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: 8, paddingTop: 8 },
  detailWrap: { display: "grid", gap: 14 },
  detailArt: { borderRadius: 16, overflow: "hidden", aspectRatio: "14 / 10" },
  detailText: { fontSize: 15, color: "var(--ink)" },
  specList: { display: "grid", gap: 8, margin: 0 },
  specRow: { display: "flex", justifyContent: "space-between", gap: 12, paddingBottom: 6, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  specKey: { color: "var(--muted)", fontSize: 14 },
  specVal: { margin: 0, fontWeight: 600, fontSize: 14, textAlign: "end" },
  scheduleGrid: { display: "grid", gap: 20, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 820px)": "1fr" } },
  calCard: { padding: 20, borderRadius: 24, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "grid", gap: 14 },
  legend: { display: "flex", flexWrap: "wrap", gap: 12, fontSize: 12, color: "var(--muted)" },
  legendItem: { display: "inline-flex", alignItems: "center", gap: 5 },
  dot: (color: string) => ({ width: 8, height: 8, borderRadius: 99, backgroundColor: color, display: "inline-block" }),
  slotCard: { height: "100%", padding: 22, borderRadius: 24, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "flex", flexDirection: "column", gap: 14 },
  slotHeading: { fontSize: "1.15rem" },
  mutedText: { color: "var(--muted)", paddingBlock: 20 },
  slotList: { display: "grid", gap: 10 },
  slotRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: 14, borderRadius: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--bg)" },
  slotRowOff: { opacity: 0.5 },
  slotMeta: { fontSize: 13, color: "var(--muted)" },
  orderPanelFooter: { marginTop: "auto", display: "grid", gap: 10, paddingTop: 10 },
  noteSmall: { fontSize: 12, color: "var(--muted)" },
  previewSpan: { gridColumn: "1 / -1" },
  chatBox: {
    borderRadius: 24, overflow: "hidden",
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    boxShadow: "0 10px 30px rgba(91,63,140,0.08)",
  },
  chatHeader: {
    display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: 16,
    backgroundColor: "#f3ecf9", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)",
  },
  chatAvatar: {
    width: 42, height: 42, borderRadius: 999, backgroundColor: "var(--brand)", color: "var(--brandInk)",
    display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, flexShrink: 0,
  },
  chatSub: { fontSize: 12, color: "var(--muted)" },
  chatBody: { padding: 20, display: "grid", gap: 14, backgroundColor: "#faf6fc" },
  bubbleOutWrap: { display: "grid", gap: 4, justifyItems: "end" },
  bubbleInWrap: { display: "grid", gap: 4, justifyItems: "start" },
  bubbleLabel: { fontSize: 12, color: "var(--muted)" },
  bubbleOut: {
    margin: 0, maxWidth: "min(560px, 100%)", padding: 14, borderRadius: "18px 18px 4px 18px",
    backgroundColor: "#e6f4e4", color: "#1d3520", borderWidth: 1, borderStyle: "solid", borderColor: "#c9e6c4",
    fontFamily: "inherit", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "anywhere",
  },
  bubbleIn: {
    maxWidth: "min(520px, 100%)", padding: 14, borderRadius: "18px 18px 18px 4px",
    backgroundColor: "#ffffff", color: "var(--ink)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    fontSize: 14, lineHeight: 1.6,
  },
  bubbleMeta: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, fontSize: 12, color: "var(--muted)" },
  copyBtn: {
    paddingBlock: 4, paddingInline: 10, borderRadius: 999,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--brand)",
    backgroundColor: "#fff", color: "var(--brand)", fontSize: 12, fontWeight: 600,
  },
  historyBar: {
    display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, paddingBlock: 10, paddingInline: 20,
    borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", fontSize: 13, color: "var(--muted)",
  },
  linkBtn: { backgroundColor: "transparent", borderWidth: 0, color: "var(--brand)", textDecoration: "underline", fontSize: 13 },
});
