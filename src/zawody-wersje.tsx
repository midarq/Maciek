// ROBOCZE (19.12): trzy wersje strony /zawody/ do porównania (?wersja=1…3). Po wyborze zostaje jedna, plik znika.
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { path } from './data'
import type { Locale } from './data'
import { edition, eventById, eventDistance, say, startSlot } from './edition'
import { kidsRuns } from './kids-runs'
import { srcSet } from './images'
import { localUrl } from './urls'
import { Icon } from './components'
import { SignupButton, SignupLink } from './edition-pages'
import { RulesBundle } from './rules'
import './zawody-wersje.css'

const ui = say
type Leg = { label: string; value: string }
type Start = { slot: string; name: string; legs: Leg[]; note?: string; tag?: string; to: string }
type Group = { id: string; tone: string; name: string; image: string; width: number; height: number; to: string; starts: Start[]; signup: ReactNode }

function competitionGroups(lang: Locale): Group[] {
  const swim = ui(lang, 'pływanie', 'Schwimmen'), bike = ui(lang, 'rower', 'Rad'), run = ui(lang, 'bieg', 'Laufen')
  const tri = path(lang, 'zawody/triathlon-lipiany'), water = path(lang, 'zawody/open-water'), running = path(lang, 'zawody/bieg-nad-wadolem'), kids = path(lang, kidsRuns.slug)
  const relay = ui(lang, 'także w sztafecie', 'auch als Staffel')
  const triathlon = eventById('triathlon'), openWater = eventById('open-water'), bieg = eventById('bieg'), dzieci = eventById('dzieci')
  return [
    { id: 'triathlon', tone: 'triathlon-lipiany', name: triathlon.name[lang], image: triathlon.image, width: triathlon.imageWidth, height: triathlon.imageHeight, to: tri, signup: <SignupButton lang={lang} event="triathlon" />, starts: [
      { slot: 'olimpijka', name: ui(lang, 'Olimpijka', 'Olympische Distanz'), legs: [{ label: swim, value: '1500 m' }, { label: bike, value: '40 km' }, { label: run, value: '10 km' }], note: relay, to: `${tri}#olimpijka` },
      { slot: 'sprint', name: 'Sprint 4:18:4', legs: [{ label: swim, value: '400 m' }, { label: bike, value: '18 km' }, { label: run, value: '4 km' }], note: relay, to: `${tri}#sprint` },
    ] },
    { id: 'open-water', tone: 'open-water', name: openWater.name[lang], image: openWater.image, width: openWater.imageWidth, height: openWater.imageHeight, to: water, signup: <SignupButton lang={lang} event="open-water" />, starts: [
      { slot: '1000', name: '1000 m', legs: [], to: `${water}#dystans-1000` },
      { slot: '3000', name: '3000 m', legs: [], to: `${water}#dystans-3000` },
    ] },
    { id: 'bieg', tone: 'bieg-nad-wadolem', name: bieg.name[lang], image: bieg.image, width: bieg.imageWidth, height: bieg.imageHeight, to: running, signup: <SignupButton lang={lang} event="bieg" />, starts: [
      { slot: 'bieg', name: eventDistance(bieg, lang) || '~8 km', legs: [], to: running },
    ] },
    { id: 'dzieci', tone: 'dzieci', name: ui(lang, 'Dzieci', 'Kinder'), image: dzieci.image, width: dzieci.imageWidth, height: dzieci.imageHeight, to: kids, signup: <><SignupButton lang={lang} event="dzieci" label={ui(lang, 'Zapisz na triathlon', 'Zum Triathlon anmelden')} /><SignupLink lang={lang} url={kidsRuns.signupUrl} label={ui(lang, 'Zapisz na biegi', 'Zu den Läufen anmelden')} event="biegi-dzieci" /></>, starts: [
      { slot: 'biegi-dzieci', name: ui(lang, 'Biegi dzieci', 'Kinderläufe'), legs: [], note: ui(lang, 'bezpłatne · trasa dopasowana do wieku', 'kostenlos · Strecke nach Alter'), tag: ui(lang, 'bezpłatne', 'kostenlos'), to: kids },
      { slot: 'dzieci', name: ui(lang, 'Triathlon dzieci i młodzieży', 'Kinder- und Jugendtriathlon'), legs: [], note: eventDistance(dzieci, lang), tag: ui(lang, '8–15 lat', '8–15 Jahre'), to: `${tri}#dzieci` },
    ] },
  ]
}
const slotDay = (slot: string) => startSlot(slot)?.day || ''
const dayLabel = (date: string, lang: Locale) => edition.days.find(day => day.date === date)?.name[lang] || ''
const weekday = (date: string, lang: Locale) => new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'de-DE', { weekday: 'short' }).format(new Date(`${date}T12:00:00`))
// Godzina startu; gdy zawody trwają dwa dni (dzieci), z dniem tygodnia, żeby było jasne, która jest w sobotę, a która w niedzielę.
const startTime = (group: Group, start: Start, lang: Locale) => {
  const time = startSlot(start.slot)?.time || ''
  return new Set(group.starts.map(item => slotDay(item.slot))).size > 1 ? `${weekday(slotDay(start.slot), lang)} ${time}` : time
}
const groupDays = (group: Group, lang: Locale) => [...new Set(group.starts.map(start => slotDay(start.slot)))].sort().map(date => dayLabel(date, lang)).join(ui(lang, ' i ', ' und '))
function Picture({ group, sizes }: { group: Group; sizes: string }) {
  return <img src={localUrl(group.image)} srcSet={srcSet(group.image)} sizes={sizes} width={group.width} height={group.height} alt="" loading="lazy" decoding="async" />
}
function Legs({ legs }: { legs: Leg[] }) {
  return <dl className="zw-legs">{legs.map(leg => <div key={leg.label}><dt>{leg.label}</dt><dd>{leg.value}</dd></div>)}</dl>
}
function Footer({ lang }: { lang: Locale }) {
  return <div className="zw-footer"><RulesBundle lang={lang} /><Link className="text-link" to={path(lang, 'zawody/regulaminy')}>{ui(lang, 'Regulaminy osobno', 'Einzelne Reglements')}</Link></div>
}

// 1. Plakaty: jeden wiersz na zawody, zdjęcie na przemian z lewej i prawej, starty z dystansami w dużych liczbach.
function Posters({ lang }: { lang: Locale }) {
  return <div className="zw-posters">{competitionGroups(lang).map(group => <article className={`zw-poster schedule-tone--${group.tone}${new Set(group.starts.map(start => slotDay(start.slot))).size > 1 ? ' zw-poster--two-days' : ''}`} key={group.id}>
    <Link className="zw-poster__image" to={group.to} tabIndex={-1} aria-hidden="true"><Picture group={group} sizes="(max-width: 767px) 100vw, 560px" /></Link>
    <div className="zw-poster__body">
      <p className="zw-eyebrow">{groupDays(group, lang)}</p>
      <h2 className="zw-poster__title"><Link to={group.to}>{group.name}</Link></h2>
      <ul className="zw-poster__starts">{group.starts.map(start => <li key={start.slot + start.name}>
        <span className="zw-time">{startTime(group, start, lang)}</span>
        <span className="zw-poster__start"><Link className="zw-start-name" to={start.to}>{start.name}</Link>{start.legs.length > 0 && <Legs legs={start.legs} />}{start.note && <span className="zw-note">{start.note}</span>}</span>
      </li>)}</ul>
      <div className="zw-actions">{group.signup}<Link className="text-link" to={group.to}>{ui(lang, 'Szczegóły', 'Details')}<Icon /></Link></div>
    </div>
  </article>)}</div>
}

// 2. Tablica startów: sobota | niedziela jak w harmonogramie, każdy start jako blok z dużą godziną i dystansami.
function Board({ lang }: { lang: Locale }) {
  const starts = competitionGroups(lang).flatMap(group => group.starts.map(start => ({ ...start, group })))
  return <div className="zw-board">{edition.days.map(day => <section className="zw-board__day" key={day.date}>
    <h2 className="zw-board__title">{day.name[lang]}</h2>
    <ul className="zw-board__list">{starts.filter(start => slotDay(start.slot) === day.date).sort((a, b) => (startSlot(a.slot)?.time || '').localeCompare(startSlot(b.slot)?.time || '', undefined, { numeric: true })).map(start => <li className={`zw-board__start schedule-tone--${start.group.tone}`} key={start.slot + start.name}>
      <Link to={start.to}>
        <span className="zw-board__time">{startSlot(start.slot)?.time}</span>
        <span className="zw-board__what"><span className="zw-board__group">{start.group.name}</span><span className="zw-board__name">{start.name}</span>{start.note && <span className="zw-note">{start.note}</span>}</span>
        {start.legs.length > 0 && <Legs legs={start.legs} />}
      </Link>
    </li>)}</ul>
  </section>)}</div>
}

// 3. Kafle: duże zdjęcia 2×2 z ciemnym przejściem, na zdjęciu nazwa, dzień i starty.
function Tiles({ lang }: { lang: Locale }) {
  return <div className="zw-tiles">{competitionGroups(lang).map(group => <article className={`zw-tile schedule-tone--${group.tone}`} key={group.id}>
    <Picture group={group} sizes="(max-width: 767px) 100vw, 560px" />
    <div className="zw-tile__body">
      <p className="zw-eyebrow">{groupDays(group, lang)}</p>
      <h2 className="zw-tile__title"><Link to={group.to}>{group.name}</Link></h2>
      <ul className="zw-tile__starts">{group.starts.map(start => <li key={start.slot + start.name}><span className="zw-time">{startTime(group, start, lang)}</span><span>{start.name}{start.legs.length ? ` · ${start.legs.map(leg => leg.value).join(' / ')}` : ''}{start.tag ? ` · ${start.tag}` : ''}</span></li>)}</ul>
    </div>
  </article>)}</div>
}

export const competitionVersions: [string, string][] = [['1', '1. Plakaty'], ['2', '2. Tablica startów'], ['3', '3. Kafle ze zdjęciem']]
export function CompetitionsVersion({ lang, version }: { lang: Locale; version: string }) {
  return <section className="section zw-section"><div className="shell">
    {version === '1' ? <Posters lang={lang} /> : version === '2' ? <Board lang={lang} /> : <Tiles lang={lang} />}
    <Footer lang={lang} />
  </div></section>
}
