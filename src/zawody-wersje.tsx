// ROBOCZE (20.12): trzy wersje wspólnego schematu strony zawodów, na razie na Biegu nad Wądołem (?wersja=1…3).
// Schemat jest ten sam w każdej wersji: zdjęcie z tytułem i zapisem → najważniejsze ustalenia → trasa (pusta mapa, dopóki nie ma prawdziwej)
// → pakiet startowy → film z poprzedniej edycji → na dole regulamin i harmonogram przefiltrowany na te zawody.
// Wersje różnią się tylko pokazaniem. Po wyborze zostaje jedna, a ten plik znika.
import { Link } from 'react-router'
import { path } from './data'
import type { Locale } from './data'
import { edition, eventById, eventDistance, say, schedulePath, startSlot } from './edition'
import { Icon, PageIntro } from './components'
import { srcSet } from './images'
import { localUrl } from './urls'
import { reviewContent, ruleDocuments } from './details'
import { ruleFacts } from './rule-facts'
import { AccentTitle, competitionsCrumb, FoxterNote, Missing, RunningArchive, Section, SignupButton } from './edition-pages'
import './zawody-wersje.css'

const ui = say
type Props = { lang: Locale }
export const eventVersions = [['1', 'Sekcje'], ['2', 'Ramka jak przy dzieciach'], ['3', 'Karta dystansu z mapą']] as const
export type EventVersion = typeof eventVersions[number][0]

const pending = (lang: Locale) => reviewContent ? ui(lang, 'Do uzupełnienia', 'Wird ergänzt') : ui(lang, 'Szczegóły wkrótce', 'Details folgen')

function runData(lang: Locale) {
  const event = eventById('bieg'), start = startSlot('bieg'), resources = edition.resources.bieg
  const day = edition.days.find(item => item.date === start?.day)?.name[lang] || ''
  return {
    event, day, time: start?.time || '', distance: eventDistance(event, lang),
    place: resources.startPlace?.[lang] || '', route: resources.routeDescription?.[lang] || null, package: resources.package,
    facts: ruleFacts.bieg || [], rules: ruleDocuments.find(document => document.id === 'bieg'),
    schedule: schedulePath(lang, 'bieg-nad-wadolem'), info: `${path(lang, 'informacje')}#pakiety`,
  }
}

function Hero({ lang, signup = true }: Props & { signup?: boolean }) {
  const { event, distance } = runData(lang)
  return <PageIntro lang={lang} title={event.name[lang]} parent={competitionsCrumb(lang)} lead={event.description[lang]} image={event.image} tone={event.id} meta={distance}>
    {signup && <><div className="button-row"><SignupButton lang={lang} event="bieg" /></div><FoxterNote lang={lang} /></>}
  </PageIntro>
}

// Pusta mapa trasy w miejscu, gdzie pojawi się prawdziwa (ten sam rozmiar co mapy triathlonu).
function RoutePlaceholder({ lang, name, dark = false }: Props & { name: string; dark?: boolean }) {
  return <div className={`route-placeholder${dark ? ' route-placeholder--dark' : ''}`} role="img" aria-label={`${name}: ${ui(lang, 'mapa wkrótce', 'Karte folgt')}`}>
    <Icon name="pin" /><strong>{ui(lang, 'Mapa trasy', 'Streckenkarte')}</strong><span>{pending(lang)}</span>
  </div>
}

function KeyFacts({ lang, skip = [] }: Props & { skip?: string[] }) {
  const data = runData(lang)
  const rows = [
    { label: ui(lang, 'Start', 'Start'), value: `${data.day}, ${data.time}` },
    { label: ui(lang, 'Dystans', 'Distanz'), value: data.distance },
    { label: ui(lang, 'Start i meta', 'Start und Ziel'), value: data.place },
    ...data.facts.map(fact => ({ label: fact.label[lang], value: fact.value[lang] })),
  ].filter(row => !skip.includes(row.label))
  return <dl className="detail-list">{rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
}

function Route({ lang }: Props) {
  const data = runData(lang)
  return <Section id="trasa" title={ui(lang, 'Trasa', 'Strecke')}>
    <RoutePlaceholder lang={lang} name={`${ui(lang, 'Trasa', 'Strecke')} ${data.distance}`} />
    <p className="route-placeholder__text">{data.route || <Missing lang={lang} what={ui(lang, 'opis trasy', 'Streckenbeschreibung')} />}</p>
  </Section>
}

function Package({ lang }: Props) {
  const { package: items } = runData(lang)
  return <Section id="pakiet" title={ui(lang, 'Pakiet startowy', 'Startpaket')}>
    {items?.length ? <div className="prose-stack">{items.map(item => <p key={item.pl}>{item[lang]}</p>)}</div> : <p><Missing lang={lang} /></p>}
  </Section>
}

// Dół strony, wersja 1: lista jak na stronie regulaminów.
function BottomRows({ lang }: Props) {
  const data = runData(lang)
  const rows = [
    { title: data.rules?.name[lang] ? `${ui(lang, 'Regulamin', 'Reglement')}: ${data.rules.name[lang]} 2027` : ui(lang, 'Regulamin', 'Reglement'), meta: ui(lang, 'PDF · 2027', 'PDF auf Polnisch · 2027'), link: data.rules?.url ? <a className="text-link" href={localUrl(data.rules.url)}>{ui(lang, 'Otwórz regulamin', 'Reglement öffnen')}</a> : null },
    { title: ui(lang, 'Harmonogram biegu', 'Zeitplan des Laufs'), meta: ui(lang, 'Wszystkie godziny biegu w harmonogramie weekendu', 'Alle Zeiten des Laufs im Wochenend-Zeitplan'), link: <Link className="text-link" to={data.schedule}>{ui(lang, 'Zobacz harmonogram', 'Zum Zeitplan')}</Link> },
    { title: ui(lang, 'Odbiór pakietów i dojazd', 'Startunterlagen und Anreise'), meta: ui(lang, 'Zawodnik i kibic', 'Teilnehmer und Zuschauer'), link: <Link className="text-link" to={data.info}>{ui(lang, 'Przejdź', 'Öffnen')}</Link> },
  ]
  return <Section id="dokumenty" title={ui(lang, 'Regulamin i harmonogram', 'Reglement und Zeitplan')}>
    <div className="document-grid">{rows.map(row => <article className="document-card" key={row.title}><div className="document-card__copy"><h3>{row.title}</h3><div className="document-meta"><span>{row.meta}</span></div></div>{row.link}</article>)}</div>
  </Section>
}

// Dół strony, wersje 2 i 3: karty ze zdjęciem jak „Sport i spotkanie” na głównej; cała karta jest linkiem.
function BottomCards({ lang }: Props) {
  const data = runData(lang)
  const cards = [
    { slug: 'regulamin', href: data.rules?.url ? localUrl(data.rules.url) : null, to: null, image: '/assets/img/tresc/289756765_567891228038893_7545871383586429753_n.jpg', title: ui(lang, 'Regulamin biegu', 'Reglement des Laufs'), accent: ui(lang, 'Regulamin', 'Reglement') },
    { slug: 'harmonogram', href: null, to: data.schedule, image: '/assets/img/weekend-program.jpg', title: ui(lang, 'Harmonogram biegu', 'Zeitplan des Laufs'), accent: ui(lang, 'Harmonogram', 'Zeitplan') },
    { slug: 'pakiety', href: null, to: data.info, image: '/assets/img/tresc/290691924_571654034329279_7826286303397459888_n.jpg', title: ui(lang, 'Pakiety i dojazd', 'Unterlagen und Anreise'), accent: ui(lang, 'Pakiety', 'Unterlagen') },
  ]
  return <section className="section version-bottom" id="dokumenty"><div className="shell"><div className="audience-grid">{cards.map(card => {
    const inner = <><div className="race-card__image audience-card__image"><img src={localUrl(card.image)} srcSet={srcSet(card.image)} sizes="(max-width: 767px) 100vw, 464px" width="1400" height="933" alt="" loading="lazy" decoding="async" /><AccentTitle title={card.title} accent={card.accent} /></div><span className="race-card__stripe" aria-hidden="true" /></>
    const className = `race-card audience-card version-card--${card.slug}`
    return card.to ? <Link className={className} to={card.to} key={card.slug}>{inner}</Link> : <a className={className} href={card.href || undefined} key={card.slug}>{inner}</a>
  })}</div></div></section>
}

// Wersja 1: wszystko w sekcjach z tytułem po lewej, jak strona „Zawodnik i kibic”.
function VersionSections({ lang }: Props) {
  return <><Hero lang={lang} />
    <Section id="najwazniejsze" title={ui(lang, 'Najważniejsze', 'Das Wichtigste')}><KeyFacts lang={lang} /></Section>
    <Route lang={lang} /><Package lang={lang} /><RunningArchive lang={lang} /><BottomRows lang={lang} /></>
}

// Wersja 2: ciemna ramka z najważniejszym od razu pod zdjęciem — ta sama co na stronie biegów dzieci; reszta zasad niżej.
function VersionBox({ lang }: Props) {
  const data = runData(lang)
  return <><Hero lang={lang} signup={false} />
    <section className="section kids-highlight version-box" aria-label={ui(lang, 'Najważniejsze informacje', 'Das Wichtigste')}><div className="shell"><div className="kids-highlight__box version-box--bieg">
      <p>{`${data.day} 2027 • start ${data.time} • ${data.distance}`}</p>
      <p>{ui(lang, 'Limit 220 miejsc • limit czasu 75 minut • opłata od 59 zł', 'Maximal 220 Plätze • Zeitlimit 75 Minuten • Startgebühr ab 59 zł')}</p>
      <div className="button-row kids-actions"><SignupButton lang={lang} event="bieg" /></div>
      <FoxterNote lang={lang} />
      <span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span>
    </div></div></section>
    <Route lang={lang} />
    <Section id="zasady" title={ui(lang, 'Zasady', 'Regeln')}><KeyFacts lang={lang} skip={[ui(lang, 'Start', 'Start'), ui(lang, 'Dystans', 'Distanz')]} /></Section>
    <Package lang={lang} /><RunningArchive lang={lang} /><BottomCards lang={lang} /></>
}

// Wersja 3: karta dystansu w stylu kart zawodów — zamiast zdjęcia mapa trasy (na razie pusta); obok zasady.
// Open Water dostałby dwie takie karty (1000 m, 3000 m), triathlon cztery (Sprint, Olimpijka, Sztafety, Dzieci).
function VersionCard({ lang }: Props) {
  const data = runData(lang)
  return <><Hero lang={lang} signup={false} />
    <section className="section version-distances" id="dystans"><div className="shell version-distances__grid">
      <article className="race-card race-card--bieg version-distance">
        <div className="race-card__image version-distance__map"><RoutePlaceholder lang={lang} name={data.distance} dark /><h3 className="race-card__title"><span className="race-card__title-accent">{data.distance}</span></h3></div>
        <span className="race-card__stripe" aria-hidden="true" />
        <div className="race-card__body"><p className="race-card__date">{`${data.day} · start ${data.time}`}</p><p className="race-card__description">{data.place}</p><div className="race-card__actions"><SignupButton lang={lang} event="bieg" /></div></div>
      </article>
      <div className="version-distances__facts"><h2>{ui(lang, 'Zasady', 'Regeln')}</h2><KeyFacts lang={lang} skip={[ui(lang, 'Start', 'Start'), ui(lang, 'Dystans', 'Distanz'), ui(lang, 'Start i meta', 'Start und Ziel')]} /></div>
    </div></section>
    <Package lang={lang} /><RunningArchive lang={lang} /><BottomCards lang={lang} /></>
}

export function EventVersionPage({ lang, version }: Props & { version: EventVersion }) {
  return version === '1' ? <VersionSections lang={lang} /> : version === '2' ? <VersionBox lang={lang} /> : <VersionCard lang={lang} />
}
