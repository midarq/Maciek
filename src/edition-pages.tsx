import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { contact, labels, path } from './data'
import type { Locale, Localized } from './data'
import { edition, editionCopy, eventById, events2027, eventDistance, eventPath, highlightedStarts, registrationOpen, say, scheduleFilterOf, scheduleFilters, schedulePath, signupUrl, startSlot, text, triathlonVariants, variantStart } from './edition'
import type { Event2027, EventId, ScheduleFilter, ScheduleItem, TriathlonVariant } from './edition'
import { Icon, PageIntro, PageMeta, PartnerGroups } from './components'
import { srcSet } from './images'
import { localUrl } from './urls'
import { archivedSitePlan, archivalVideo, arrivalLater, childrenWaves, confirmations, reviewContent, routeLaps, ruleDocuments, showDetail } from './details'
import type { RouteMap, RuleDocument } from './details'
import { RuleDocumentArticle, RulesBundle, RulesDirectory, RulesFor } from './rules'
import { faq, firstTriathlon, kidsRuns } from './kids-runs'
import { photoCredit } from './partner-offer'

type Props = { lang: Locale }
const ui = say
// Znaczniki braków widać tylko w podglądzie roboczym; zwykły build pokazuje „Szczegóły wkrótce”.
const pendingLabel = (lang: Locale) => reviewContent ? ui(lang, 'Do uzupełnienia', 'Wird ergänzt') : ui(lang, 'Szczegóły wkrótce', 'Details folgen')
function TablePlaceholder({ lang }: Props) { return <span className="table-placeholder">{pendingLabel(lang)}</span> }
function Facts({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return <dl className="detail-list">{rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
}
function PendingDetails({ lang, fields }: Props & { fields: Localized[] }) {
  return <Facts rows={fields.map(field => ({ label: field[lang], value: <TablePlaceholder lang={lang} /> }))} />
}
function Paragraphs({ lang, items }: Props & { items: Localized[] | null }) {
  return items?.length ? <div className="prose-stack">{items.map((item, index) => <p key={index}>{item[lang]}</p>)}</div> : <p><Missing lang={lang} /></p>
}
export function Section({ id, eyebrow, title, children, className = '' }: { id?: string; eyebrow?: string; title: string; children: ReactNode; className?: string }) {
  return <section className={`section content-section${!title && !eyebrow ? ' content-section--plain' : ''} ${className}`} id={id}><div className="shell">{(eyebrow || title) && <header className="section-heading">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></header>}<div className="section-body">{children}</div></div></section>
}
function SectionNav({ lang, items, activeId, onSelect }: Props & { items: [string, string][]; activeId?: string | null; onSelect?: (id: string) => void }) {
  const { hash } = useLocation()
  return <nav className="section-nav shell" aria-label={labels[lang].sections}>{items.map(([id, title]) => <a href={`#${id}`} key={id} onClick={() => onSelect?.(id)} aria-current={(activeId === undefined ? hash.slice(1) : activeId) === id ? 'location' : undefined}>{title}</a>)}</nav>
}
export function ContentReviewNotice({ lang }: Props) {
  return reviewContent ? <div className="content-review-notice"><div className="shell">{ui(lang, 'Podgląd roboczy 2027 — propozycje tras, lokalizacji i świadczeń wymagają potwierdzenia organizatora.', 'Entwurf 2027 — Strecken, Orte und Leistungen müssen vom Veranstalter bestätigt werden.')} <Link to={path(lang, 'zawody/regulaminy')}>{ruleDocuments.every(document => document.url) ? labels[lang].rules : ui(lang, 'Projekty regulaminów', 'Reglemententwürfe')}</Link></div></div> : null
}
function ArchivalSitePlan({ lang }: Props) {
  return <figure className="site-plan-card"><a href={localUrl(archivedSitePlan)} target="_blank" rel="noopener noreferrer"><img src={localUrl(archivedSitePlan)} alt={ui(lang, 'Archiwalny plan: start, strefa zmian, meta i parking przy biurze', 'Archivierter Lageplan: Start, Wechselzone, Ziel und Parkplatz am Wettkampfbüro')} width="1400" height="910" loading="lazy" /></a><figcaption><strong>{ui(lang, 'Archiwalny plan sytuacyjny', 'Archivierter Lageplan')}</strong><span>{ui(lang, 'Materiał z poprzedniej edycji. Plan 2027 do uzupełnienia.', 'Material einer früheren Ausgabe. Lageplan 2027 wird ergänzt.')}</span><a href={localUrl(archivedSitePlan)} target="_blank" rel="noopener noreferrer">{ui(lang, 'Otwórz plan', 'Lageplan öffnen')}</a></figcaption></figure>
}
// Wyróżniona sekcja Sprintu (instrukcja A1). Przycisk prowadzi do formularza Sprintu.
function FirstTriathlon({ lang }: Props) {
  const copy = firstTriathlon, sprintRules = ruleDocuments.find(document => document.id === 'sprint')
  return <aside className="first-triathlon-panel" id="moj-pierwszy-triathlon" aria-labelledby="moj-pierwszy-triathlon-title">
    <figure className="first-triathlon-panel__photo"><img src={localUrl(copy.photo.src)} srcSet={srcSet(copy.photo.src)} sizes="(max-width: 767px) calc(100vw - 40px), 400px" width={copy.photo.width} height={copy.photo.height} alt={copy.photo.alt[lang]} loading="lazy" decoding="async" /><figcaption>{photoCredit(lang, copy.photo.credit)}</figcaption></figure>
    <p className="eyebrow">{copy.eyebrow[lang]}</p>
    <h3 id="moj-pierwszy-triathlon-title">{copy.title[lang]}</h3>
    <div className="prose-stack">{copy.paragraphs.map(paragraph => <p key={paragraph.pl}>{paragraph[lang]}</p>)}</div>
    <h4>{copy.offerTitle[lang]}</h4>
    <ul className="check-list">{copy.offer.map(item => <li key={item.pl}><Icon name="check" />{item[lang]}</li>)}</ul>
    <p className="first-triathlon-panel__call">{copy.call[lang]}</p>
    <SignupLink lang={lang} url={signupUrl('triathlon', 'sprint')} label={copy.button[lang]} open={registrationOpen('triathlon')} event="triathlon" variant="sprint" />
    <details className="first-triathlon-panel__rules"><summary>{copy.rulesTitle[lang]}</summary><ul>{copy.rules.map(rule => <li key={rule.pl}>{rule[lang]}</li>)}</ul>{sprintRules?.url && <a className="text-link" href={localUrl(sprintRules.url)}>{ui(lang, 'Regulamin Sprintu 4:18:4 (PDF) — części III–VI', 'Reglement Sprint 4:18:4 (PDF auf Polnisch) — Teile III–VI')}</a>}</details>
    <span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span>
  </aside>
}
export function Missing({ lang, what }: Props & { what?: string }) {
  return <span className="missing">{pendingLabel(lang)}{reviewContent && what ? `: ${what}` : ''}</span>
}
// Uwagi dla organizatora — tylko w podglądzie roboczym.
export function Unconfirmed({ lang, what }: Props & { what: string }) {
  return reviewContent ? <span className="unconfirmed">{ui(lang, 'Do potwierdzenia', 'Zu bestätigen')}: {what}</span> : null
}
// Przycisk zapisu do zewnętrznego formularza. Bez adresu: nieaktywny „Zapisy wkrótce”
// (bez pozornych linków); w podglądzie roboczym dodatkowo znacznik braku. Z adresem,
// ale przed otwarciem zapisów (open = false): „Zapisy wkrótce” z linkiem do Foxtera.
// event i variant trafiają do data-zawody / data-dystans: z nich statystyki liczą kliknięcia (src/tracking.ts).
export function SignupLink({ lang, url, label, compact = false, open = true, event, variant }: Props & { url: string | null; label?: string; compact?: boolean; open?: boolean; event?: string; variant?: string }) {
  const title = label || labels[lang].signup
  const soon = ui(lang, 'Zapisy wkrótce', 'Anmeldung in Kürze')
  if (url && !open) return <a className="button event-signup event-signup--soon" href={url} data-zawody={event} data-dystans={variant} title={ui(lang, 'Strona zawodów w Foxterze', 'Wettkampfseite bei Foxter')}>{soon}<Icon name="external" /></a>
  if (url) return <a className="button event-signup" href={url} data-zawody={event} data-dystans={variant}>{title}<Icon name="external" /></a>
  if (compact) return <p className="signup-placeholder">{title}: {soon}</p>
  return <div className="signup-state"><button className="button event-signup" type="button" disabled>{soon}</button>{reviewContent && <Missing lang={lang} what={ui(lang, `link do zapisów (${title})`, `Anmeldelink (${title})`)} />}</div>
}
export function SignupButton({ lang, event, variant, label, compact = false }: Props & { event: EventId; variant?: string; label?: string; compact?: boolean }) {
  return <SignupLink lang={lang} url={signupUrl(event, variant)} label={label} compact={compact} open={registrationOpen(event)} event={event} variant={variant} />
}
function FoxterNote({ lang }: Props) {
  return <p className="signup-note">{ui(lang, 'Zapisy prowadzi Foxter Sport — przejdziesz do serwisu foxter-sport.pl.', 'Die Anmeldung läuft über Foxter Sport — du wechselst zu foxter-sport.pl.')}</p>
}
function CardTitle({ lang, event }: Props & { event: Event2027 }) {
  const accent = event.titleAccent[lang]
  return <h3 className="race-card__title">{event.titleLines.map((line, index) => {
    const value = line[lang]
    const position = value.indexOf(accent)
    return <span className="race-card__title-line" key={index}>{position < 0 ? value : <>{value.slice(0, position)}<span className="race-card__title-accent">{accent}</span>{value.slice(position + accent.length)}</>}{index === 0 ? ' ' : null}</span>
  })}</h3>
}
// sizes: szerokość zdjęcia na karcie w danej siatce (strona główna albo zapisy).
function EventCard({ lang, event, sizes }: Props & { event: Event2027; sizes: string }) {
  const distance = eventDistance(event, lang)
  return <article className={`race-card race-card--${event.id}`}>
    <Link className="race-card__image" to={eventPath(event, lang)} aria-label={event.name[lang]}><img src={localUrl(event.image)} srcSet={srcSet(event.image)} sizes={sizes} alt="" width={event.imageWidth} height={event.imageHeight} loading="lazy" /><CardTitle lang={lang} event={event} /></Link><span className="race-card__stripe" aria-hidden="true" />
    <div className="race-card__body"><p className="race-card__date">{edition.weekend[lang]}</p><p className="race-card__description">{event.description[lang]}</p>{distance && <p className="race-card__distance">{distance}</p>}<div className="race-card__actions"><SignupButton lang={lang} event={event.id} /></div></div>
  </article>
}
export function Home2027({ lang }: Props) {
  return <><PageMeta lang={lang} title={ui(lang, 'Sportowy weekend w Lipianach 2027', 'Sportwochenende in Lipiany 2027')} description={editionCopy.heroLead[lang]} />
    <section className="home-hero" aria-labelledby="home-title">
      <div className="shell home-hero__inner"><div className="home-hero__content">
        <p className="hero-date">{edition.weekend[lang]}</p>
        <h1 id="home-title">{labels[lang].title}<br /><span>{labels[lang].titleEnd}</span></h1>
        <p className="home-hero__lead">{editionCopy.heroLead[lang]}</p>
        <div className="button-row"><Link className="button button--large" to={path(lang, 'zapisy')}>{labels[lang].signup}</Link><Link className="button button--outline-light" to={path(lang, 'harmonogram')}>{ui(lang, 'Zobacz harmonogram', 'Zum Zeitplan')}</Link></div>
      </div></div>
      <div className="home-hero__visual"><picture><source media="(max-width: 767px)" srcSet={srcSet(edition.heroMobileImage)} sizes="100vw" width="1536" height="1024" /><img className="home-hero__image" src={localUrl(edition.heroImage)} srcSet={srcSet(edition.heroImage)} sizes="100vw" width="1983" height="793" alt="" fetchPriority="high" /></picture><span className="home-hero__location"><Icon name="pin" />Lipiany</span></div>
      <div className="discipline-stripe" aria-hidden="true"><span /><span /><span /></div>
    </section>
    <section className="section races-section" id="zawody"><div className="shell"><header className="section-heading"><p className="eyebrow">{ui(lang, 'Wybierz swoją konkurencję', 'Wähle deine Disziplin')}</p><h2>{ui(lang, 'Zawody', 'Wettkämpfe')}</h2></header><div className="race-grid edition-race-grid">{events2027.map(event => <EventCard lang={lang} event={event} key={event.id} sizes="(max-width: 1199px) 50vw, (max-width: 1536px) 23vw, 360px" />)}</div></div></section>
    <NewsSection lang={lang} />
    <section className="section weekend-overview"><div className="shell">
      <header className="weekend-overview__heading"><p className="eyebrow">{ui(lang, 'Jeden weekend. Wiele powodów, by tu być.', 'Ein Wochenende. Viele Gründe, dabei zu sein.')}</p><h2>{ui(lang, 'Sport i spotkanie', 'Sport und Begegnung')}</h2></header>
      <div className="audience-grid">{[
        { slug: 'harmonogram', to: path(lang, 'harmonogram'), image: '/assets/img/weekend-program.jpg', imageSmall: '/assets/img/weekend-program-800.jpg', height: 933, title: ui(lang, 'Harmonogram weekendu', 'Zeitplan des Wochenendes'), accent: ui(lang, 'Harmonogram', 'Zeitplan'), copy: ui(lang, 'Godziny startów obu dni. W sobotę od 15:00 rodzinny festyn i bezpłatne biegi dzieci.', 'Startzeiten an beiden Tagen. Am Samstag ab 15:00 Uhr Familienfest und kostenlose Kinderläufe.') },
        { slug: 'dla-zawodnika', to: `${path(lang, 'informacje')}#pakiety`, image: '/assets/img/tresc/290691924_571654034329279_7826286303397459888_n.jpg', imageSmall: '/assets/img/tresc/290691924_571654034329279_7826286303397459888_n-w800.jpg', height: 934, title: ui(lang, 'Dla zawodnika', 'Für Teilnehmer'), accent: ui(lang, 'zawodnika', 'Teilnehmer'), copy: ui(lang, 'Przygotuj swój start. Pakiety, sprzęt, dojazd i kontakt w jednym miejscu.', 'Bereite deinen Start vor. Unterlagen, Ausrüstung, Anreise und Kontakt an einem Ort.') },
        { slug: 'dla-kibica', to: `${path(lang, 'informacje')}#kibice`, image: '/assets/img/weekend-spectators.jpg', imageSmall: '/assets/img/weekend-spectators-800.jpg', height: 933, title: ui(lang, 'Dla kibica', 'Für Zuschauer'), accent: ui(lang, 'kibica', 'Zuschauer'), copy: ui(lang, 'Zaplanuj sportowy weekend z bliskimi. Sprawdź harmonogram i informacje dla kibiców.', 'Plane ein Sportwochenende mit deinen Liebsten. Zeitplan und Informationen für Zuschauer.') },
      ].map(item => {
        const accentStart = item.title.indexOf(item.accent)
        return <Link className={`race-card audience-card audience-card--${item.slug}`} to={item.to} key={item.slug}>
          <div className="race-card__image audience-card__image"><img src={localUrl(item.image)} srcSet={srcSet(item.image) ?? `${localUrl(item.imageSmall)} 800w, ${localUrl(item.image)} 1400w`} sizes="(max-width: 767px) 45vw, (max-width: 1536px) 30vw, 464px" width="1400" height={item.height} alt="" loading="lazy" decoding="async" /><h3 className="race-card__title">{item.title.slice(0, accentStart)}<span className="race-card__title-accent">{item.accent}</span>{item.title.slice(accentStart + item.accent.length)}</h3></div>
          <span className="race-card__stripe" aria-hidden="true" />
          <div className="race-card__body"><p className="race-card__description">{item.copy}</p></div>
        </Link>
      })}</div>
    </div></section>
    <section className="partners-section"><div className="shell"><PartnerGroups lang={lang} /></div></section>
  </>
}
// Nowości 2027 (instrukcje A1 i A2): klasyfikacja debiutantów i bezpłatne biegi dzieci.
function NewsCards({ lang }: Props) {
  return <div className="news-grid">
    <article className="news-card news-card--first"><p className="eyebrow">{ui(lang, 'Nowość 2027 · Sprint 4:18:4', 'Neu 2027 · Sprint 4:18:4')}</p><h3>{firstTriathlon.eyebrow[lang]}</h3><p>{firstTriathlon.short[lang]}</p><Link className="text-link" to={`${path(lang, 'zawody/triathlon-lipiany')}#sprint`}>{ui(lang, 'Poznaj zasady', 'Zu den Regeln')}<Icon /></Link></article>
    <article className="news-card news-card--kids"><p className="eyebrow">{ui(lang, 'Sobota, 12 czerwca · udział bezpłatny', 'Samstag, 12. Juni · kostenlos')}</p><h3>{kidsRuns.title[lang]}</h3><p>{kidsRuns.description[lang]} {ui(lang, 'Start od 16:45, limit 150 dzieci.', 'Start ab 16:45 Uhr, maximal 150 Kinder.')}</p><Link className="text-link" to={path(lang, kidsRuns.slug)}>{ui(lang, 'Zobacz szczegóły', 'Mehr erfahren')}<Icon /></Link></article>
  </div>
}
function NewsSection({ lang }: Props) {
  return <section className="section news-section"><div className="shell"><header className="section-heading"><p className="eyebrow">{ui(lang, 'Nowości 2027', 'Neu 2027')}</p><h2>{ui(lang, 'Dla debiutantów i najmłodszych', 'Für Einsteiger und die Jüngsten')}</h2></header><NewsCards lang={lang} /></div></section>
}
function dayName(date: string, lang: Locale) { return edition.days.find(day => day.date === date)?.name[lang] || new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'de-DE', { dateStyle: 'long' }).format(new Date(`${date}T12:00:00`)) }
function Slot({ lang, id }: Props & { id: string }) {
  const row = variantStart(id)
  return <div className="start-slot"><p className="eyebrow">{id === 'dzieci' ? ui(lang, 'Początek rywalizacji', 'Wettkampfbeginn') : ui(lang, 'Start', 'Start')}</p><strong>{row?.time || <TablePlaceholder lang={lang} />}</strong>{row?.day && <span>{dayName(row.day, lang)}</span>}{row?.place && <p>{row.place[lang]}</p>}</div>
}
function Emphasis({ value }: { value: string }) {
  return <>{value.split('**').map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</>
}
function ImportantNotes({ lang }: Props) {
  const notes = edition.days.flatMap(day => day.notes || [])
  return notes.length ? <aside className="schedule-notes" aria-labelledby="wazne-informacje"><h2 id="wazne-informacje">{ui(lang, 'Ważne informacje', 'Wichtige Hinweise')}</h2><ul>{notes.map(note => <li key={note.pl}><Emphasis value={note[lang]} /></li>)}</ul></aside> : null
}
export function Schedule({ lang, rows }: Props & { rows: ScheduleItem[] }) {
  const days = [...new Set(rows.map(row => row.day))]
  if (days.length > 1) return <div className="schedule-groups">{days.map(day => <section key={day || 'other'}><h3>{day ? dayName(day, lang) : ui(lang, 'Pozostałe punkty', 'Weitere Programmpunkte')}</h3><Schedule lang={lang} rows={rows.filter(row => row.day === day)} /></section>)}</div>
  const startMinutes = (row: ScheduleItem) => { const match = row.time?.match(/(\d{1,2}):(\d{2})/); return match ? Number(match[1]) * 60 + Number(match[2]) : Infinity }
  const sorted = [...rows].sort((a, b) => startMinutes(a) - startMinutes(b))
  return <div className="schedule-table schedule-list"><table><thead><tr><th scope="col">{ui(lang, 'Godzina', 'Uhrzeit')}</th><th scope="col">{ui(lang, 'Wydarzenie', 'Programmpunkt')}</th><th scope="col">{ui(lang, 'Miejsce', 'Ort')}</th></tr></thead><tbody>{sorted.length ? sorted.map(row => <tr key={row.id} className={highlightedStarts.includes(row.id) ? 'schedule-row--start' : undefined}><td className="schedule-time">{row.time?.replace('od ', lang === 'de' ? 'ab ' : 'od ').replace('do ', lang === 'de' ? 'bis ' : 'do ') || <TablePlaceholder lang={lang} />}</td><td className="schedule-name">{row.name[lang]}</td><td className="schedule-place">{row.place?.[lang] || <TablePlaceholder lang={lang} />}</td></tr>) : <tr><td><TablePlaceholder lang={lang} /></td></tr>}</tbody></table></div>
}
function MapGallery({ lang, maps }: Props & { maps: RouteMap[] }) {
  if (!maps.length) return <p><Missing lang={lang} what={ui(lang, 'mapy trasy', 'Streckenkarten')} /></p>
  return <div className={`route-map-grid${maps.length === 1 ? ' route-map-grid--single' : ''}`}>{maps.map(map => <figure className="route-map" key={map.id}><a className="route-map__image" href={localUrl(map.url)} target="_blank" rel="noopener noreferrer" aria-label={`${map.name[lang]} — ${ui(lang, 'powiększ', 'vergrößern')}`}><img src={localUrl(map.url)} alt={map.alt[lang]} width="1169" height="826" loading="lazy" decoding="async" /></a><figcaption><strong>{map.name[lang]}</strong><a href={localUrl(map.url)} download>{ui(lang, 'Pobierz mapę', 'Karte herunterladen')}</a></figcaption></figure>)}</div>
}
function VariantMaps({ lang, variant }: Props & { variant: 'sprint' | 'olimpijka' }) {
  return <div className="variant-maps"><h3>{ui(lang, 'Mapy trasy', 'Streckenkarten')}</h3>{showDetail('triathlonRoutes') && <p>{routeLaps[variant][lang]}</p>}<MapGallery lang={lang} maps={edition.resources.triathlon.maps.filter(map => map.variant === variant)} /></div>
}
function WaterRoute({ lang, distance }: Props & { distance: string }) {
  return distance === '1000' ? <>{showDetail('openWater1000Route') && <p>{ui(lang, 'Jedna pętla o długości 1000 m wyznaczona bojami.', 'Eine mit Bojen markierte Runde über 1000 m.')}</p>}<MapGallery lang={lang} maps={edition.resources['open-water'].maps.filter(map => map.variant === '1000')} /></> : <PendingDetails lang={lang} fields={[text('Liczba i długość pętli', 'Anzahl und Länge der Runden'), text('Kierunek opływania boi', 'Schwimmrichtung und Reihenfolge der Bojen'), text('Mapa 3000 m', 'Streckenkarte 3000 m')]} />
}
function Resources({ lang, event, routeOnly = false, maps = true, route = true, documents = true, facts = false }: Props & { event: EventId; routeOnly?: boolean; maps?: boolean; route?: boolean; documents?: boolean; facts?: boolean }) {
  const data = edition.resources[event]
  return <div className="event-resources">{route && <div className="course-description"><h3>{ui(lang, 'Trasa', 'Strecke')}</h3>{data.routeDescription ? <p>{data.routeDescription[lang]}</p> : <Missing lang={lang} what={ui(lang, 'opis trasy', 'Streckenbeschreibung')} />}</div>}
    {maps && (event === 'triathlon' ? <>{(['sprint', 'olimpijka'] as const).map(variant => <VariantMaps key={variant} lang={lang} variant={variant} />)}</> : event === 'open-water' ? <div className="resource-grid">{edition.openWaterDistances.map(distance => <section className="info-panel" key={distance}><h3>{distance} m</h3><WaterRoute lang={lang} distance={distance} /></section>)}</div> : <MapGallery lang={lang} maps={data.maps} />)}
    <div className="resource-grid">{!routeOnly && <section className="info-panel"><h3>{ui(lang, 'Pakiet startowy', 'Startpaket')}</h3><Paragraphs lang={lang} items={data.package} /></section>}{documents && <section className="info-panel"><h3>{ui(lang, 'Regulaminy', 'Reglement')}</h3><RulesFor lang={lang} event={event} facts={facts} /></section>}</div>
  </div>
}
function EventHero({ lang, event }: Props & { event: Event2027 }) {
  return <PageIntro lang={lang} title={event.name[lang]} parent={competitionsCrumb(lang)} lead={event.description[lang]} image={event.image} tone={event.id} meta={eventDistance(event, lang)}><div className="button-row"><SignupButton lang={lang} event={event.id} /><Link className="text-link" to={schedulePath(lang, scheduleFilters.find(filter => filter.signup === event.id)?.id)}>{ui(lang, 'Harmonogram zawodów', 'Zeitplan des Wettkampfs')}</Link></div>{signupUrl(event.id) && <FoxterNote lang={lang} />}</PageIntro>
}
function Preparation({ lang, event, documents = true }: Props & { event: EventId; documents?: boolean }) {
  return <Section title={ui(lang, 'Przed startem', 'Vor dem Start')}><Resources lang={lang} event={event} maps={false} route={false} documents={documents} facts /><Link className="text-link" to={`${path(lang, 'informacje')}#pakiety`}>{ui(lang, 'Odbiór pakietów, dojazd i przygotowanie do startu', 'Startunterlagen, Anreise und Vorbereitung')}</Link></Section>
}
export function Event2027Page({ lang, event }: Props & { event: Event2027 }) {
  return <><PageMeta lang={lang} title={`${event.name[lang]} 2027`} description={event.description[lang]} /><CompetitionTabs lang={lang} current={event.slug} /><EventHero lang={lang} event={event} />{event.id === 'triathlon' ? <TriathlonContent lang={lang} /> : <>{event.id === 'open-water' ? <OpenWaterContent lang={lang} /> : <RunningContent lang={lang} />}<Preparation lang={lang} event={event.id} />{event.id === 'bieg' && <RunningArchive lang={lang} />}</>}</>
}
function VariantPanel({ lang, id, title, distance, open, onToggle, children }: Props & {
  id: TriathlonVariant; title: string; distance: string; open: boolean; onToggle: () => void; children: ReactNode
}) {
  return <section className="variant-accordion__item" id={id} data-open={open || undefined}>
    <h2><button className="variant-accordion__toggle" id={`${id}-toggle`} type="button" aria-expanded={open} aria-controls={`${id}-panel`} onClick={onToggle}>
      <span className="variant-accordion__name">{title}</span>
      <span className="variant-accordion__distance"><span className="variant-accordion__label">{ui(lang, 'Pływanie / rower / bieg', 'Schwimmen / Rad / Laufen')}</span><span>{distance}</span></span>
      <span className="variant-accordion__time"><span className="variant-accordion__label">{id === 'dzieci' ? ui(lang, 'Początek', 'Beginn') : 'Start'}</span><span>{variantStart(id)?.time || <TablePlaceholder lang={lang} />}</span></span>
      <span className="variant-accordion__symbol" aria-hidden="true" />
    </button></h2>
    <div className="variant-accordion__panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-toggle`} hidden={!open}>{children}</div>
  </section>
}
function VariantPreparation({ lang, variant }: Props & { variant: 'sprint' | 'olimpijka' | 'sztafety' }) {
  return <div className="variant-preparation">
    <section className="info-panel"><h3>{ui(lang, 'Pakiet startowy', 'Startpaket')}</h3><Paragraphs lang={lang} items={edition.resources.triathlon.package} /><Link className="text-link" to={`${path(lang, 'informacje')}#pakiety`}>{ui(lang, 'Odbiór pakietów, dojazd i przygotowanie do startu', 'Startunterlagen, Anreise und Vorbereitung')}</Link></section>
    <section className="info-panel"><h3>{ui(lang, 'Regulamin i zapisy', 'Reglement und Anmeldung')}</h3>{variant === 'sztafety' ? <><RulesFor lang={lang} event="triathlon" variant="sztafeta-sprint" facts /><RulesFor lang={lang} event="triathlon" variant="sztafeta-olimpijska" facts /></> : <RulesFor lang={lang} event="triathlon" variant={variant} facts />}<SignupButton compact lang={lang} event="triathlon" variant={variant} /></section>
  </div>
}
function TriathlonContent({ lang }: Props) {
  const { hash } = useLocation()
  const panelForHash = (value: string): TriathlonVariant | null => ['sprint', 'olimpijka', 'sztafety', 'dzieci'].includes(value.slice(1)) ? value.slice(1) as TriathlonVariant : null
  const [active, setActive] = useState<TriathlonVariant | null>(() => panelForHash(hash))
  useEffect(() => { setActive(panelForHash(hash)) }, [hash])
  const toggle = (id: TriathlonVariant) => () => setActive(current => current === id ? null : id)
  const childCourse = edition.children.categories[0]
  return <><SectionNav lang={lang} activeId={active} onSelect={id => setActive(panelForHash(`#${id}`))} items={[["sprint", 'Sprint'], ['olimpijka', ui(lang, 'Olimpijka', 'Olympisch')], ['sztafety', ui(lang, 'Sztafety', 'Staffeln')], ['dzieci', ui(lang, 'Dzieci i młodzież', 'Kinder und Jugendliche')]]} />
    <Section title={ui(lang, 'Trasa i start', 'Strecke und Start')}><Facts rows={[
      { label: ui(lang, 'Termin', 'Termin'), value: `${dayName(startSlot('sprint')!.day!, lang)} ${edition.year}` },
      { label: ui(lang, 'Miejsce startu', 'Startort'), value: edition.resources.triathlon.startPlace?.[lang] || <TablePlaceholder lang={lang} /> },
    ]} /><p className="edition-prose triathlon-course">{edition.resources.triathlon.routeDescription?.[lang] || <Missing lang={lang} what={ui(lang, 'opis trasy', 'Streckenbeschreibung')} />}</p><p className="first-triathlon-note"><strong>{firstTriathlon.eyebrow[lang]}.</strong> {firstTriathlon.short[lang]} <a href="#sprint" onClick={() => setActive('sprint')}>{ui(lang, 'Szczegóły w części Sprint', 'Details im Abschnitt Sprint')}</a></p></Section>
    <Section title="" className="triathlon-options"><div className="variant-accordion">
      {triathlonVariants.map(variant => <VariantPanel lang={lang} id={variant.id} key={variant.id} title={variant.name[lang]} distance={variant.distances.map(distance => distance.value.replaceAll(' ', '\u00a0')).join(' / ')} open={active === variant.id} onToggle={toggle(variant.id)}>
        <p className="edition-prose">{variant.description[lang]}</p>
        <dl className="distance-grid">{variant.distances.map(distance => <div key={distance.name.pl}><dt>{distance.name[lang]}</dt><dd>{distance.value}</dd></div>)}</dl>
        <div className="variant-info"><Slot lang={lang} id={variant.id} /></div>{variant.id === 'sprint' && <FirstTriathlon lang={lang} />}
        <VariantMaps lang={lang} variant={variant.id} /><VariantPreparation lang={lang} variant={variant.id} />
      </VariantPanel>)}
      <VariantPanel lang={lang} id="sztafety" title={ui(lang, 'Sztafety', 'Staffeln')} distance={ui(lang, 'Sprint lub olimpijka', 'Sprint oder olympische Distanz')} open={active === 'sztafety'} onToggle={toggle('sztafety')}>
        <p className="edition-prose">{editionCopy.relay[lang]}</p><Slot lang={lang} id="sztafety" />
        <div className="resource-grid"><section className="info-panel"><h3>{ui(lang, 'Warianty', 'Varianten')}</h3><Paragraphs lang={lang} items={edition.relay.variants} /></section><section className="info-panel"><h3>{ui(lang, 'Zespół i zgłoszenia', 'Team und Anmeldung')}</h3>{edition.relay.teamComposition ? <p>{edition.relay.teamComposition[lang]}</p> : <Missing lang={lang} />}{edition.relay.rules && <p>{edition.relay.rules[lang]}</p>}</section></div>
        {triathlonVariants.map(variant => <section className="relay-course" key={variant.id}><h3>{variant.name[lang]}</h3><VariantMaps lang={lang} variant={variant.id} /></section>)}
        <VariantPreparation lang={lang} variant="sztafety" />
      </VariantPanel>
      <VariantPanel lang={lang} id="dzieci" title={ui(lang, 'Dzieci i młodzież', 'Kinder und Jugendliche')} distance={childCourse ? `${[childCourse.swim, childCourse.bike, childCourse.run].map(value => value.replaceAll(' ', '\u00a0')).join(' / ')}${reviewContent && !confirmations.childrenCategories ? ui(lang, ' · propozycja', ' · Vorschlag') : ''}` : ui(lang, 'Do potwierdzenia', 'Zu bestätigen')} open={active === 'dzieci'} onToggle={toggle('dzieci')}>
        <p className="edition-prose">{editionCopy.children[lang]}</p><div className="children-table"><table><thead><tr>{[ui(lang, 'Kategoria', 'Altersklasse'), ui(lang, 'Wiek', 'Alter'), ui(lang, 'Roczniki', 'Jahrgänge'), ui(lang, 'Pływanie', 'Schwimmen'), ui(lang, 'Rower', 'Rad'), ui(lang, 'Bieg', 'Laufen'), ui(lang, 'Start', 'Start')].map(title => <th scope="col" key={title}>{title}</th>)}</tr></thead><tbody>{edition.children.categories.length ? edition.children.categories.map(row => <tr key={row.age}><th scope="row">{row.name[lang]}</th><td data-label={ui(lang, 'Wiek', 'Alter')}>{row.age}</td><td data-label={ui(lang, 'Roczniki', 'Jahrgänge')}>{row.birthYears}</td><td data-label={ui(lang, 'Pływanie', 'Schwimmen')}>{row.swim}</td><td data-label={ui(lang, 'Rower', 'Rad')}>{row.bike}</td><td data-label={ui(lang, 'Bieg', 'Laufen')}>{row.run}</td><td data-label={ui(lang, 'Start', 'Start')}>{row.start[lang]}</td></tr>) : <tr><td colSpan={7}><TablePlaceholder lang={lang} /></td></tr>}</tbody></table></div>{edition.children.categories.length > 0 && <p className="children-waves">{childrenWaves[lang]}</p>}<div className="resource-grid"><div><Slot lang={lang} id="dzieci" /></div><section className="info-panel"><h3>{ui(lang, 'Dla rodzica i opiekuna', 'Für Eltern und Begleitpersonen')}</h3>{edition.children.guardianRules ? <p>{edition.children.guardianRules[lang]}</p> : <Missing lang={lang} />}</section></div><Resources lang={lang} event="dzieci" facts /><SignupButton compact lang={lang} event="dzieci" />
      </VariantPanel>
    </div></Section>
  </>
}
function OpenWaterContent({ lang }: Props) {
  const data = edition.resources['open-water']
  return <><Section title={ui(lang, 'Trasa i sprzęt', 'Strecke und Ausrüstung')}><div className="resource-grid"><div><p>{data.routeDescription?.[lang] || <Missing lang={lang} />}</p>{data.startPlace && <p className="location-line">{data.startPlace[lang]}</p>}</div><div className="info-panel"><h3>{ui(lang, 'Co zabrać', 'Was mitnehmen')}</h3><Paragraphs lang={lang} items={data.equipment} /></div></div>{!edition.openWaterDistancesConfirmed && <Unconfirmed lang={lang} what={ui(lang, 'program 2027 przewiduje 1000 m i 3000 m; poprzednia edycja miała 1000 m i 5000 m', 'Das Programm 2027 sieht 1000 m und 3000 m vor; die letzte Ausgabe hatte 1000 m und 5000 m')} />}</Section><Section title={ui(lang, 'Dystanse', 'Distanzen')}><div className="water-distances">{edition.openWaterDistances.map(distance => <section className="distance-option" id={`dystans-${distance}`} key={distance}><h3>{distance} m</h3><p>{distance === '1000' ? ui(lang, 'Krótszy z dwóch dystansów pływackich.', 'Die kürzere der beiden Schwimmdistanzen.') : ui(lang, 'Dłuższe wyzwanie na wodach otwartych.', 'Die längere Freiwasser-Herausforderung.')}</p><Slot lang={lang} id={distance} /><WaterRoute lang={lang} distance={distance} /><SignupButton compact lang={lang} event="open-water" variant={distance} /></section>)}</div></Section></>
}
function RunningContent({ lang }: Props) {
  const data = edition.resources.bieg
  return <><Section title={ui(lang, 'Trasa i start', 'Strecke und Start')}><div className="resource-grid"><div><p>{data.routeDescription?.[lang] || <Missing lang={lang} />}</p><p className="edition-prose">{edition.running.memorial || editionCopy.memorial[lang]}</p><PendingDetails lang={lang} fields={[text('Mapa trasy', 'Streckenkarte')]} /></div><div><Slot lang={lang} id="bieg" /><Facts rows={[{ label: ui(lang, 'Dystans', 'Distanz'), value: edition.running.distance || <TablePlaceholder lang={lang} /> }, { label: ui(lang, 'Start i meta', 'Start und Ziel'), value: data.startPlace?.[lang] || <TablePlaceholder lang={lang} /> }]} /></div></div></Section></>
}
function RunningArchive({ lang }: Props) {
  return <Section title={ui(lang, 'Film z zawodów', 'Wettkampffilm')} eyebrow={ui(lang, 'Archiwum', 'Archiv')}><figure className="archival-video"><video controls playsInline preload="none" poster={localUrl('/assets/img/home-bieg-clean.webp')} aria-label={ui(lang, 'Bieg nad Wądołem — film archiwalny', 'Lauf am Wądół — Archivfilm')}><source src={localUrl(archivalVideo)} type="video/mp4" /><a href={localUrl(archivalVideo)}>{ui(lang, 'Otwórz film', 'Film öffnen')}</a></video><figcaption>{ui(lang, 'Materiał z poprzedniej edycji.', 'Material einer früheren Ausgabe.')}</figcaption></figure></Section>
}
// Harmonogram weekendu: sobota po lewej, niedziela po prawej (na telefonie pod sobą).
// Zwarta lista: pionowy pasek w kolorze zawodów, miejsce na szaro obok nazwy (bez „, Lipiany”), starty pogrubione.
const weekendStarts = ['1000', '3000', 'bieg', 'biegi-dzieci', ...highlightedStarts]
const scheduleMinutes = (row: ScheduleItem) => { const match = row.time?.match(/(\d{1,2}):(\d{2})/); return match ? Number(match[1]) * 60 + Number(match[2]) : Infinity }
const scheduleTime = (row: ScheduleItem, lang: Locale) => row.time?.replace(/^od /, ui(lang, 'od ', 'ab ')).replace(/^do /, ui(lang, 'do ', 'bis ')).replace(/^ok\. /, ui(lang, 'ok. ', 'ca. '))
function WeekendSchedule({ lang, rows, notes, pick }: Props & { rows: ScheduleItem[]; notes: boolean; pick: ReactNode }) {
  const locale = lang === 'pl' ? 'pl-PL' : 'de-DE'
  const days = edition.days.filter(day => rows.some(row => row.day === day.date))
  return <><div className="weekend-schedule" style={{ '--days': days.length } as CSSProperties}>{days.map(day => {
    const date = new Date(`${day.date}T12:00:00`), dayRows = rows.filter(row => row.day === day.date).sort((a, b) => scheduleMinutes(a) - scheduleMinutes(b))
    return <section className="weekend-schedule__day" id={day.date} key={day.date} aria-labelledby={`${day.date}-title`}>
      <div className="weekend-schedule__head"><h2 className="weekend-schedule__title" id={`${day.date}-title`}><span className="weekend-schedule__weekday">{new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date)}</span> <span className="weekend-schedule__date">{new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(date)}</span></h2>{pick}</div>
      <ol className="weekend-schedule__list">{dayRows.map(row => <li key={row.id} className={`weekend-schedule__row schedule-tone--${scheduleFilterOf(row).id}${weekendStarts.includes(row.id) ? ' is-start' : ''}`}>
        <span className="weekend-schedule__time">{scheduleTime(row, lang) || <TablePlaceholder lang={lang} />}</span>
        <span className="weekend-schedule__what"><span className="weekend-schedule__name">{row.name[lang]}</span>{row.place && <span className="weekend-schedule__place">{row.place[lang].replace(/,\s*Lipiany$/, '')}</span>}</span>
      </li>)}</ol>
    </section>
  })}</div>
  {notes && <ImportantNotes lang={lang} />}</>
}
// Filtr zawodów w tej samej linijce co nazwa dnia: jeden przycisk po prawej, rozwija granatową listę kategorii.
// Na komputerze widać go tylko przy ostatnim dniu (prawy koniec wiersza), na telefonie przy każdym dniu.
type ScheduleFilterItem = (typeof scheduleFilters)[number]
function SchedulePick({ lang, active, choose }: Props & { active: ScheduleFilterItem | null; choose: (id: ScheduleFilter | null) => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (event: Event) => { if (event instanceof KeyboardEvent ? event.key === 'Escape' : !box.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', close)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close) }
  }, [open])
  const all = ui(lang, 'Wszystko', 'Alles')
  const options: { id: ScheduleFilter | null; label: string }[] = [{ id: null, label: all }, ...scheduleFilters.map(filter => ({ id: filter.id, label: filter.label[lang] }))]
  return <div className="schedule-pick" ref={box}>
    <button type="button" className={`schedule-pick__button${active ? ` schedule-tone--${active.id}` : ''}`} aria-expanded={open} aria-label={`${ui(lang, 'Pokaż', 'Anzeigen')}: ${active ? active.label[lang] : all}`} onClick={() => setOpen(!open)}>
      {active ? <span className="schedule-pick__dot" aria-hidden="true" /> : <svg className="schedule-pick__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6 7.5V19l-4-2v-4.5z" /></svg>}
      <span className="schedule-pick__label">{active ? active.label[lang] : all}</span>
      <svg className="schedule-pick__chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
    </button>
    {open && <ul className="schedule-pick__menu">{options.map(option => <li key={option.id || 'all'}>
      <button type="button" className={`schedule-pick__option schedule-tone--${option.id || 'all'}`} aria-pressed={(active?.id || null) === option.id} onClick={() => { setOpen(false); choose(option.id) }}><span className="schedule-pick__dot" aria-hidden="true" />{option.label}</button>
    </li>)}</ul>}
  </div>
}
// Harmonogram całego weekendu z filtrem zawodów (?zawody=…). Nazwy dni z filtrem przyklejają się przy przewijaniu.
// Opis festynu jest na stronie Zawodnik i kibic (#kibice).
export function Harmonogram2027({ lang }: Props) {
  const [params, setParams] = useSearchParams()
  const list = useRef<HTMLElement>(null)
  const active = scheduleFilters.find(filter => filter.id === params.get('zawody')) || null
  const rows = active ? edition.schedule.filter(row => active.events.includes(row.event)) : edition.schedule
  const choose = (id: ScheduleFilter | null) => {
    const next = new URLSearchParams(params); if (id) next.set('zawody', id); else next.delete('zawody')
    setParams(next, { replace: true, preventScrollReset: true })
    // Przewinięty w dół wraca na początek listy, bo inna kategoria może być krótsza.
    if (list.current && list.current.getBoundingClientRect().top < 0) list.current.scrollIntoView()
  }
  const notes = !active || active.id === 'triathlon-lipiany' || active.id === 'dzieci'
  // ROBOCZE (19.12): ?filtr=rog = filtr jako pływający przycisk w prawym dolnym rogu zamiast w linijce z datą.
  const corner = params.get('filtr') === 'rog', pick = <SchedulePick lang={lang} active={active} choose={choose} />
  return <><PageMeta lang={lang} title={ui(lang, 'Harmonogram 2027', 'Zeitplan 2027')} /><PageIntro lang={lang} title={ui(lang, 'Harmonogram weekendu', 'Zeitplan des Wochenendes')} crumb={labels[lang].program} image="/assets/img/weekend-program.jpg" />
    <section className="section weekend-schedule-section" ref={list}><div className="shell">
      <WeekendSchedule lang={lang} rows={rows} notes={false} pick={corner ? null : pick} />
      {corner && <div className="schedule-corner">{pick}</div>}
      {notes && <ImportantNotes lang={lang} />}
    </div></section>
  </>
}

// Zakładka „Zawody”: przegląd wszystkich startów, podstrony zawodów i regulaminy pod wspólnym wyborem u góry.
export const competitionsCrumb = (lang: Locale) => ({ label: ui(lang, 'Zawody', 'Wettkämpfe'), to: path(lang, 'zawody') })
export function CompetitionTabs({ lang, current }: Props & { current: string }) {
  const day = (id: string) => dayName(startSlot(id)!.day!, lang)
  const tabs = [
    { slug: 'zawody', tone: 'all', label: ui(lang, 'Wszystkie starty', 'Alle Starts'), note: edition.weekend[lang] },
    ...events2027.filter(event => event.id !== 'dzieci').map(event => ({ slug: event.slug, tone: event.id, label: event.name[lang], note: day(event.id === 'triathlon' ? 'sprint' : event.id === 'open-water' ? '1000' : 'bieg') })),
    { slug: kidsRuns.slug, tone: 'biegi-dzieci', label: kidsRuns.name[lang], note: day('biegi-dzieci') },
    { slug: 'zawody/regulaminy', tone: 'rules', label: labels[lang].rules, note: ui(lang, 'Wszystkie dokumenty PDF', 'Alle Dokumente als PDF') },
  ]
  // Na wąskim ekranie pasek przewija się w bok: wybrana zakładka ma być widoczna od razu.
  const list = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const element = list.current, active = element?.querySelector('[aria-current="page"]')
    if (element && active && element.scrollWidth > element.clientWidth) element.scrollLeft += active.getBoundingClientRect().left - element.getBoundingClientRect().left - parseFloat(getComputedStyle(element).paddingLeft)
  }, [current])
  return <nav className="competition-tabs" aria-label={ui(lang, 'Wybierz zawody', 'Wettkampf wählen')}><ul className="shell competition-tabs__list" ref={list}>{tabs.map(tab => <li key={tab.slug}><Link className={`competition-tab competition-tab--${tab.tone}`} to={path(lang, tab.slug)} aria-current={tab.slug === current ? 'page' : undefined}><span className="competition-tab__name">{tab.label}</span><span className="competition-tab__note">{tab.note}</span></Link></li>)}</ul></nav>
}
// Wszystkie starty w jednej tabeli: dzień, godzina, dystans, regulamin i odnośnik do szczegółów.
function StartsOverview({ lang }: Props) {
  const rule = (id: string) => ruleDocuments.find(document => document.id === id)
  const triathlon = path(lang, 'zawody/triathlon-lipiany'), water = path(lang, 'zawody/open-water')
  const rows: { start: string; rule: string; name: string; to: string; distance?: string }[] = [
    { start: '1000', rule: 'open-water', name: 'Wądół Open Water 1000 m', to: `${water}#dystans-1000`, distance: '1000 m' },
    { start: '3000', rule: 'open-water', name: 'Wądół Open Water 3000 m', to: `${water}#dystans-3000`, distance: '3000 m' },
    { start: 'bieg', rule: 'bieg', name: eventById('bieg').name[lang], to: path(lang, 'zawody/bieg-nad-wadolem') },
    { start: 'biegi-dzieci', rule: 'biegi-dzieci', name: ui(lang, 'Biegi dzieci — bezpłatne', 'Kinderläufe — kostenlos'), to: path(lang, kidsRuns.slug), distance: ui(lang, 'trasa dopasowana do wieku', 'Strecke nach Alter') },
    { start: 'dzieci', rule: 'dzieci', name: ui(lang, 'Triathlon dzieci i młodzieży', 'Kinder- und Jugendtriathlon'), to: `${triathlon}#dzieci`, distance: eventDistance(eventById('dzieci'), lang) },
    { start: 'olimpijka', rule: 'olimpijka', name: ui(lang, 'Olimpijka', 'Olympische Distanz'), to: `${triathlon}#olimpijka` },
    { start: 'olimpijka', rule: 'sztafeta-olimpijska', name: ui(lang, 'Sztafeta olimpijska', 'Olympische Staffel'), to: `${triathlon}#sztafety` },
    { start: 'sprint', rule: 'sprint', name: 'Sprint 4:18:4', to: `${triathlon}#sprint` },
    { start: 'sprint', rule: 'sztafeta-sprint', name: ui(lang, 'Sztafeta sprint', 'Sprintstaffel'), to: `${triathlon}#sztafety` },
  ]
  return <div className="starts-overview">{edition.days.map(day => <section key={day.date}><h3>{day.name[lang]}</h3><div className="schedule-table schedule-list starts-table"><table><thead><tr><th scope="col">{ui(lang, 'Start', 'Start')}</th><th scope="col">{ui(lang, 'Zawody', 'Wettkampf')}</th><th scope="col">{ui(lang, 'Dystans', 'Distanz')}</th><th scope="col">{ui(lang, 'Regulamin', 'Reglement')}</th></tr></thead><tbody>
    {rows.filter(row => startSlot(row.start)?.day === day.date).map(row => { const document = rule(row.rule); return <tr key={row.rule + row.start}><td className="schedule-time">{startSlot(row.start)?.time || <TablePlaceholder lang={lang} />}</td><td className="schedule-name"><Link to={row.to}>{row.name}</Link></td><td className="starts-table__distance">{row.distance || document?.distances || <TablePlaceholder lang={lang} />}</td><td className="starts-table__rules">{document?.url ? <a href={localUrl(document.url)}>PDF</a> : <TablePlaceholder lang={lang} />}</td></tr> })}
  </tbody></table></div></section>)}</div>
}
export function Competitions2027({ lang }: Props) {
  return <><PageMeta lang={lang} title={ui(lang, 'Zawody 2027', 'Wettkämpfe 2027')} /><CompetitionTabs lang={lang} current="zawody" /><PageIntro lang={lang} title={ui(lang, 'Zawody', 'Wettkämpfe')} lead={ui(lang, 'Wybierz zawody powyżej, aby zobaczyć dystanse, trasę, regulamin i zapisy. Poniżej wszystkie starty weekendu w skrócie.', 'Wähle oben einen Wettkampf, um Distanzen, Strecke, Reglement und Anmeldung zu sehen. Unten alle Starts des Wochenendes im Überblick.')} image="/assets/img/home-hero-triathlon.webp" />
    <Section title={ui(lang, 'Wszystkie starty', 'Alle Starts')} eyebrow={edition.weekend[lang]}><StartsOverview lang={lang} /><div className="section-actions"><RulesBundle lang={lang} /><Link className="text-link" to={path(lang, 'harmonogram')}>{ui(lang, 'Pełny harmonogram weekendu: biura, odprawy, limity i dekoracje', 'Der vollständige Zeitplan: Büros, Besprechungen, Zeitlimits und Siegerehrungen')}</Link></div></Section>
  </>
}
// Tekst informacyjny na dole strony zapisów, pod kartami zawodów (projekt RODO organizatora, grudzień 2026).
export function FoxterNotice({ lang }: Props) {
  return <aside className="foxter-notice" aria-label={ui(lang, 'Informacja o zapisach i danych', 'Hinweis zur Anmeldung und zum Datenschutz')}><p>{ui(lang, 'Zapisy obsługuje Foxter Group Sp. z o.o. na foxter-sport.pl. Foxter zbiera dane w formularzu i udostępnia organizatorowi zakres potrzebny do przeprowadzenia zawodów. Za organizację wydarzenia i związane z nią przetwarzanie danych odpowiada Stowarzyszenie Epidemia Sportu, ul. Barlinecka 3J, 74-240 Lipiany (info@triathlon-lipiany.pl).', 'Die Anmeldung wird von der Foxter Group Sp. z o.o. auf foxter-sport.pl abgewickelt. Foxter erhebt die Daten im Formular und stellt dem Veranstalter den für die Durchführung der Wettkämpfe nötigen Umfang bereit. Für die Organisation der Veranstaltung und die damit verbundene Datenverarbeitung ist der Verein Stowarzyszenie Epidemia Sportu, ul. Barlinecka 3J, 74-240 Lipiany (info@triathlon-lipiany.pl), verantwortlich.')} {ui(lang, 'Zobacz', 'Siehe')} <Link to={path(lang, 'polityka-prywatnosci')}>{ui(lang, 'Politykę prywatności organizatora', 'Datenschutzerklärung des Veranstalters')}</Link> {ui(lang, 'oraz', 'und')} <a href="https://foxter-sport.pl/polityka-prywatnosci" target="_blank" rel="noopener noreferrer">{ui(lang, 'Politykę prywatności Foxtera', 'Datenschutzerklärung von Foxter')}</a>.</p></aside>
}
export function Registration2027({ lang }: Props) {
  return <><PageMeta lang={lang} title={ui(lang, 'Zapisy 2027', 'Anmeldung 2027')} /><PageIntro lang={lang} title={ui(lang, 'Wybierz swoje zawody', 'Wähle deinen Wettkampf')} crumb={labels[lang].signup} lead={ui(lang, 'Wybierz wydarzenie. Po kliknięciu „Zapisz się” przejdziesz do serwisu Foxter, gdzie dokończysz zgłoszenie.', 'Wähle eine Veranstaltung. Nach einem Klick auf „Anmelden“ wechselst du zu Foxter und schließt dort die Anmeldung ab.')} /><Section title=""><div className="race-grid registration-grid">{events2027.map(event => <EventCard key={event.id} lang={lang} event={event} sizes="(max-width: 1199px) 50vw, 560px" />)}</div>
    <div className="registration-extras"><article className="news-card news-card--kids"><p className="eyebrow">{ui(lang, 'Sobota, 12 czerwca · 0 zł · osobny formularz', 'Samstag, 12. Juni · 0 zł · eigenes Formular')}</p><h2>{kidsRuns.title[lang]}</h2><p>{kidsRuns.description[lang]}</p><div className="button-row"><SignupLink lang={lang} url={kidsRuns.signupUrl} label={ui(lang, 'Zapisz dziecko', 'Kind anmelden')} event="biegi-dzieci" /><Link className="text-link" to={path(lang, kidsRuns.slug)}>{ui(lang, 'Zasady i program', 'Regeln und Programm')}</Link></div></article>
    <article className="news-card news-card--first"><p className="eyebrow">{ui(lang, 'Sprint 4:18:4 · bez dopłaty', 'Sprint 4:18:4 · ohne Aufpreis')}</p><h2>{firstTriathlon.eyebrow[lang]}</h2><p>{firstTriathlon.short[lang]}</p><div className="button-row"><SignupLink lang={lang} url={signupUrl('triathlon', 'sprint')} label={ui(lang, 'Zapisz się na Sprint', 'Zum Sprint anmelden')} open={registrationOpen('triathlon')} event="triathlon" variant="sprint" /><Link className="text-link" to={`${path(lang, 'zawody/triathlon-lipiany')}#sprint`}>{ui(lang, 'Zasady klasyfikacji', 'Regeln der Wertung')}</Link></div></article></div><FoxterNotice lang={lang} /></Section></>
}
function Directions({ lang }: Props) {
  return <div className="directions-grid"><div><p>{edition.logistics.arrival?.[lang] || 'Lipiany'}</p>{edition.logistics.parking.length ? <Paragraphs lang={lang} items={edition.logistics.parking} /> : <p>{arrivalLater[lang]}</p>}</div>{reviewContent && <ArchivalSitePlan lang={lang} />}</div>
}
// Jedna strona dla zawodnika i kibica. Godziny są w harmonogramie, dystanse i regulaminy w zakładce „Zawody”.
export function Info2027({ lang }: Props) {
  const title = ui(lang, 'Zawodnik i kibic', 'Teilnehmer und Zuschauer')
  return <><PageMeta lang={lang} title={`${title} 2027`} /><PageIntro lang={lang} title={title} lead={ui(lang, 'Praktyczne informacje na weekend w Lipianach: biuro zawodów i pakiety, co zabrać, dojazd, kibicowanie i najczęstsze pytania.', 'Praktische Informationen für das Wochenende in Lipiany: Wettkampfbüro und Startunterlagen, Ausrüstung, Anreise, Zuschauen und häufige Fragen.')} image="/assets/img/weekend-spectators.jpg"><div className="button-row"><Link className="text-link" to={path(lang, 'harmonogram')}>{ui(lang, 'Godziny: harmonogram', 'Uhrzeiten: Zeitplan')}</Link><Link className="text-link" to={path(lang, 'zawody')}>{ui(lang, 'Dystanse i regulaminy: zawody', 'Distanzen und Reglements: Wettkämpfe')}</Link></div></PageIntro>
    <SectionNav lang={lang} items={[['pakiety', ui(lang, 'Biuro i pakiety', 'Büro und Startunterlagen')], ['co-zabrac', ui(lang, 'Co zabrać', 'Ausrüstung')], ['dojazd', ui(lang, 'Dojazd', 'Anreise')], ['kibice', ui(lang, 'Dla kibiców', 'Für Zuschauer')], ['faq', ui(lang, 'Pytania', 'FAQ')], ['kontakt', labels[lang].contact]]} />
    <Section id="pakiety" title={ui(lang, 'Odbiór pakietów', 'Abholung der Startunterlagen')} eyebrow={ui(lang, 'Dla zawodnika · biuro zawodów', 'Für Teilnehmer · Wettkampfbüro')}><div className="resource-grid">{edition.logistics.office.map((paragraph, index) => <section className={`info-panel info-panel--${index ? 'yellow' : 'blue'}`} key={index}><h3>{edition.days[index].name[lang]}</h3>{paragraph ? <p>{paragraph[lang]}</p> : <Missing lang={lang} what={ui(lang, 'miejsce i godziny biura', 'Ort und Öffnungszeiten des Büros')} />}</section>)}</div></Section>
    <Section id="co-zabrac" title={ui(lang, 'Co zabrać na start', 'Was du mitbringen solltest')} eyebrow={ui(lang, 'Dla zawodnika', 'Für Teilnehmer')}><div className="equipment-grid">{events2027.map(event => <section className={`info-panel equipment-card equipment-card--${event.id}`} key={event.id}><h3>{event.name[lang]}</h3><Paragraphs lang={lang} items={edition.resources[event.id].equipment} /></section>)}</div></Section>
    <Section id="dojazd" title={ui(lang, 'Dojazd i parkingi', 'Anreise und Parken')} eyebrow="Lipiany"><Directions lang={lang} /></Section>
    <Section id="kibice" title={ui(lang, 'Kibicowanie', 'Zuschauen')} eyebrow={ui(lang, 'Dla kibica', 'Für Zuschauer')}><div className="resource-grid"><section className="info-panel"><h3>{ui(lang, 'Punkty kibicowania', 'Zuschauerpunkte')}</h3><Paragraphs lang={lang} items={edition.logistics.spectatorPoints} /></section><section className="info-panel info-panel--green"><h3>{ui(lang, 'Aktywności i festyn', 'Aktivitäten und Fest')}</h3><Paragraphs lang={lang} items={edition.logistics.spectatorActivities} /><Link className="text-link" to={path(lang, kidsRuns.slug)}>{ui(lang, 'Bezpłatne biegi dzieci', 'Kostenlose Kinderläufe')}</Link></section>{reviewContent && <section className="info-panel"><h3>{ui(lang, 'Spotkanie uczestników', 'Treffen für Teilnehmer')}</h3><PendingDetails lang={lang} fields={[text('Miejsce i godzina', 'Ort und Uhrzeit'), text('Uczestnicy i zasady wstępu', 'Teilnehmer und Eintritt'), text('Część festynu czy osobne wydarzenie', 'Teil des Festes oder eigene Veranstaltung')]} />{edition.party.audience && <p>{edition.party.audience}</p>}{edition.party.entryRules && <p>{edition.party.entryRules}</p>}</section>}</div><Link className="text-link" to={path(lang, 'harmonogram')}>{ui(lang, 'Kiedy kibicować: harmonogram weekendu', 'Wann zuschauen: Zeitplan des Wochenendes')}</Link></Section>
    <Section id="faq" title={ui(lang, 'Najczęstsze pytania', 'Häufige Fragen')} eyebrow={ui(lang, 'Nowości 2027', 'Neu 2027')}><div className="faq-list">{faq.map(item => <details className="faq-item" key={item.question.pl}><summary>{item.question[lang]}</summary><p>{item.answer[lang]}</p></details>)}</div><div className="section-actions"><Link className="text-link" to={`${path(lang, 'zawody/triathlon-lipiany')}#sprint`}>{ui(lang, 'Mój pierwszy triathlon — Sprint 4:18:4', 'Mein erster Triathlon — Sprint 4:18:4')}</Link><Link className="text-link" to={path(lang, kidsRuns.slug)}>{ui(lang, 'Bezpłatne biegi dzieci', 'Kostenlose Kinderläufe')}</Link></div></Section>
    <Section id="kontakt" title={labels[lang].contact}><div className="contact-strip"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href="tel:+48607602807">{contact.phone}</a><Link className="text-link" to={path(lang, 'kontakt')}>{ui(lang, 'Kontakt z organizatorem', 'Veranstalter kontaktieren')}</Link></div></Section>
  </>
}
export function Rules2027({ lang }: Props) {
  return <><PageMeta lang={lang} title={ui(lang, 'Regulaminy 2027', 'Reglement 2027')} /><CompetitionTabs lang={lang} current="zawody/regulaminy" /><PageIntro lang={lang} title={labels[lang].rules} parent={competitionsCrumb(lang)} lead={ui(lang, 'Wszystkie regulaminy 2027 w jednym miejscu. Regulamin każdych zawodów jest też na ich stronie.', 'Alle Reglements 2027 an einem Ort. Das Reglement jedes Wettkampfs steht auch auf seiner Seite.')} /><Section title=""><RulesDirectory lang={lang} drafts /></Section></>
}
export function Rule2027Page({ lang, document }: Props & { document: RuleDocument }) {
  return <><PageMeta lang={lang} title={`${document.name[lang]} — ${ui(lang, 'regulamin', 'Reglement')} 2027`} /><PageIntro lang={lang} title={document.name[lang]} eyebrow={ui(lang, 'Projekt regulaminu 2027', 'Reglemententwurf 2027')}><Link className="text-link" to={path(lang, 'zawody/regulaminy')}>{ui(lang, 'Wszystkie regulaminy', 'Alle Reglements')}</Link></PageIntro><section className="section"><div className="shell"><RuleDocumentArticle lang={lang} document={document} /></div></section></>
}
export function Partners2027({ lang }: Props) { return <><PageMeta lang={lang} title={labels[lang].partners} /><PageIntro lang={lang} title={labels[lang].partners} centered /><Section title="">{!edition.partnersConfirmed && (reviewContent ? <Unconfirmed lang={lang} what={ui(lang, 'lista partnerów na 2027 — poniżej partnerzy z poprzedniej edycji', 'Partnerliste für 2027 — unten die Partner der letzten Ausgabe')} /> : <p className="edition-prose">{ui(lang, 'Partnerzy poprzedniej edycji.', 'Partner der letzten Ausgabe.')}</p>)}<PartnerGroups lang={lang} /></Section></> }
