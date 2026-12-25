import { Hero3D } from "@/components/hero3d/Hero3D";
import * as stylex from "@stylexjs/stylex";
import { asLang, money } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import { getSite } from "@/lib/sites";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { LinkButton, Section } from "@/components/ui";
import { AMENITIES, HOTEL_INFO, HT, ROOMS, buildHotelJsonLd } from "@/sites/hotel/content";
import { AmenityIcon, ContourMapArt } from "@/sites/hotel/HotelArt";
import { HotelBooking, HotelRoomPickerButton } from "@/sites/hotel/HotelBooking";
import { Banner, Photo } from "@/components/Photo";
import { image, itemImage } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "hotel");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const site = getSite("hotel");
  const jsonLd = buildHotelJsonLd(lang, site.name[lang], site.summary[lang], `${BASE_URL}${pathOf(lang, "hotel")}`);

  return (
    <SiteShell lang={lang} site="hotel">
      <JsonLd data={jsonLd} />

      {/* Editorial Sanctuary Hero */}
      <section {...stylex.props(s.hero)}>
        <div {...stylex.props(s.heroInner)}>
          <div className={`rise ${stylex.props(s.heroCopy).className ?? ""}`}>
            <span {...stylex.props(s.eyebrow)}>{HT.eyebrow[lang]}</span>
            <h1 {...stylex.props(s.h1)}>{HT.heroTitle[lang]}</h1>
            <p {...stylex.props(s.heroLead)}>{HT.heroLead[lang]}</p>
            <div {...stylex.props(s.heroActions)}>
              <LinkButton href="#booking">{HT.ctaBook[lang]}</LinkButton>
              <LinkButton href="#rooms" variant="ghost">{HT.ctaRooms[lang]}</LinkButton>
            </div>
            <dl {...stylex.props(s.stats)}>
              <div {...stylex.props(s.statItem)}>
                <dt {...stylex.props(s.statLabel)}>{HT.statKeys[lang]}</dt>
                <dd {...stylex.props(s.statVal)}>{HOTEL_INFO.keys}</dd>
              </div>
              <div {...stylex.props(s.statItem)}>
                <dt {...stylex.props(s.statLabel)}>{HT.statElev[lang]}</dt>
                <dd {...stylex.props(s.statVal)}>{HOTEL_INFO.elevation[lang]}</dd>
              </div>
              <div {...stylex.props(s.statItem)}>
                <dt {...stylex.props(s.statLabel)}>{HT.statIn[lang]}</dt>
                <dd {...stylex.props(s.statVal)}>{HOTEL_INFO.checkinTime}</dd>
              </div>
              <div {...stylex.props(s.statItem)}>
                <dt {...stylex.props(s.statLabel)}>{HT.statOut[lang]}</dt>
                <dd {...stylex.props(s.statVal)}>{HOTEL_INFO.checkoutTime}</dd>
              </div>
            </dl>
          </div>
          <div className={`rise ${stylex.props(s.heroArtFrame).className ?? ""}`}>
            <Hero3D site="hotel" lang={lang} label={SCENE_ALT.hotel.hero[lang]}>
              <Photo src={image("hotel", "hero")} alt={SCENE_ALT.hotel.hero[lang]} w={1280} h={720} eager />
            </Hero3D>
          </div>
        </div>
      </section>

      <Banner src={image("hotel", "banner")} alt={SCENE_ALT.hotel.banner[lang]} />

      {/* Editorial Alternating Room Showcases (Server HTML) */}
      <Section id="rooms" title={HT.roomsTitle[lang]} lead={HT.roomsLead[lang]}>
        <div {...stylex.props(s.roomStack)}>
          {ROOMS.map((room, i) => (
            <article key={room.id} className={`reveal ${stylex.props(s.roomRow, i % 2 === 1 && s.roomRowAlt).className ?? ""}`}>
              <div {...stylex.props(s.roomMedia, i % 2 === 1 && s.roomMediaAlt)}>
                <Photo src={itemImage("hotel", room.id)} alt={room.name[lang]} />
              </div>
              <div {...stylex.props(s.roomBody)}>
                <div {...stylex.props(s.roomTop)}>
                  <span {...stylex.props(s.roomCode)}>{room.code}</span>
                  <span {...stylex.props(s.roomSub)}>{room.subtitle[lang]}</span>
                </div>
                <h3 {...stylex.props(s.roomName)}>{room.name[lang]}</h3>
                <p {...stylex.props(s.roomDesc)}>{room.description[lang]}</p>
                <div {...stylex.props(s.metaStrip)}>
                  <span>{room.sizeSqm} {HT.sqm[lang]}</span>
                  <span>•</span>
                  <span>{HT.guestsUnit[lang]} {room.maxGuests} {HT.people[lang]}</span>
                  <span>•</span>
                  <span>{room.bed[lang]}</span>
                </div>
                <ul {...stylex.props(s.chipList)}>
                  {room.highlights.map((h) => (
                    <li key={h.en} {...stylex.props(s.chip)}>{h[lang]}</li>
                  ))}
                </ul>
                <div {...stylex.props(s.roomFooter)}>
                  <div>
                    <strong {...stylex.props(s.price)}>{money(room.price, lang)}</strong>{" "}
                    <span {...stylex.props(s.perNight)}>{HT.perNight[lang]}</span>
                    <div {...stylex.props(s.wkndNote)}>{HT.weekendNote[lang]}{money(room.weekendExtra, lang)}</div>
                  </div>
                  <HotelRoomPickerButton roomId={room.id} label={HT.bookThisRoom[lang]} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Interactive Calendar & Sample Booking */}
      <Section id="booking" title={HT.bookingTitle[lang]} lead={HT.bookingLead[lang]}>
        <HotelBooking lang={lang} />
      </Section>

      {/* Sanctuary Amenities */}
      <Section id="amenities" title={HT.amenitiesTitle[lang]} lead={HT.amenitiesLead[lang]}>
        <div {...stylex.props(s.amenityGrid)}>
          {AMENITIES.map((a) => (
            <div key={a.key} className={`reveal ${stylex.props(s.amenityCell).className ?? ""}`}>
              <div {...stylex.props(s.amenityIcon)}><AmenityIcon type={a.key} /></div>
              <h3 {...stylex.props(s.amenityTitle)}>{a.title[lang]}</h3>
              <p {...stylex.props(s.amenityDesc)}>{a.desc[lang]}</p>
              <span {...stylex.props(s.amenityHours)}>{a.hours[lang]}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Location & Fictional Contact */}
      <Section id="visit" title={HT.visitTitle[lang]} lead={HT.visitLead[lang]}>
        <div className={`reveal ${stylex.props(s.visitGrid).className ?? ""}`}>
          <div {...stylex.props(s.mapFrame)}>
            <ContourMapArt lang={lang} />
          </div>
          <dl {...stylex.props(s.contactList)}>
            <div {...stylex.props(s.contactRow)}>
              <dt {...stylex.props(s.contactLabel)}>{HT.addressLabel[lang]}</dt>
              <dd {...stylex.props(s.contactVal)}>{HOTEL_INFO.address[lang]}</dd>
            </div>
            <div {...stylex.props(s.contactRow)}>
              <dt {...stylex.props(s.contactLabel)}>{HT.phoneLabel[lang]}</dt>
              <dd {...stylex.props(s.contactVal)}>{HOTEL_INFO.phone}</dd>
            </div>
            <div {...stylex.props(s.contactRow)}>
              <dt {...stylex.props(s.contactLabel)}>{HT.emailLabel[lang]}</dt>
              <dd {...stylex.props(s.contactVal)}>{HOTEL_INFO.email}</dd>
            </div>
            <div {...stylex.props(s.contactRow)}>
              <dt {...stylex.props(s.contactLabel)}>{HT.hoursLabel[lang]}</dt>
              <dd {...stylex.props(s.contactVal)}>{HOTEL_INFO.checkinTime} / {HOTEL_INFO.checkoutTime}</dd>
            </div>
          </dl>
        </div>
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  hero: {
    paddingBlock: { default: 64, "@media (max-width: 760px)": 36 },
    paddingInline: 20,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
    backgroundColor: "var(--bg)",
  },
  heroInner: {
    maxWidth: 1120,
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1.15fr) minmax(0, 0.85fr)", "@media (max-width: 860px)": "1fr" },
    gap: { default: 48, "@media (max-width: 860px)": 28 },
    alignItems: "center",
  },
  heroCopy: { display: "grid", gap: 20 },
  eyebrow: {
    fontSize: 12,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--brand)",
    fontWeight: 700,
  },
  h1: {
    fontFamily: '"Georgia", "Noto Sans Thai", "PingFang SC", serif',
    fontSize: "clamp(2rem, 4.6vw, 3.35rem)",
    lineHeight: 1.2,
    fontWeight: 700,
    color: "var(--ink)",
  },
  heroLead: { fontSize: "1.06rem", color: "var(--muted)", maxWidth: 540 },
  heroActions: { display: "flex", flexWrap: "wrap", gap: 12 },
  stats: {
    margin: 0,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
    gap: 14,
  },
  statItem: { display: "grid", gap: 2 },
  statLabel: { fontSize: 12, color: "var(--muted)" },
  statVal: { margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "var(--brand)" },
  heroArtFrame: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    boxShadow: "0 24px 56px color-mix(in srgb, var(--brand) 14%, transparent)",
    width: "100%",
  },
  roomStack: { display: "grid", gap: 36 },
  roomRow: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 0.95fr) minmax(0, 1.05fr)", "@media (max-width: 820px)": "1fr" },
    gap: { default: 32, "@media (max-width: 820px)": 18 },
    alignItems: "center",
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 28,
    padding: { default: 20, "@media (max-width: 520px)": 14 },
  },
  roomRowAlt: {
    gridTemplateColumns: { default: "minmax(0, 1.05fr) minmax(0, 0.95fr)", "@media (max-width: 820px)": "1fr" },
  },
  roomMedia: {
    overflow: "hidden",
    borderTopLeftRadius: 120,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
  },
  roomMediaAlt: {
    order: { default: 2, "@media (max-width: 820px)": 0 },
    borderTopLeftRadius: 20,
    borderTopRightRadius: 120,
  },
  roomBody: { display: "grid", gap: 14, padding: { default: 12, "@media (max-width: 520px)": 4 } },
  roomTop: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  roomCode: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.08em",
    paddingBlock: 3,
    paddingInline: 10,
    borderRadius: 99,
    backgroundColor: "color-mix(in srgb, var(--brand) 12%, transparent)",
    color: "var(--brand)",
  },
  roomSub: { fontSize: 13, color: "var(--muted)" },
  roomName: { fontFamily: '"Georgia", "Noto Sans Thai", "PingFang SC", serif', fontSize: "clamp(1.35rem, 2.6vw, 1.85rem)" },
  roomDesc: { color: "var(--muted)", fontSize: 15 },
  metaStrip: { display: "flex", flexWrap: "wrap", gap: 8, fontSize: 13, fontWeight: 600, color: "var(--ink)" },
  chipList: { display: "flex", flexWrap: "wrap", gap: 8 },
  chip: {
    fontSize: 12,
    paddingBlock: 5,
    paddingInline: 11,
    borderRadius: 99,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "var(--bg)",
  },
  roomFooter: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: "var(--line)",
  },
  price: { fontSize: "1.45rem", color: "var(--brand)" },
  perNight: { fontSize: 13, color: "var(--muted)" },
  wkndNote: { fontSize: 12, color: "var(--muted)" },
  amenityGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "var(--surface)",
  },
  amenityCell: {
    padding: 24,
    display: "grid",
    gap: 8,
    alignContent: "start",
    borderRightWidth: 1,
    borderRightStyle: "solid",
    borderRightColor: "var(--line)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
  },
  amenityIcon: { color: "var(--brand)", width: 44, height: 44, borderRadius: 99, display: "grid", placeItems: "center", backgroundColor: "color-mix(in srgb, var(--accent) 18%, transparent)" },
  amenityTitle: { fontSize: "1.08rem" },
  amenityDesc: { fontSize: 14, color: "var(--muted)" },
  amenityHours: { fontSize: 12, fontWeight: 600, color: "var(--brand)", marginTop: 4 },
  visitGrid: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr) minmax(0, 1fr)", "@media (max-width: 780px)": "1fr" },
    gap: 24,
    alignItems: "center",
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 24,
    padding: { default: 24, "@media (max-width: 520px)": 16 },
  },
  mapFrame: { borderRadius: 18, overflow: "hidden", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  contactList: { margin: 0, display: "grid", gap: 14 },
  contactRow: {
    display: "grid",
    gap: 2,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "dashed",
    borderBottomColor: "var(--line)",
  },
  contactLabel: { fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" },
  contactVal: { margin: 0, fontWeight: 600, overflowWrap: "anywhere" },
});
