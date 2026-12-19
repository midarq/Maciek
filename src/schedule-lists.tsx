// ROBOCZE (19.12.2026): 5 wersji harmonogramu jako listy — sobota po lewej, niedziela po prawej.
// Widoczne tylko pod /harmonogram/?wersja=1…5. Po wyborze zostaje jedna, resztę usuwamy.
import type { CSSProperties, ReactNode } from 'react'
import type { Locale } from './data'
import { edition, scheduleFilterOf } from './edition'
import type { ScheduleItem } from './edition'
import { scheduleDays, sundayTracks, trackNames, trackOrder } from './schedule-timetable'
import './schedule-lists.css'

type Props = { lang: Locale; rows: ScheduleItem[] }
const starts = ['1000', '3000', 'bieg', 'biegi-dzieci', 'dzieci', 'olimpijka', 'sprint']
const isStart = (row: ScheduleItem) => starts.includes(row.id)
const minutes = (row: ScheduleItem) => { const match = row.time?.match(/(\d{1,2}):(\d{2})/); return match ? Number(match[1]) * 60 + Number(match[2]) : Infinity }
const byTime = (rows: ScheduleItem[]) => [...rows].sort((a, b) => minutes(a) - minutes(b))
const time = (row: ScheduleItem, lang: Locale) => (row.time || '').replace(/^od /, lang === 'pl' ? 'od ' : 'ab ').replace(/^do /, lang === 'pl' ? 'do ' : 'bis ').replace(/^ok\. /, lang === 'pl' ? 'ok. ' : 'ca. ')
const tone = (row: ScheduleItem) => `sl-tone--${scheduleFilterOf(row).id}`
const rowClass = (row: ScheduleItem, base: string) => `${base} ${tone(row)}${isStart(row) ? ' is-start' : ''}`
function DayHead({ lang, date }: { lang: Locale; date: string }) {
  const value = new Date(`${date}T12:00:00`), locale = lang === 'pl' ? 'pl-PL' : 'de-DE'
  return <h3 className="sl-dayhead"><span className="sl-dayhead__weekday">{new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(value)}</span><span className="sl-dayhead__date">{new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(value)}</span></h3>
}
const perDay = (rows: ScheduleItem[], render: (date: string, dayRows: ScheduleItem[]) => ReactNode) =>
  scheduleDays(rows).map(date => <section className="sl-day" key={date}>{render(date, byTime(rows.filter(row => row.day === date)))}</section>)

// 1. Lista klasyczna: godzina, nazwa, miejsce pod spodem; pasek koloru = zawody, starty pogrubione.
function Classic({ lang, rows }: Props) {
  return <>{perDay(rows, (date, dayRows) => <><DayHead lang={lang} date={date} /><ol className="sl-list">{dayRows.map(row => <li key={row.id} className={rowClass(row, 'sl-row')}><span className="sl-time">{time(row, lang)}</span><span className="sl-what"><span className="sl-name">{row.name[lang]}</span>{row.place && <span className="sl-place">{row.place[lang]}</span>}</span></li>)}</ol></>)}</>
}

// 2. Pogrupowana po zawodach: w każdym dniu osobne bloki (w niedzielę: dzieci, sprint, olimpijka, biuro).
function Grouped({ lang, rows }: Props) {
  const track = (row: ScheduleItem) => sundayTracks[row.id] || scheduleFilterOf(row).id
  return <>{perDay(rows, (date, dayRows) => <><DayHead lang={lang} date={date} />{trackOrder.filter(id => dayRows.some(row => track(row) === id)).map(id => {
    const items = dayRows.filter(row => track(row) === id)
    return <div className={`sl-group ${tone(items[0])}`} key={id}><h4>{(trackNames[id] || scheduleFilterOf(items[0]).label)[lang]}</h4><ol className="sl-list">{items.map(row => <li key={row.id} className={rowClass(row, 'sl-row')}><span className="sl-time">{time(row, lang)}</span><span className="sl-name">{row.name[lang]}</span></li>)}</ol></div>
  })}</>)}</>
}

// 3. Oś czasu: pionowa linia z kropkami, starty jako wyróżnione kropki i karty.
function Timeline({ lang, rows }: Props) {
  return <>{perDay(rows, (date, dayRows) => <><DayHead lang={lang} date={date} /><ol className="sl-axis">{dayRows.map(row => <li key={row.id} className={rowClass(row, 'sl-axis__item')}><span className="sl-time">{time(row, lang)}</span><span className="sl-axis__dot" aria-hidden="true" /><span className="sl-what"><span className="sl-name">{row.name[lang]}</span>{row.place && <span className="sl-place">{row.place[lang]}</span>}</span></li>)}</ol></>)}</>
}

// 4. Plakat: ciemne panele jak drukowany program zawodów, godziny na żółto.
function Poster({ lang, rows }: Props) {
  return <>{perDay(rows, (date, dayRows) => <div className="sl-poster"><DayHead lang={lang} date={date} /><ol className="sl-list">{dayRows.map(row => <li key={row.id} className={rowClass(row, 'sl-row')}><span className="sl-time">{time(row, lang)}</span><span className="sl-name">{row.name[lang]}</span></li>)}</ol></div>)}</>
}

// 5. Wspólne godziny: tabela Godzina | Sobota | Niedziela, żeby od razu widać, co dzieje się o tej samej porze.
function Hours({ lang, rows }: Props) {
  const days = scheduleDays(rows), timedRows = rows.filter(row => minutes(row) < Infinity)
  const hours = [...new Set(timedRows.map(row => Math.floor(minutes(row) / 60)))].sort((a, b) => a - b)
  const label = (date: string) => edition.days.find(day => day.date === date)!.name[lang]
  return <table className="sl-hours" style={{ '--days': days.length } as CSSProperties}>
    <thead><tr><th scope="col"><span className="sl-sr">{lang === 'pl' ? 'Godzina' : 'Uhrzeit'}</span></th>{days.map(date => <th scope="col" key={date}>{label(date)}</th>)}</tr></thead>
    <tbody>{hours.map(hour => <tr key={hour}><th scope="row">{hour}:00</th>{days.map(date => <td key={date}>{byTime(timedRows.filter(row => row.day === date && Math.floor(minutes(row) / 60) === hour)).map(row => <p key={row.id} className={rowClass(row, 'sl-cell')}><span className="sl-time">{time(row, lang)}</span> <span className="sl-name">{row.name[lang]}</span></p>)}</td>)}</tr>)}</tbody>
  </table>
}

export const listVersions: [number, string, string][] = [
  [1, '1. Lista klasyczna', 'Godzina, nazwa i miejsce. Kolorowy pasek = zawody, starty pogrubione. Na telefonie: najpierw cała sobota, pod nią niedziela.'],
  [2, '2. Pogrupowana po zawodach', 'W każdym dniu osobny blok dla każdych zawodów (w niedzielę: biuro, dzieci, olimpijka, sprint). Bez miejsc — krótko. Na telefonie: sobota, pod nią niedziela.'],
  [3, '3. Oś czasu', 'Pionowa linia z kropkami, starty wyróżnione. Na telefonie: dni pod sobą, nazwa dnia zostaje przyklejona u góry przy przewijaniu.'],
  [4, '4. Plakat', 'Ciemne panele jak drukowany program zawodów. Na telefonie: dni obok siebie, przesuwasz palcem w bok (niedziela wystaje z prawej).'],
  [5, '5. Wspólne godziny', 'Tabela Godzina | Sobota | Niedziela — widać, co dzieje się o tej samej porze. Na telefonie też dwie kolumny obok siebie.'],
]
export default function ScheduleLists({ lang, rows, version }: Props & { version: number }) {
  const Version = [Classic, Grouped, Timeline, Poster, Hours][version - 1]
  return <div className={`sl sl--v${version}`} style={{ '--days': scheduleDays(rows).length } as CSSProperties}><Version lang={lang} rows={rows} /></div>
}
