// ROBOCZE: 5 wariantów harmonogramu w formie kalendarza (grudzień 2026, do wyboru z organizatorem).
// Widoczne tylko pod /harmonogram/?wariant=1…5. Po wyborze zostaje jeden wariant, resztę usuwamy.
import { useEffect, useState, type CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router'
import { path } from './data'
import type { Locale, Localized } from './data'
import { edition, say, scheduleFilterOf, text } from './edition'
import type { ScheduleItem } from './edition'
import { Icon } from './components'
import { kidsRuns } from './kids-runs'
import './schedule-variants.css'

type Props = { lang: Locale }
const ui = say
const starts = ['1000', '3000', 'bieg', 'biegi-dzieci', 'dzieci', 'olimpijka', 'sprint']
const shortNames: Record<string, Localized> = {
  '1000': text('Open Water 1000 m', 'Open Water 1000 m'), '3000': text('Open Water 3000 m', 'Open Water 3000 m'),
  bieg: text('Bieg nad Wądołem', 'Lauf am Wądół'), 'biegi-dzieci': text('Biegi dzieci', 'Kinderläufe'),
  dzieci: text('Triathlon dzieci', 'Kindertriathlon'), olimpijka: text('Olimpijka i sztafety', 'Olympisch und Staffeln'),
  sprint: text('Sprint 4:18:4 i sztafety', 'Sprint 4:18:4 und Staffeln'), 'festyn-otwarcie': text('Festyn rodzinny', 'Familienfest'),
}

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
const minutesOf = (row: ScheduleItem) => timed(row, 0)?.start ?? Infinity
const byTime = (a: ScheduleItem, b: ScheduleItem) => minutesOf(a) - minutesOf(b)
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
const tone = (row: ScheduleItem) => `sv-tone--${scheduleFilterOf(row).id}`
const isStart = (row: ScheduleItem) => starts.includes(row.id)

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

// --- kalendarz: Google i plik .ics ---
const where = (place: string) => place.includes('Lipiany') ? place : `${place}, Lipiany`
function googleUrl(row: ScheduleItem, lang: Locale) {
  const slot = timed(row, 15)!
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${row.name[lang]} — Triathlon Lipiany 2027`)}&dates=${stamp(row.day!, slot.start)}/${stamp(row.day!, slot.end)}&ctz=Europe/Warsaw${row.place ? `&location=${encodeURIComponent(where(row.place[lang]))}` : ''}`
}
const icsText = (value: string) => value.replace(/[\\,;]/g, match => `\\${match}`).replace(/\n/g, '\\n')
function downloadIcs(rows: ScheduleItem[], lang: Locale) {
  const zone = ['BEGIN:VTIMEZONE', 'TZID:Europe/Warsaw', 'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT', 'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD', 'END:VTIMEZONE']
  const events = rows.flatMap(row => {
    const slot = timed(row, 15)
    return slot ? ['BEGIN:VEVENT', `UID:${row.id}-2027@triathlon-lipiany.pl`, 'DTSTAMP:20261219T000000Z', `DTSTART;TZID=Europe/Warsaw:${stamp(row.day!, slot.start)}`, `DTEND;TZID=Europe/Warsaw:${stamp(row.day!, slot.end)}`, `SUMMARY:${icsText(row.name[lang])}`, ...(row.place ? [`LOCATION:${icsText(where(row.place[lang]))}`] : []), 'URL:https://triathlon-lipiany.pl/harmonogram/', 'END:VEVENT'] : []
  })
  const blob = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Triathlon Lipiany//Harmonogram 2027//PL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...zone, ...events, 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob); link.download = 'triathlon-lipiany-2027.ics'; link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

// --- szczegóły punktu po kliknięciu (warianty 1, 2 i 4) ---
function DetailSheet({ lang, row, onClose }: Props & { row: ScheduleItem | null; onClose: () => void }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [onClose])
  if (!row) return null
  const filter = scheduleFilterOf(row)
  return <div className={`sv-sheet ${tone(row)}`} role="dialog" aria-label={row.name[lang]}>
    <button type="button" className="sv-sheet__close" onClick={onClose} aria-label={ui(lang, 'Zamknij', 'Schließen')}>×</button>
    <p className="sv-sheet__tag"><span className="sv-dot" />{filter.label[lang]}</p>
    <h3>{row.name[lang]}</h3>
    <p className="sv-sheet__when">{dayOf(row.day!).name[lang]} · <strong>{timeLabel(row, lang)}</strong></p>
    {row.place && <p className="sv-sheet__place"><Icon name="pin" />{row.place[lang]}</p>}
    <div className="sv-sheet__actions">{filter.page && <Link className="text-link" to={path(lang, filter.page)}>{ui(lang, 'Dystanse, regulamin i zapisy', 'Distanzen, Reglement und Anmeldung')}<Icon /></Link>}<a className="text-link" href={googleUrl(row, lang)} target="_blank" rel="noopener noreferrer">{ui(lang, 'Dodaj do Kalendarza Google', 'Zum Google Kalender hinzufügen')}<Icon name="external" /></a></div>
  </div>
}

function DayTabs({ lang, days, current, onChange, className = '' }: Props & { days: string[]; current: string; onChange: (day: string) => void; className?: string }) {
  return <div className={`sv-daytabs ${className}`} role="group" aria-label={ui(lang, 'Wybierz dzień', 'Tag wählen')}>{days.map(date => { const parts = dateParts(date, lang); return <button type="button" key={date} aria-pressed={date === current} onClick={() => onChange(date)}><span>{parts.weekday}</span><strong>{parts.day} {parts.month}</strong></button> })}</div>
}
const daysWith = (rows: ScheduleItem[]) => edition.days.map(day => day.date).filter(date => rows.some(row => row.day === date))

function Block({ lang, item, from, scale, onPick }: Props & { item: Placed; from: number; scale: number; onPick: (row: ScheduleItem) => void }) {
  const height = (item.end - item.start) * scale - 2
  const style = { top: (item.start - from) * scale + 1, height, left: `calc(${item.lane / item.lanes * 100}% + 2px)`, width: `calc(${100 / item.lanes}% - 4px)`, '--lines': Math.max(1, Math.floor((height - 20) / 16)) } as CSSProperties
  return <button type="button" className={`sv-block ${tone(item.row)}${isStart(item.row) ? ' sv-block--start' : ''}`} style={style} onClick={() => onPick(item.row)} title={`${timeLabel(item.row, lang)} · ${item.row.name[lang]}`}>
    <span className="sv-block__time">{timeLabel(item.row, lang)}</span><span className="sv-block__name">{item.row.name[lang]}</span>
  </button>
}
function Axis({ from, to, scale }: { from: number; to: number; scale: number }) {
  const hours = Array.from({ length: (to - from) / 60 + 1 }, (_, index) => from + index * 60)
  return <div className="sv-axis" style={{ height: (to - from) * scale }}>{hours.map(minutes => <span key={minutes} style={{ top: (minutes - from) * scale }}>{hourLabel(minutes)}</span>)}</div>
}
const range = (items: Timed[]) => ({ from: Math.floor(Math.min(...items.map(item => item.start)) / 60) * 60, to: Math.ceil(Math.max(...items.map(item => item.end)) / 60) * 60 })

// 1. Kalendarz tygodnia: dni obok siebie, godziny w dół (na telefonie jeden dzień).
function WeekCalendar({ lang, rows, onPick }: Props & { rows: ScheduleItem[]; onPick: (row: ScheduleItem) => void }) {
  const days = daysWith(rows)
  const [current, setCurrent] = useState(days[0])
  const scale = 2.2, items = rows.map(row => timed(row, 20)).filter(Boolean) as Timed[]
  const { from, to } = range(items)
  return <div className="sv-week">
    <DayTabs lang={lang} days={days} current={days.includes(current) ? current : days[0]} onChange={setCurrent} className="sv-daytabs--mobile" />
    <div className="sv-week__grid" style={{ '--days': days.length, '--sv-hour': `${60 * scale}px` } as CSSProperties}>
      <div className="sv-week__axiscol"><div className="sv-week__head" aria-hidden="true" /><Axis from={from} to={to} scale={scale} /></div>
      {days.map(date => <div className={`sv-week__day${date === (days.includes(current) ? current : days[0]) ? ' is-current' : ''}`} key={date}>
        <h3 className="sv-week__head">{dayOf(date).name[lang]}</h3>
        <div className="sv-col" style={{ height: (to - from) * scale }}>{layout(items.filter(item => item.row.day === date)).map(item => <Block key={item.row.id} lang={lang} item={item} from={from} scale={scale} onPick={onPick} />)}</div>
      </div>)}
    </div>
  </div>
}

// 2. Timetable jak na festiwalu: jeden dzień, kolumna = zawody (w niedzielę: dystanse triathlonu), godziny w dół.
const sundayTracks: Record<string, string> = {
  'tri-pakiety-dzieci': 'tri-dzieci', 'dzieci-odprawa': 'tri-dzieci', dzieci: 'tri-dzieci', 'dzieci-dekoracja': 'tri-dzieci',
  'triathlon-odprawa': 'tri-olimpijka', olimpijka: 'tri-olimpijka', 'olimpijka-limit-rower': 'tri-olimpijka', 'olimpijka-limit': 'tri-olimpijka', 'olimpijka-dekoracja': 'tri-olimpijka',
  'sprint-odprawa': 'tri-sprint', sprint: 'tri-sprint', 'sprint-limit': 'tri-sprint', 'sztafety-sprint-limit': 'tri-sprint', 'sprint-dekoracja': 'tri-sprint',
  'triathlon-office': 'tri-strefa', 'triathlon-rowery': 'tri-strefa', 'trasa-kolarska-zamkniecie': 'tri-strefa', 'triathlon-rowery-odbior': 'tri-strefa',
}
const trackOrder = ['open-water', 'bieg-nad-wadolem', 'biegi-dzieci', 'triathlon-lipiany', 'tri-strefa', 'tri-dzieci', 'tri-olimpijka', 'tri-sprint', 'festyn']
const trackNames: Record<string, Localized> = {
  'tri-strefa': text('Biuro i strefa zmian', 'Büro und Wechselzone'), 'tri-dzieci': text('Triathlon dzieci', 'Kindertriathlon'),
  'tri-olimpijka': text('Olimpijka i sztafety olimpijskie', 'Olympisch und olympische Staffeln'), 'tri-sprint': text('Sprint 4:18:4 i sztafety krótkie', 'Sprint 4:18:4 und kurze Staffeln'),
  'triathlon-lipiany': text('Triathlon: pakiety na niedzielę', 'Triathlon: Unterlagen für Sonntag'),
}
function Timetable({ lang, rows, onPick }: Props & { rows: ScheduleItem[]; onPick: (row: ScheduleItem) => void }) {
  const days = daysWith(rows)
  const [current, setCurrent] = useState(days[0])
  const day = days.includes(current) ? current : days[0]
  const scale = 2, items = rows.filter(row => row.day === day).map(row => timed(row, 25)).filter(Boolean) as Timed[]
  const { from, to } = range(items)
  const track = (row: ScheduleItem) => sundayTracks[row.id] || scheduleFilterOf(row).id
  const tracks = trackOrder.filter(id => items.some(item => track(item.row) === id))
  // Kolumna z nakładającymi się punktami (np. pakiety i odprawy Open Water) dostaje proporcjonalnie więcej miejsca.
  const placed = Object.fromEntries(tracks.map(id => [id, layout(items.filter(item => track(item.row) === id))]))
  const columns = tracks.map(id => { const lanes = Math.max(...placed[id].map(item => item.lanes)); return `minmax(${Math.max(125, 90 * lanes)}px, ${lanes}fr)` }).join(' ')
  return <div className="sv-timetable">
    <DayTabs lang={lang} days={days} current={day} onChange={setCurrent} />
    <div className="sv-timetable__scroll"><div className="sv-timetable__grid" style={{ gridTemplateColumns: `var(--axis) ${columns}`, '--sv-hour': `${60 * scale}px` } as CSSProperties}>
      <div className="sv-timetable__corner" />
      {tracks.map(id => { const sample = items.find(item => track(item.row) === id)!.row; return <h3 key={id} className={`sv-timetable__head ${tone(sample)}`}>{(trackNames[id] || scheduleFilterOf(sample).label)[lang]}</h3> })}
      <Axis from={from} to={to} scale={scale} />
      {tracks.map(id => <div className="sv-col" key={id} style={{ height: (to - from) * scale }}>{placed[id].map(item => <Block key={item.row.id} lang={lang} item={item} from={from} scale={scale} onPick={onPick} />)}</div>)}
    </div></div>
  </div>
}

// 3. Oś czasu z kartkami z kalendarza (jak widok „harmonogram” w kalendarzu telefonu).
function CalendarPage({ lang, date }: Props & { date: string }) {
  const parts = dateParts(date, lang)
  return <div className="sv-calpage" aria-hidden="true"><span className="sv-calpage__weekday">{parts.weekday}</span><span className="sv-calpage__day">{parts.day}</span><span className="sv-calpage__month">{parts.month} {edition.year}</span></div>
}
function Timeline({ lang, rows }: Props & { rows: ScheduleItem[] }) {
  return <ol className="sv-timeline">{[...rows].sort(byTime).map(row => <li key={row.id} className={`sv-timeline__item ${tone(row)}${isStart(row) ? ' sv-timeline__item--start' : ''}`}>
    <span className="sv-timeline__time">{timeLabel(row, lang)}</span><span className="sv-timeline__dot" aria-hidden="true" />
    <div className="sv-timeline__card"><span className="sv-timeline__tag">{isStart(row) && <b>START</b>}{scheduleFilterOf(row).label[lang]}</span><strong>{row.name[lang]}</strong>{row.place && <span className="sv-timeline__place">{row.place[lang]}</span>}</div>
  </li>)}</ol>
}
function Agenda({ lang, rows }: Props & { rows: ScheduleItem[] }) {
  return <div className="sv-agenda">{daysWith(rows).map(date => <section className="sv-agenda__day" key={date} aria-label={dayOf(date).name[lang]}><CalendarPage lang={lang} date={date} /><Timeline lang={lang} rows={rows.filter(row => row.day === date)} /></section>)}</div>
}

// 4. Kalendarz miesiąca: czerwiec 2027, weekend zawodów i termin zapisów; kliknięty dzień pokazuje się niżej.
const deadlines: { date: string; label: Localized; to: string }[] = [
  { date: '2027-06-06', label: text('Koniec zapisów online na biegi dzieci', 'Ende der Online-Anmeldung Kinderläufe'), to: kidsRuns.slug },
]
function MonthCalendar({ lang, rows, onPick }: Props & { rows: ScheduleItem[]; onPick: (row: ScheduleItem) => void }) {
  const days = daysWith(rows)
  const [selected, setSelected] = useState(days[0])
  const day = days.includes(selected) ? selected : days[0]
  const first = new Date('2027-06-01T12:00:00'), offset = (first.getDay() + 6) % 7
  const cells = Array.from({ length: Math.ceil((offset + 30) / 7) * 7 }, (_, index) => new Date(2027, 5, index - offset + 1, 12))
  const iso = (value: Date) => `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`
  const weekdays = lang === 'pl' ? ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'] : ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
  return <div className="sv-month">
    <div className="sv-month__calendar">
      <h3 className="sv-month__title">{ui(lang, 'Czerwiec', 'Juni')} {edition.year}</h3>
      <div className="sv-month__grid">
        {weekdays.map(name => <span className="sv-month__weekday" key={name}>{name}</span>)}
        {cells.map(value => {
          const date = iso(value), inMonth = value.getMonth() === 5, chips = rows.filter(row => row.day === date && shortNames[row.id]).sort(byTime), deadline = deadlines.find(item => item.date === date)
          const content = <><span className="sv-month__number">{value.getDate()}</span>
            {chips.map(row => <span className={`sv-month__chip ${tone(row)}`} key={row.id}><span className="sv-dot" /><b>{timeLabel(row, lang)}</b> {shortNames[row.id][lang]}</span>)}
            {deadline && <span className="sv-month__deadline">{deadline.label[lang]}</span>}</>
          return days.includes(date) ? <button type="button" key={date} className={`sv-month__cell sv-month__cell--event${date === day ? ' is-selected' : ''}`} aria-pressed={date === day} onClick={() => setSelected(date)}>{content}</button>
            : deadline ? <Link key={date} className="sv-month__cell sv-month__cell--deadline" to={path(lang, deadline.to)}>{content}</Link>
            : <span key={date} className={`sv-month__cell${inMonth ? '' : ' sv-month__cell--out'}`}>{content}</span>
        })}
      </div>
    </div>
    <section className="sv-month__details" aria-live="polite"><h3>{dayOf(day).name[lang]}</h3><ul className="sv-month__list">{rows.filter(row => row.day === day).sort(byTime).map(row => <li key={row.id}><button type="button" className={`sv-month__row ${tone(row)}${isStart(row) ? ' is-start' : ''}`} onClick={() => onPick(row)}><span className="sv-month__time">{timeLabel(row, lang)}</span><span className="sv-dot" /><span>{row.name[lang]}</span></button></li>)}</ul></section>
  </div>
}

// 5. Mój plan: zaznacz swoje starty, a strona ułoży osobisty harmonogram do pobrania do kalendarza.
const triathlonDay = ['triathlon-pakiety-sobota', 'triathlon-office', 'triathlon-rowery']
const planOptions: { id: string; label: Localized; group: 'start' | 'other'; rows: string[] }[] = [
  { id: 'ow1000', group: 'start', label: text('Open Water 1000 m', 'Open Water 1000 m'), rows: ['ow-pakiety-1000', 'ow-odprawa-1000', '1000', 'ow-limit-1000', 'ow-dekoracja'] },
  { id: 'ow3000', group: 'start', label: text('Open Water 3000 m', 'Open Water 3000 m'), rows: ['ow-pakiety-3000', 'ow-odprawa-3000', '3000', 'ow-limit-3000', 'ow-dekoracja'] },
  { id: 'bieg', group: 'start', label: text('Bieg nad Wądołem', 'Lauf am Wądół'), rows: ['bieg-pakiety', 'bieg-odprawa', 'bieg', 'bieg-limit', 'bieg-dekoracja'] },
  { id: 'sprint', group: 'start', label: text('Sprint 4:18:4 / sztafeta krótka', 'Sprint 4:18:4 / kurze Staffel'), rows: [...triathlonDay, 'sprint-odprawa', 'sprint', 'sprint-limit', 'sztafety-sprint-limit', 'sprint-dekoracja', 'triathlon-rowery-odbior'] },
  { id: 'olimpijka', group: 'start', label: text('Olimpijka / sztafeta olimpijska', 'Olympisch / olympische Staffel'), rows: [...triathlonDay, 'triathlon-odprawa', 'olimpijka', 'olimpijka-limit-rower', 'trasa-kolarska-zamkniecie', 'olimpijka-limit', 'olimpijka-dekoracja', 'triathlon-rowery-odbior'] },
  { id: 'dzieci', group: 'start', label: text('Triathlon dzieci (dziecko startuje)', 'Kindertriathlon (Kind startet)'), rows: ['triathlon-pakiety-sobota', 'tri-pakiety-dzieci', 'triathlon-rowery', 'dzieci-odprawa', 'dzieci', 'dzieci-dekoracja', 'triathlon-rowery-odbior'] },
  { id: 'biegi-dzieci', group: 'start', label: text('Biegi dzieci (dziecko startuje)', 'Kinderläufe (Kind startet)'), rows: ['biegi-dzieci-numery', 'biegi-dzieci-rozgrzewka', 'biegi-dzieci', 'biegi-dzieci-dekoracja'] },
  { id: 'kibic', group: 'other', label: text('Kibicuję: wszystkie starty i dekoracje', 'Ich schaue zu: alle Starts und Siegerehrungen'), rows: [...starts, 'bieg-pierwsi', 'ow-dekoracja', 'bieg-dekoracja', 'biegi-dzieci-dekoracja', 'dzieci-dekoracja', 'sprint-dekoracja', 'olimpijka-dekoracja'] },
  { id: 'festyn', group: 'other', label: text('Festyn i ceremonie', 'Fest und Zeremonien'), rows: edition.schedule.filter(row => row.event === 'weekend').map(row => row.id) },
]
function MyPlan({ lang }: Props) {
  const [params, setParams] = useSearchParams()
  const raw = params.get('plan'), picked = raw === null ? ['sprint'] : raw.split(',').filter(Boolean)
  const toggle = (id: string) => {
    const next = new URLSearchParams(params), value = picked.includes(id) ? picked.filter(item => item !== id) : [...picked, id]
    next.set('plan', value.join(',')); setParams(next, { replace: true, preventScrollReset: true })
  }
  const ids = new Set(planOptions.filter(option => picked.includes(option.id)).flatMap(option => option.rows))
  const rows = edition.schedule.filter(row => ids.has(row.id))
  const option = (group: 'start' | 'other') => planOptions.filter(item => item.group === group).map(item => <button type="button" key={item.id} className="sv-plan__option" aria-pressed={picked.includes(item.id)} onClick={() => toggle(item.id)}><span className="sv-plan__check" aria-hidden="true">{picked.includes(item.id) && <Icon name="check" />}</span>{item.label[lang]}</button>)
  return <div className="sv-plan">
    <div className="sv-plan__picker">
      <p className="sv-plan__label">{ui(lang, 'Startuję w:', 'Ich starte bei:')}</p><div className="sv-plan__options">{option('start')}</div>
      <p className="sv-plan__label">{ui(lang, 'Przyjeżdżam też:', 'Ich komme auch:')}</p><div className="sv-plan__options">{option('other')}</div>
    </div>
    {rows.length ? <div className="sv-plan__result">
      <div className="sv-plan__actions"><p><strong>{ui(lang, 'Twój plan', 'Dein Plan')}</strong> · {rows.length} {ui(lang, 'punktów', 'Punkte')}</p><button type="button" className="button" onClick={() => downloadIcs(rows, lang)}>{ui(lang, 'Dodaj do kalendarza (.ics)', 'In den Kalender (.ics)')}</button><button type="button" className="button button--outline" onClick={() => window.print()}>{ui(lang, 'Drukuj', 'Drucken')}</button></div>
      <div className="sv-agenda">{daysWith(rows).map(date => <section className="sv-agenda__day" key={date}><CalendarPage lang={lang} date={date} /><Timeline lang={lang} rows={rows.filter(row => row.day === date)} /></section>)}</div>
      {picked.some(id => ['sprint', 'olimpijka', 'dzieci'].includes(id)) && <p className="sv-plan__note">{ui(lang, 'Pakiet na niedzielę odbierzesz w sobotę 17:00–20:00 albo w niedzielę rano — wybierz jedną z godzin.', 'Die Unterlagen für Sonntag holst du am Samstag 17:00–20:00 Uhr oder am Sonntagmorgen ab.')}</p>}
    </div> : <p className="sv-plan__empty">{ui(lang, 'Zaznacz swoje starty powyżej — plan ułoży się sam.', 'Wähle oben deine Starts — der Plan entsteht automatisch.')}</p>}
  </div>
}

export default function ScheduleVariants({ lang, variant, rows }: Props & { variant: number; rows: ScheduleItem[] }) {
  const [picked, setPicked] = useState<ScheduleItem | null>(null)
  const key = `${variant}:${rows.map(row => row.id).join()}`
  useEffect(() => setPicked(null), [key])
  const pick = (row: ScheduleItem) => setPicked(row)
  if (!variant) return null
  return <section className="section sv-section"><div className="shell">
    {variant === 1 && <WeekCalendar lang={lang} rows={rows} onPick={pick} />}
    {variant === 2 && <Timetable lang={lang} rows={rows} onPick={pick} />}
    {variant === 3 && <Agenda lang={lang} rows={rows} />}
    {variant === 4 && <MonthCalendar lang={lang} rows={rows} onPick={pick} />}
    {variant === 5 && <MyPlan lang={lang} />}
    <DetailSheet lang={lang} row={picked} onClose={() => setPicked(null)} />
  </div></section>
}
