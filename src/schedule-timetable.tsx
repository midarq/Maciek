// Harmonogram weekendu jako timetable festiwalu: jeden dzień, każda kolumna to jedne zawody
// (w niedzielę osobno dystanse triathlonu), godziny w dół. Kliknięty punkt pokazuje szczegóły.
import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { path } from './data'
import type { Locale, Localized } from './data'
import { edition, say, scheduleFilterOf, text } from './edition'
import type { ScheduleItem } from './edition'
import { Icon } from './components'
import './schedule-timetable.css'

type Props = { lang: Locale }
const ui = say
const starts = ['1000', '3000', 'bieg', 'biegi-dzieci', 'dzieci', 'olimpijka', 'sprint']

// --- czas ---
type Timed = { row: ScheduleItem; start: number; end: number }
function timed(row: ScheduleItem, minLength: number): Timed | null {
  const times = [...(row.time || '').matchAll(/(\d{1,2}):(\d{2})/g)].map(match => Number(match[1]) * 60 + Number(match[2]))
  if (!times.length || !row.day) return null
  // „do 16:30” (odbiór rowerów) — pokazujemy jako ostatnie pół godziny przed tą godziną.
  const start = row.time?.startsWith('do ') ? times[0] - 30 : times[0]
  const end = times[1] ?? (row.time?.startsWith('do ') ? times[0] : start)
  return { row, start, end: Math.max(end, start + minLength) }
}
function timeLabel(row: ScheduleItem, lang: Locale) {
  return (row.time || '').replace(/^od /, ui(lang, 'od ', 'ab ')).replace(/^do /, ui(lang, 'do ', 'bis ')).replace(/^ok\. /, ui(lang, 'ok. ', 'ca. '))
}
const pad = (value: number) => String(value).padStart(2, '0')
const hourLabel = (minutes: number) => `${Math.floor(minutes / 60)}:${pad(minutes % 60)}`
const stamp = (day: string, minutes: number) => `${day.replaceAll('-', '')}T${pad(Math.floor(minutes / 60))}${pad(minutes % 60)}00`
const dayOf = (date: string) => edition.days.find(day => day.date === date)!
function dateParts(date: string, lang: Locale) {
  const value = new Date(`${date}T12:00:00`), locale = lang === 'pl' ? 'pl-PL' : 'de-DE'
  const parts = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).formatToParts(value)
  return { weekday: new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(value), day: value.getDate(), month: parts.find(part => part.type === 'month')!.value }
}
const tone = (row: ScheduleItem) => `tt-tone--${scheduleFilterOf(row).id}`
const isStart = (row: ScheduleItem) => starts.includes(row.id)

export const scheduleDays = (rows: ScheduleItem[]) => edition.days.map(day => day.date).filter(date => rows.some(row => row.day === date))
// Domyślnie dzień pierwszego startu w wybranych zawodach (triathlon: niedziela, pozostałe: sobota).
export function firstStartDay(rows: ScheduleItem[]) {
  const days = scheduleDays(rows)
  return days.find(date => rows.some(row => row.day === date && isStart(row))) || days[0]
}

// Nakładające się punkty stoją obok siebie (jak w kalendarzu Google): lane = kolumna w grupie, lanes = liczba kolumn grupy.
type Placed = Timed & { lane: number; lanes: number }
function layout(items: Timed[]): Placed[] {
  const sorted = [...items].sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start))
  const out: Placed[] = []
  let group: Placed[] = [], laneEnds: number[] = [], groupEnd = -1
  const flush = () => { group.forEach(item => { item.lanes = laneEnds.length }); out.push(...group); group = []; laneEnds = []; groupEnd = -1 }
  for (const item of sorted) {
    if (group.length && item.start >= groupEnd) flush()
    let lane = laneEnds.findIndex(end => end <= item.start)
    if (lane < 0) { lane = laneEnds.length; laneEnds.push(item.end) } else laneEnds[lane] = item.end
    group.push({ ...item, lane, lanes: 0 }); groupEnd = Math.max(groupEnd, item.end)
  }
  if (group.length) flush()
  return out
}

const where = (place: string) => place.includes('Lipiany') ? place : `${place}, Lipiany`
function googleUrl(row: ScheduleItem, lang: Locale) {
  const slot = timed(row, 15)!
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${row.name[lang]} — Triathlon Lipiany 2027`)}&dates=${stamp(row.day!, slot.start)}/${stamp(row.day!, slot.end)}&ctz=Europe/Warsaw${row.place ? `&location=${encodeURIComponent(where(row.place[lang]))}` : ''}`
}

function DetailSheet({ lang, row, onClose }: Props & { row: ScheduleItem | null; onClose: () => void }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [onClose])
  if (!row) return null
  const filter = scheduleFilterOf(row)
  return <div className={`tt-sheet ${tone(row)}`} role="dialog" aria-label={row.name[lang]}>
    <button type="button" className="tt-sheet__close" onClick={onClose} aria-label={ui(lang, 'Zamknij', 'Schließen')}>×</button>
    <p className="tt-sheet__tag"><span className="tt-dot" />{filter.label[lang]}</p>
    <h3>{row.name[lang]}</h3>
    <p className="tt-sheet__when">{dayOf(row.day!).name[lang]} · <strong>{timeLabel(row, lang)}</strong></p>
    {row.place && <p className="tt-sheet__place"><Icon name="pin" />{row.place[lang]}</p>}
    <div className="tt-sheet__actions">{filter.page && <Link className="text-link" to={path(lang, filter.page)}>{ui(lang, 'Dystanse, regulamin i zapisy', 'Distanzen, Reglement und Anmeldung')}<Icon /></Link>}<a className="text-link" href={googleUrl(row, lang)} target="_blank" rel="noopener noreferrer">{ui(lang, 'Dodaj do Kalendarza Google', 'Zum Google Kalender hinzufügen')}<Icon name="external" /></a></div>
  </div>
}

export function DayTabs({ lang, days, current, onChange }: Props & { days: string[]; current: string; onChange: (day: string) => void }) {
  return <div className="tt-daytabs" role="group" aria-label={ui(lang, 'Wybierz dzień', 'Tag wählen')}>{days.map(date => { const parts = dateParts(date, lang); return <button type="button" key={date} aria-pressed={date === current} onClick={() => onChange(date)}><span>{parts.weekday}</span><strong>{parts.day} {parts.month}</strong></button> })}</div>
}

function Block({ lang, item, from, scale, onPick }: Props & { item: Placed; from: number; scale: number; onPick: (row: ScheduleItem) => void }) {
  const height = (item.end - item.start) * scale - 2
  const style = { top: (item.start - from) * scale + 1, height, left: `calc(${item.lane / item.lanes * 100}% + 2px)`, width: `calc(${100 / item.lanes}% - 4px)`, '--lines': Math.max(1, Math.floor((height - 20) / 16)) } as CSSProperties
  return <button type="button" className={`tt-block ${tone(item.row)}${isStart(item.row) ? ' tt-block--start' : ''}`} style={style} onClick={() => onPick(item.row)} title={`${timeLabel(item.row, lang)} · ${item.row.name[lang]}`}>
    <span className="tt-block__time">{timeLabel(item.row, lang)}</span><span className="tt-block__name">{item.row.name[lang]}</span>
  </button>
}
function Axis({ from, to, scale }: { from: number; to: number; scale: number }) {
  const hours = Array.from({ length: (to - from) / 60 + 1 }, (_, index) => from + index * 60)
  return <div className="tt-axis" style={{ height: (to - from) * scale }}>{hours.map(minutes => <span key={minutes} style={{ top: (minutes - from) * scale }}>{hourLabel(minutes)}</span>)}</div>
}

// W niedzielę triathlon rozpada się na kolumny: biuro i strefa zmian, dzieci, olimpijka, sprint.
export const sundayTracks: Record<string, string> = {
  'tri-pakiety-dzieci': 'tri-dzieci', 'dzieci-odprawa': 'tri-dzieci', dzieci: 'tri-dzieci', 'dzieci-dekoracja': 'tri-dzieci',
  'triathlon-odprawa': 'tri-olimpijka', olimpijka: 'tri-olimpijka', 'olimpijka-limit-rower': 'tri-olimpijka', 'olimpijka-limit': 'tri-olimpijka', 'olimpijka-dekoracja': 'tri-olimpijka',
  'sprint-odprawa': 'tri-sprint', sprint: 'tri-sprint', 'sprint-limit': 'tri-sprint', 'sztafety-sprint-limit': 'tri-sprint', 'sprint-dekoracja': 'tri-sprint',
  'triathlon-office': 'tri-strefa', 'triathlon-rowery': 'tri-strefa', 'trasa-kolarska-zamkniecie': 'tri-strefa', 'triathlon-rowery-odbior': 'tri-strefa',
}
export const trackOrder = ['open-water', 'bieg-nad-wadolem', 'biegi-dzieci', 'triathlon-lipiany', 'tri-strefa', 'tri-dzieci', 'tri-olimpijka', 'tri-sprint', 'festyn']
export const trackNames: Record<string, Localized> = {
  'tri-strefa': text('Biuro i strefa zmian', 'Büro und Wechselzone'), 'tri-dzieci': text('Triathlon dzieci', 'Kindertriathlon'),
  'tri-olimpijka': text('Olimpijka i sztafety olimpijskie', 'Olympisch und olympische Staffeln'), 'tri-sprint': text('Sprint 4:18:4 i sztafety krótkie', 'Sprint 4:18:4 und kurze Staffeln'),
  'triathlon-lipiany': text('Triathlon: pakiety na niedzielę', 'Triathlon: Unterlagen für Sonntag'),
}

export function ScheduleTimetable({ lang, rows, day }: Props & { rows: ScheduleItem[]; day: string }) {
  const [picked, setPicked] = useState<ScheduleItem | null>(null)
  const key = `${day}:${rows.map(row => row.id).join()}`
  useEffect(() => setPicked(null), [key])
  const scale = 2, items = rows.filter(row => row.day === day).map(row => timed(row, 25)).filter(Boolean) as Timed[]
  if (!items.length) return null
  const from = Math.floor(Math.min(...items.map(item => item.start)) / 60) * 60, to = Math.ceil(Math.max(...items.map(item => item.end)) / 60) * 60
  const track = (row: ScheduleItem) => sundayTracks[row.id] || scheduleFilterOf(row).id
  const tracks = trackOrder.filter(id => items.some(item => track(item.row) === id))
  // Kolumna z nakładającymi się punktami (np. pakiety i odprawy Open Water) dostaje proporcjonalnie więcej miejsca.
  const placed = Object.fromEntries(tracks.map(id => [id, layout(items.filter(item => track(item.row) === id))]))
  const columns = tracks.map(id => { const lanes = Math.max(...placed[id].map(item => item.lanes)); return `minmax(${Math.max(125, 90 * lanes)}px, ${lanes}fr)` }).join(' ')
  return <div className="tt">
    <div className="tt__scroll"><div className="tt__grid" style={{ gridTemplateColumns: `var(--axis) ${columns}`, '--tt-hour': `${60 * scale}px` } as CSSProperties}>
      <div className="tt__corner" />
      {tracks.map(id => { const sample = items.find(item => track(item.row) === id)!.row; return <h3 key={id} className={`tt__head ${tone(sample)}`}>{(trackNames[id] || scheduleFilterOf(sample).label)[lang]}</h3> })}
      <Axis from={from} to={to} scale={scale} />
      {tracks.map(id => <div className="tt-col" key={id} style={{ height: (to - from) * scale }}>{placed[id].map(item => <Block key={item.row.id} lang={lang} item={item} from={from} scale={scale} onPick={setPicked} />)}</div>)}
    </div></div>
    <DetailSheet lang={lang} row={picked} onClose={() => setPicked(null)} />
  </div>
}
