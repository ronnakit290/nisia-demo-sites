"use client";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useMemo, useState } from "react";
import { money, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, addDays, formatDateTime, toISODate } from "@/lib/datetime";
import { Calendar } from "@/components/Calendar";
import { Autocomplete, DateTimeField, TextField } from "@/components/fields";
import { Dialog, FormDialog, openDialog } from "@/components/Dialog";
import { Button } from "@/components/ui";
import {
  BEDROOM_OPTIONS,
  DISTRICT_LABELS,
  PRICE_BUCKETS,
  PROPERTIES,
  PT,
  SORT_OPTIONS,
  STATUS_LABELS,
  TYPE_LABELS,
  formatOpenDays,
  getAreaSortValue,
  getOpenPropertiesOnDate,
  isDateOpenForProperty,
  matchesPriceBucket,
  type DistrictId,
  type PriceBucket,
  type PropertyListing,
  type PropertyType,
  type SortKey,
} from "./content";
import { EmptySearchIcon } from "./PropertyArt";
import { Photo } from "@/components/Photo";
import { itemImage } from "@/lib/dash/assets";
import { Eye } from "lucide-react";
import { Tip } from "@/components/dash/widgets";

const STORAGE_KEY = "nisia-demo-property-visits";

type SavedVisit = {
  propertyCode: string;
  propertyTitle: string;
  date: string;
  time: string;
  visitorName: string;
};

export function PropertyExplorer({ lang }: { lang: Lang }) {
  const [today, setToday] = useState("");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [districtFilter, setDistrictFilter] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [bedFilter, setBedFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");

  const [detailId, setDetailId] = useState<string>(PROPERTIES[0].id);
  const [selectedCalDate, setSelectedCalDate] = useState<string>("");

  const [visitPropId, setVisitPropId] = useState<string>(PROPERTIES[0].id);
  const [visitDate, setVisitDate] = useState<string>("");
  const [visitTime, setVisitTime] = useState<string>("10:30");
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitorNote, setVisitorNote] = useState("");
  const [lastVisit, setLastVisit] = useState<SavedVisit | null>(null);

  useEffect(() => {
    const t = toISODate(new Date());
    setToday(t);
    // Pick the first upcoming Saturday or Sunday so the open-house panel starts populated.
    let firstOpen = t;
    for (let i = 0; i < 14; i += 1) {
      const candidate = addDays(t, i);
      if (getOpenPropertiesOnDate(candidate).length > 0) {
        firstOpen = candidate;
        break;
      }
    }
    setSelectedCalDate(firstOpen);
    setVisitDate(firstOpen);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedVisit;
        if (parsed?.propertyCode) setLastVisit(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PROPERTIES.filter((p) => {
      if (typeFilter !== "all" && p.type !== (typeFilter as PropertyType)) return false;
      if (districtFilter !== "all" && p.district !== (districtFilter as DistrictId)) return false;
      if (!matchesPriceBucket(p.price, priceFilter as PriceBucket)) return false;
      if (bedFilter !== "all" && p.bedrooms < Number(bedFilter)) return false;
      if (q) {
        const hay = [
          p.code,
          p.title.th, p.title.en, p.title.zh,
          p.tagline.th, p.tagline.en, p.tagline.zh,
          p.description.th, p.description.en, p.description.zh,
          DISTRICT_LABELS[p.district].th, DISTRICT_LABELS[p.district].en, DISTRICT_LABELS[p.district].zh,
          TYPE_LABELS[p.type].th, TYPE_LABELS[p.type].en, TYPE_LABELS[p.type].zh,
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const key = sortBy as SortKey;
    return [...list].sort((a, b) => {
      if (key === "price-asc") return a.price - b.price;
      if (key === "price-desc") return b.price - a.price;
      if (key === "area-desc") return getAreaSortValue(b) - getAreaSortValue(a);
      if (key === "newest") return b.listedAt.localeCompare(a.listedAt);
      return a.featuredRank - b.featuredRank;
    });
  }, [query, typeFilter, districtFilter, priceFilter, bedFilter, sortBy]);

  const activeDetail = useMemo(() => PROPERTIES.find((p) => p.id === detailId) ?? PROPERTIES[0], [detailId]);
  const activeVisitProp = useMemo(() => PROPERTIES.find((p) => p.id === visitPropId) ?? PROPERTIES[0], [visitPropId]);

  const calMarks = useMemo(() => {
    if (!today) return undefined;
    const out: Record<string, string> = {};
    for (let i = 0; i < 95; i += 1) {
      const iso = addDays(today, i);
      const count = getOpenPropertiesOnDate(iso).length;
      if (count > 0) out[iso] = `${PT.openMark[lang]} ${count}`;
    }
    return out;
  }, [today, lang]);

  const openListForDate = useMemo(() => getOpenPropertiesOnDate(selectedCalDate), [selectedCalDate]);

  const typeOptions = useMemo(
    () => [
      { value: "all", label: PT.allTypes[lang] },
      ...(Object.keys(TYPE_LABELS) as PropertyType[]).map((k) => ({ value: k, label: TYPE_LABELS[k][lang] })),
    ],
    [lang],
  );
  const districtOptions = useMemo(
    () => [
      { value: "all", label: PT.allDistricts[lang] },
      ...(Object.keys(DISTRICT_LABELS) as DistrictId[]).map((k) => ({ value: k, label: DISTRICT_LABELS[k][lang] })),
    ],
    [lang],
  );
  const priceOptions = useMemo(() => PRICE_BUCKETS.map((b) => ({ value: b.value, label: b.label[lang] })), [lang]);
  const bedOptions = useMemo(() => BEDROOM_OPTIONS.map((b) => ({ value: b.value, label: b.label[lang] })), [lang]);
  const sortOptions = useMemo(() => SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label[lang] })), [lang]);
  const propertyOptions = useMemo(
    () => PROPERTIES.map((p) => ({ value: p.id, label: `${p.code} — ${p.title[lang]}` })),
    [lang],
  );

  const dateFmt = DEFAULT_FORMAT.date[lang];
  const resetFilters = () => {
    setQuery("");
    setTypeFilter("all");
    setDistrictFilter("all");
    setPriceFilter("all");
    setBedFilter("all");
    setSortBy("featured");
  };

  const openPropertyDetail = (p: PropertyListing) => {
    setDetailId(p.id);
    openDialog("property-detail");
  };

  const startViewing = (p: PropertyListing, dateOverride?: string) => {
    setVisitPropId(p.id);
    if (dateOverride && isDateOpenForProperty(dateOverride, p)) {
      setVisitDate(dateOverride);
    } else if (today) {
      let nextOpen = "";
      for (let i = 0; i < 14; i += 1) {
        const d = addDays(today, i);
        if (isDateOpenForProperty(d, p)) {
          nextOpen = d;
          break;
        }
      }
      setVisitDate(nextOpen);
    }
    openDialog("property-visit");
  };

  const hasFilters = query.trim() !== "" || typeFilter !== "all" || districtFilter !== "all" || priceFilter !== "all" || bedFilter !== "all" || sortBy !== "featured";
  const missingVisit = !visitPropId || !visitDate || !visitTime || !visitorName.trim() || !visitorPhone.trim() || !visitorEmail.trim();

  const handleConfirmVisit = () => {
    const rec: SavedVisit = {
      propertyCode: activeVisitProp.code,
      propertyTitle: activeVisitProp.title[lang],
      date: visitDate,
      time: visitTime,
      visitorName: visitorName.trim(),
    };
    setLastVisit(rec);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch {
      // ignore storage errors
    }
  };

  const renderUnitPrice = (p: PropertyListing) => {
    if (p.type === "land" && p.landSqWah > 0) {
      return `${PT.pricePerWah[lang]} ${money(Math.round(p.price / p.landSqWah), lang)}`;
    }
    if (p.usableSqm > 0) {
      return `${PT.pricePerSqm[lang]} ${money(Math.round(p.price / p.usableSqm), lang)}`;
    }
    return "";
  };

  return (
    <div {...stylex.props(s.stack)}>
      {/* Filter Control Bar */}
      <section id="listings" {...stylex.props(s.sectionWrap)}>
        <div {...stylex.props(s.sectionHead)}>
          <h2 {...stylex.props(s.h2)}>{PT.listingsTitle[lang]}</h2>
          <p {...stylex.props(s.lead)}>{PT.listingsLead[lang]}</p>
        </div>

        <div {...stylex.props(s.filterBox)}>
          <div {...stylex.props(s.filterGrid)}>
            <TextField
              label={PT.searchLabel[lang]}
              value={query}
              onChange={setQuery}
              inputMode="search"
              placeholder={PT.searchPlaceholder[lang]}
            />
            <Autocomplete lang={lang} label={PT.typeLabel[lang]} options={typeOptions} value={typeFilter} onChange={setTypeFilter} />
            <Autocomplete lang={lang} label={PT.districtLabel[lang]} options={districtOptions} value={districtFilter} onChange={setDistrictFilter} />
            <Autocomplete lang={lang} label={PT.priceLabel[lang]} options={priceOptions} value={priceFilter} onChange={setPriceFilter} />
            <Autocomplete lang={lang} label={PT.bedLabel[lang]} options={bedOptions} value={bedFilter} onChange={setBedFilter} />
            <Autocomplete lang={lang} label={PT.sortLabel[lang]} options={sortOptions} value={sortBy} onChange={setSortBy} />
          </div>
          <div {...stylex.props(s.filterMeta)}>
            <span {...stylex.props(s.countBadge)}>
              {PT.countPrefix[lang]} <strong>{filtered.length}</strong> {PT.countMid[lang]} {PROPERTIES.length} {PT.countUnit[lang]}
            </span>
            {hasFilters && (
              <Button variant="ghost" onClick={resetFilters}>{PT.resetBtn[lang]}</Button>
            )}
          </div>
        </div>

        {/* Listings Grid or Empty State */}
        {filtered.length === 0 ? (
          <div {...stylex.props(s.emptyBox)}>
            <EmptySearchIcon lang={lang} />
            <h3 {...stylex.props(s.emptyTitle)}>{PT.emptyTitle[lang]}</h3>
            <p {...stylex.props(s.emptyDesc)}>{PT.emptyDesc[lang]}</p>
            <Button onClick={resetFilters}>{PT.resetBtn[lang]}</Button>
          </div>
        ) : (
          <div {...stylex.props(s.cardGrid)}>
            {filtered.map((p) => (
              <article key={p.id} className={`reveal ${stylex.props(s.card).className ?? ""}`}>
                <button type="button" onClick={() => openPropertyDetail(p)} {...stylex.props(s.cardMediaBtn)}>
                  <Photo src={itemImage("property", p.id)} alt={p.title[lang]} />
                  <span {...stylex.props(s.badgeRow)}>
                    <span {...stylex.props(s.statusBadge, p.status === "new" && s.statusNew, p.status === "featured" && s.statusFeat)}>
                      {STATUS_LABELS[p.status][lang]}
                    </span>
                    <span {...stylex.props(s.codeBadge)}>{p.code}</span>
                  </span>
                </button>
                <div {...stylex.props(s.cardBody)}>
                  <div {...stylex.props(s.cardTopLine)}>
                    <span {...stylex.props(s.typeTag)}>{TYPE_LABELS[p.type][lang]}</span>
                    <span {...stylex.props(s.distTag)}>{DISTRICT_LABELS[p.district][lang]}</span>
                  </div>
                  <h3 {...stylex.props(s.cardTitle)}>{p.title[lang]}</h3>
                  <p {...stylex.props(s.cardTagline)}>{p.tagline[lang]}</p>
                  <div {...stylex.props(s.priceLine)}>
                    <strong {...stylex.props(s.cardPrice)}>{money(p.price, lang)}</strong>
                    <span {...stylex.props(s.unitPrice)}>{renderUnitPrice(p)}</span>
                  </div>
                  <div {...stylex.props(s.specStrip)}>
                    {p.bedrooms > 0 && <span>{p.bedrooms} {PT.bedUnit[lang]}</span>}
                    {p.bathrooms > 0 && <span>{p.bathrooms} {PT.bathUnit[lang]}</span>}
                    {p.parking > 0 && <span>{p.parking} {PT.parkUnit[lang]}</span>}
                    {p.usableSqm > 0 && <span>{p.usableSqm} {PT.sqmUnit[lang]}</span>}
                    {p.landSqWah > 0 && <span>{p.landSqWah} {PT.wahUnit[lang]}</span>}
                  </div>
                  <div {...stylex.props(s.cardActions)}>
                    <Tip label={PT.viewDetail[lang]} onClick={() => openPropertyDetail(p)}><Eye size={18} aria-hidden /></Tip>
                    <Button onClick={() => startViewing(p)}>{PT.bookVisit[lang]}</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Open House Calendar Section */}
      <section id="calendar" {...stylex.props(s.calSection)}>
        <div {...stylex.props(s.sectionWrap)}>
          <div {...stylex.props(s.sectionHead)}>
            <h2 {...stylex.props(s.h2)}>{PT.calTitle[lang]}</h2>
            <p {...stylex.props(s.lead)}>{PT.calLead[lang]}</p>
          </div>

          <div {...stylex.props(s.calGrid)}>
            <div className={`reveal ${stylex.props(s.calPanel).className ?? ""}`}>
              <Calendar
                lang={lang}
                min={today || undefined}
                value={selectedCalDate || undefined}
                marks={calMarks}
                onSelect={(iso) => setSelectedCalDate(iso)}
              />
            </div>

            <div className={`reveal ${stylex.props(s.calPanel).className ?? ""}`}>
              <h3 {...stylex.props(s.openHeading)}>
                {selectedCalDate ? `${PT.openOnPrefix[lang]} ${formatDateTime(selectedCalDate, dateFmt)}` : PT.pickDateHint[lang]}
              </h3>
              {openListForDate.length === 0 ? (
                <p {...stylex.props(s.mutedText)}>{PT.noOpenThatDay[lang]}</p>
              ) : (
                <div {...stylex.props(s.openList)}>
                  {openListForDate.map((p) => (
                    <div key={p.id} {...stylex.props(s.openRow)}>
                      <div {...stylex.props(s.openInfo)}>
                        <span {...stylex.props(s.openCode)}>{p.code} • {DISTRICT_LABELS[p.district][lang]}</span>
                        <strong {...stylex.props(s.openTitle)}>{p.title[lang]}</strong>
                        <span {...stylex.props(s.openMeta)}>{p.openSlot} • {money(p.price, lang)}</span>
                      </div>
                      <Button onClick={() => startViewing(p, selectedCalDate)}>{PT.bookVisit[lang]}</Button>
                    </div>
                  ))}
                </div>
              )}

              {lastVisit && (
                <div {...stylex.props(s.savedVisit)}>
                  <div {...stylex.props(s.savedHead)}>
                    <span {...stylex.props(s.savedLabel)}>{PT.lastVisit[lang]}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setLastVisit(null);
                        try {
                          localStorage.removeItem(STORAGE_KEY);
                        } catch {
                          // ignore
                        }
                      }}
                      {...stylex.props(s.clearBtn)}
                    >
                      {PT.clearVisit[lang]}
                    </button>
                  </div>
                  <p {...stylex.props(s.savedBody)}>
                    {lastVisit.propertyCode} — {lastVisit.propertyTitle} • {formatDateTime(lastVisit.date, dateFmt)} {lastVisit.time}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Property Detail Dialog */}
      <Dialog dialogKey="property-detail" lang={lang} title={`${activeDetail.code} • ${TYPE_LABELS[activeDetail.type][lang]}`}>
        <div {...stylex.props(s.detailWrap)}>
          <div {...stylex.props(s.detailArt)}>
            <Photo src={itemImage("property", activeDetail.id)} alt={activeDetail.title[lang]} />
          </div>
          <div {...stylex.props(s.detailTop)}>
            <span {...stylex.props(s.statusBadge, activeDetail.status === "new" && s.statusNew, activeDetail.status === "featured" && s.statusFeat)}>
              {STATUS_LABELS[activeDetail.status][lang]}
            </span>
            <span {...stylex.props(s.distTag)}>{DISTRICT_LABELS[activeDetail.district][lang]}</span>
          </div>
          <h3 {...stylex.props(s.detailTitle)}>{activeDetail.title[lang]}</h3>
          <div {...stylex.props(s.priceLine)}>
            <strong {...stylex.props(s.detailPrice)}>{money(activeDetail.price, lang)}</strong>
            <span {...stylex.props(s.unitPrice)}>{renderUnitPrice(activeDetail)}</span>
          </div>
          <p {...stylex.props(s.detailDesc)}>{activeDetail.description[lang]}</p>

          <dl {...stylex.props(s.metricGrid)}>
            {activeDetail.bedrooms > 0 && <div {...stylex.props(s.metricCell)}><dt>{PT.bedLabel[lang]}</dt><dd>{activeDetail.bedrooms}</dd></div>}
            {activeDetail.bathrooms > 0 && <div {...stylex.props(s.metricCell)}><dt>{PT.bathUnit[lang]}</dt><dd>{activeDetail.bathrooms}</dd></div>}
            {activeDetail.parking > 0 && <div {...stylex.props(s.metricCell)}><dt>{PT.parkUnit[lang]}</dt><dd>{activeDetail.parking}</dd></div>}
            {activeDetail.usableSqm > 0 && <div {...stylex.props(s.metricCell)}><dt>{PT.sqmUnit[lang]}</dt><dd>{activeDetail.usableSqm}</dd></div>}
            {activeDetail.landSqWah > 0 && <div {...stylex.props(s.metricCell)}><dt>{PT.wahUnit[lang]}</dt><dd>{activeDetail.landSqWah}</dd></div>}
            {activeDetail.yearBuilt > 0 && <div {...stylex.props(s.metricCell)}><dt>{PT.builtLabel[lang]}</dt><dd>{activeDetail.yearBuilt}</dd></div>}
          </dl>

          <div {...stylex.props(s.listBlock)}>
            <strong>{PT.featuresTitle[lang]}</strong>
            <ul {...stylex.props(s.chipList)}>
              {activeDetail.features.map((f) => <li key={f.en} {...stylex.props(s.chip)}>{f[lang]}</li>)}
            </ul>
          </div>

          <div {...stylex.props(s.listBlock)}>
            <strong>{PT.nearbyTitle[lang]}</strong>
            <ul {...stylex.props(s.nearbyList)}>
              {activeDetail.nearby.map((n) => <li key={n.en}>• {n[lang]}</li>)}
            </ul>
          </div>

          <div {...stylex.props(s.detailOpenInfo)}>
            <span>{PT.openDaysLabel[lang]}: <strong>{formatOpenDays(activeDetail.openDays, lang)} ({activeDetail.openSlot})</strong></span>
          </div>

          <Button onClick={() => startViewing(activeDetail)}>{PT.bookVisit[lang]}</Button>
        </div>
      </Dialog>

      {/* Viewing Appointment FormDialog */}
      <FormDialog
        dialogKey="property-visit"
        lang={lang}
        title={PT.visitDialogTitle[lang]}
        missing={missingVisit}
        onConfirm={handleConfirmVisit}
        summary={[
          [PT.visitProperty[lang], `${activeVisitProp.code} — ${activeVisitProp.title[lang]}`],
          [PT.districtLabel[lang], DISTRICT_LABELS[activeVisitProp.district][lang]],
          [PT.visitDate[lang], formatDateTime(visitDate, dateFmt)],
          [PT.visitTime[lang], visitTime],
          [PT.visitorName[lang], visitorName],
          [PT.visitorPhone[lang], visitorPhone],
          [PT.visitorEmail[lang], visitorEmail],
          [PT.visitorNote[lang], visitorNote || "—"],
        ]}
      >
        <Autocomplete lang={lang} label={PT.visitProperty[lang]} options={propertyOptions} value={visitPropId} onChange={setVisitPropId} required />
        <DateTimeField
          lang={lang}
          label={PT.visitDate[lang]}
          type="date"
          value={visitDate}
          min={today || undefined}
          isDisabled={(iso) => !isDateOpenForProperty(iso, activeVisitProp)}
          onChange={setVisitDate}
          required
        />
        <DateTimeField
          lang={lang}
          label={PT.visitTime[lang]}
          type="time"
          value={visitTime}
          hours={[9, 17]}
          step={30}
          onChange={setVisitTime}
          required
        />
        <TextField label={PT.visitorName[lang]} value={visitorName} onChange={setVisitorName} placeholder={PT.visitorPlaceholder[lang]} required />
        <TextField label={PT.visitorPhone[lang]} value={visitorPhone} onChange={setVisitorPhone} inputMode="tel" placeholder="081-000-0000" required />
        <TextField label={PT.visitorEmail[lang]} value={visitorEmail} onChange={setVisitorEmail} inputMode="email" placeholder="buyer@example.com" required />
        <TextField label={PT.visitorNote[lang]} value={visitorNote} onChange={setVisitorNote} placeholder={PT.notePlaceholder[lang]} multiline />
      </FormDialog>
    </div>
  );
}

const s = stylex.create({
  stack: { display: "grid" },
  sectionWrap: { maxWidth: 1180, width: "100%", marginInline: "auto", paddingBlock: { default: 56, "@media (max-width: 700px)": 36 }, paddingInline: 20 },
  sectionHead: { marginBottom: 24 },
  h2: { fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 6 },
  lead: { color: "var(--muted)", maxWidth: 680 },
  filterBox: {
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 14,
    padding: { default: 20, "@media (max-width: 520px)": 14 },
    boxShadow: "0 8px 24px rgba(15,23,42,0.05)",
    marginBottom: 24,
    display: "grid",
    gap: 14,
  },
  filterGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
    gap: 12,
    alignItems: "end",
  },
  filterMeta: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
  },
  countBadge: { fontSize: 14, color: "var(--muted)", fontVariantNumeric: "tabular-nums" },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
    gap: 20,
  },
  card: {
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 14,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "transform 180ms, box-shadow 180ms",
    boxShadow: { default: "0 2px 8px rgba(15,23,42,0.04)", ":hover": "0 14px 32px rgba(29,78,216,0.12)" },
    transform: { default: "none", ":hover": "translateY(-3px)" },
  },
  cardMediaBtn: {
    position: "relative",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    display: "block",
    width: "100%",
    textAlign: "start",
  },
  badgeRow: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    display: "flex",
    justifyContent: "space-between",
    gap: 8,
    pointerEvents: "none",
  },
  statusBadge: {
    fontSize: 11,
    fontWeight: 700,
    paddingBlock: 4,
    paddingInline: 9,
    borderRadius: 6,
    backgroundColor: "#0f172a",
    color: "#ffffff",
  },
  statusNew: { backgroundColor: "#10b981", color: "#062e22" },
  statusFeat: { backgroundColor: "#1d4ed8", color: "#ffffff" },
  codeBadge: {
    fontSize: 11,
    fontWeight: 700,
    paddingBlock: 4,
    paddingInline: 8,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.92)",
    color: "#0f172a",
    fontVariantNumeric: "tabular-nums",
  },
  cardBody: { padding: 16, display: "flex", flexDirection: "column", gap: 8, flexGrow: 1 },
  cardTopLine: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12 },
  typeTag: { fontWeight: 700, color: "var(--brand)" },
  distTag: { color: "var(--muted)", fontWeight: 600 },
  cardTitle: { fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.35 },
  cardTagline: { fontSize: 13, color: "var(--muted)" },
  priceLine: { display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 8, marginTop: 2 },
  cardPrice: { fontSize: "1.3rem", fontWeight: 800, color: "var(--ink)", fontVariantNumeric: "tabular-nums" },
  unitPrice: { fontSize: 12, color: "var(--muted)", fontVariantNumeric: "tabular-nums" },
  specStrip: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    fontSize: 12,
    fontWeight: 600,
    color: "var(--muted)",
    paddingBlock: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
  },
  cardActions: { display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: 8, marginTop: "auto", paddingTop: 4 },
  emptyBox: {
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "var(--line)",
    borderRadius: 16,
    padding: 48,
    display: "grid",
    justifyItems: "center",
    textAlign: "center",
    gap: 12,
  },
  emptyTitle: { fontSize: "1.2rem" },
  emptyDesc: { color: "var(--muted)", maxWidth: 460 },
  calSection: {
    backgroundColor: "var(--surface)",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
  },
  calGrid: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr) minmax(0, 1.15fr)", "@media (max-width: 860px)": "1fr" },
    gap: 24,
    alignItems: "start",
  },
  calPanel: {
    backgroundColor: "var(--bg)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 14,
    padding: { default: 20, "@media (max-width: 520px)": 14 },
    display: "grid",
    gap: 14,
    minWidth: 0,
  },
  openHeading: { fontSize: "1.08rem" },
  mutedText: { color: "var(--muted)", fontSize: 14 },
  openList: { display: "grid", gap: 10 },
  openRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
  },
  openInfo: { display: "grid", gap: 2, minWidth: 0 },
  openCode: { fontSize: 12, fontWeight: 700, color: "var(--brand)" },
  openTitle: { fontSize: 14 },
  openMeta: { fontSize: 12, color: "var(--muted)", fontVariantNumeric: "tabular-nums" },
  savedVisit: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "color-mix(in srgb, var(--accent) 16%, var(--surface))",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "color-mix(in srgb, var(--accent) 50%, transparent)",
    display: "grid",
    gap: 4,
  },
  savedHead: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  savedLabel: { fontSize: 12, fontWeight: 700 },
  savedBody: { fontSize: 13 },
  clearBtn: { borderWidth: 0, backgroundColor: "transparent", textDecoration: "underline", fontSize: 12, color: "var(--muted)", padding: 0 },
  detailWrap: { display: "grid", gap: 12 },
  detailArt: { borderRadius: 12, overflow: "hidden", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  detailTop: { display: "flex", alignItems: "center", gap: 10 },
  detailTitle: { fontSize: "1.2rem" },
  detailPrice: { fontSize: "1.45rem", color: "var(--brand)", fontVariantNumeric: "tabular-nums" },
  detailDesc: { fontSize: 14, color: "var(--muted)" },
  metricGrid: {
    margin: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(84px, 1fr))",
    gap: 8,
  },
  metricCell: {
    backgroundColor: "var(--bg)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 10,
    padding: 10,
    textAlign: "center",
    fontSize: 12,
    color: "var(--muted)",
    fontVariantNumeric: "tabular-nums",
  },
  listBlock: { display: "grid", gap: 6, fontSize: 14 },
  chipList: { display: "flex", flexWrap: "wrap", gap: 6 },
  chip: { fontSize: 12, paddingBlock: 4, paddingInline: 10, borderRadius: 6, backgroundColor: "var(--bg)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  nearbyList: { display: "grid", gap: 4, fontSize: 13, color: "var(--muted)" },
  detailOpenInfo: {
    padding: 10,
    borderRadius: 10,
    fontSize: 13,
    backgroundColor: "color-mix(in srgb, var(--brand) 8%, var(--surface))",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "color-mix(in srgb, var(--brand) 24%, transparent)",
  },
});
