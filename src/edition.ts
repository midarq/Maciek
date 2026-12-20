import type { Locale, Localized } from './data'
import { arrivalInfo, childrenCategories, equipment, festivalInfo, guardianRules, officeInfo, packages, places, relayChanges, relayTeam, relayVariants, routeDescriptions, routeMaps, runningDistance, schedulePlaces, showDetail, spectatorPoints } from './details'
import type { RouteMap } from './details'
import { kidsRuns } from './kids-runs'

export const text = (pl: string, de: string): Localized => ({ pl, de })
export const say = (lang: Locale, pl: string, de: string) => lang === 'pl' ? pl : de
export type EventId = 'triathlon' | 'open-water' | 'bieg' | 'dzieci'
export type TriathlonVariant = 'sprint' | 'olimpijka' | 'sztafety' | 'dzieci'
export interface Event2027 {
  id: EventId
  name: Localized
  titleLines: [Localized, Localized]
  titleAccent: Localized
  slug: string
  image: string
  imageWidth: number
  imageHeight: number
  description: Localized
  distance: Localized
}
export interface ScheduleItem {
  id: string
  event: EventId | 'weekend' | 'biegi-dzieci'
  name: Localized
  day: string | null
  time: string | null
  place: Localized | null
}
export interface EventResources {
  startPlace: Localized | null
  routeDescription: Localized | null
  maps: RouteMap[]
  rules: { name: Localized; url: string } | null
  equipment: Localized[] | null
  package: Localized[] | null
}
function eventResources(id: EventId): EventResources {
  const routeArea = { triathlon: 'triathlonRoutes', dzieci: 'childrenRoute', 'open-water': 'openWaterRoute', bieg: 'runningRoute' } as const
  const equipmentArea = { triathlon: 'triathlonEquipment', dzieci: 'childrenEquipment', 'open-water': 'openWaterEquipment', bieg: 'runningEquipment' } as const
  const packageArea = { triathlon: 'triathlonPackage', dzieci: 'childrenPackage', 'open-water': 'openWaterPackage', bieg: 'runningPackage' } as const
  // Miejsca startu podają regulaminy 2027 (wersja uzgodniona 9.12.2026).
  const startPlace = id === 'triathlon' || id === 'dzieci' ? places.beach : id === 'bieg' ? places.mgok : places.openWaterStart
  return {
    startPlace,
    routeDescription: showDetail(routeArea[id]) ? routeDescriptions[id] : null,
    maps: id === 'triathlon' && showDetail('triathlonRoutes') ? routeMaps.filter(map => map.variant !== '1000')
      : id === 'open-water' && showDetail('openWater1000Route') ? routeMaps.filter(map => map.variant === '1000') : [],
    rules: null,
    equipment: showDetail(equipmentArea[id]) ? equipment[id] : null,
    package: showDetail(packageArea[id]) ? packages[id] : null,
  }
}

export const events2027: Event2027[] = [
  { id: 'triathlon', titleAccent: text('Triathlon', 'Triathlon'), name: text('Triathlon Lipiany', 'Triathlon Lipiany'), titleLines: [text('Triathlon', 'Triathlon'), text('Lipiany', 'Lipiany')], slug: 'zawody/triathlon-lipiany', image: '/assets/img/home-triathlon-clean.webp', imageWidth: 1402, imageHeight: 1122, description: text('Sprint, olimpijka albo sztafeta. Wybierz dystans i zmierz się z triathlonem w Lipianach.', 'Sprint, olympische Distanz oder Staffel. Wähle deine Distanz und stell dich dem Triathlon in Lipiany.'), distance: text('Sprint · Olimpijka · Sztafety', 'Sprint · Olympisch · Staffeln') },
  { id: 'open-water', titleAccent: text('Open Water', 'Open Water'), name: text('Wądół Open Water', 'Wądół Open Water'), titleLines: [text('Wądół', 'Wądół'), text('Open Water', 'Open Water')], slug: 'zawody/open-water', image: '/assets/img/home-open-water-clean.webp', imageWidth: 1402, imageHeight: 1122, description: text('Podejmij wyzwanie wód otwartych w Lipianach na dystansie 1000 m lub 3000 m.', 'Stell dich der Freiwasser-Herausforderung in Lipiany über 1000 m oder 3000 m.'), distance: text('1000 m · 3000 m', '1000 m · 3000 m') },
  { id: 'bieg', titleAccent: text('Bieg', 'Lauf'), name: text('Bieg nad Wądołem', 'Lauf am Wądół'), titleLines: [text('Bieg nad', 'Lauf am'), text('Wądołem', 'Wądół')], slug: 'zawody/bieg-nad-wadolem', image: '/assets/img/home-bieg-clean.webp', imageWidth: 1402, imageHeight: 1122, description: text('Bieg ku czci Alexa. Dołącz do tego wyjątkowego wydarzenia.', 'Ein Lauf zu Ehren von Alex. Sei bei diesem besonderen Ereignis dabei.'), distance: text('', '') },
  { id: 'dzieci', titleAccent: text('Triathlon', 'Triathlon'), name: text('Triathlon dzieci', 'Kindertriathlon'), titleLines: [text('Triathlon', 'Triathlon'), text('dzieci', 'für Kinder')], slug: 'zawody/triathlon-lipiany#dzieci', image: '/assets/img/tresc/289594026_567886484706034_4173012077054302764_n.jpg', imageWidth: 1400, imageHeight: 934, description: text('Sportowa przygoda dla najmłodszych.', 'Sport für die Jüngsten.'), distance: text('', '') },
]

// Program i ustawienia edycji 2027. Treści i potwierdzenia są w details.ts.
// Null oznacza brak potwierdzonej informacji.
// Propozycje z edycji 2026 są widoczne tylko w podglądzie lub po potwierdzeniu w details.ts.
export const edition = {
  year: 2027,
  weekend: text('12–13 czerwca 2027', '12.–13. Juni 2027'),
  // title: nagłówek dnia w programie weekendu; notes: „Ważne informacje” (**…** — wyróżnienie).
  // notes roboczo nigdzie niewyświetlane (19.12 zdjęte z harmonogramu, czekają na nowe miejsce). Niedziela według dokumentu organizatora z 10.12.2026.
  days: [
    { date: '2027-06-12', name: text('Sobota, 12 czerwca', 'Samstag, 12. Juni') },
    { date: '2027-06-13', name: text('Niedziela, 13 czerwca', 'Sonntag, 13. Juni'), title: text('Niedziela, 13 czerwca 2027 — Triathlon Lipiany', 'Sonntag, 13. Juni 2027 — Triathlon Lipiany'), notes: [
      text('Dzieci i młodzież muszą zakończyć wstawianie rowerów oraz przygotowania odpowiednio wcześniej, aby stawić się na odprawie o **9:30**.', 'Kinder und Jugendliche müssen ihre Räder rechtzeitig in die Wechselzone bringen und die Vorbereitungen so früh abschließen, dass sie um **9:30 Uhr** bei der Wettkampfbesprechung sind.'),
      text('Limit ukończenia olimpijki i sztafet olimpijskich wynosi **4 godziny od startu**.', 'Das Zeitlimit für die olympische Distanz und die olympischen Staffeln beträgt **4 Stunden ab dem Start**.'),
      text('Pakiety na wszystkie niedzielne konkurencje można odebrać również **w sobotę, 12 czerwca, w godzinach 17:00–20:00**, w Hali Sportowej przy ul. Kopernika 9 w Lipianach.', 'Die Startunterlagen für alle Wettkämpfe am Sonntag können auch **am Samstag, 12. Juni, von 17:00 bis 20:00 Uhr** in der Sporthalle an der ul. Kopernika 9 in Lipiany abgeholt werden.'),
    ] },
  ] as { date: string; name: Localized; title?: Localized; notes?: Localized[] }[],
  location: 'Lipiany',
  heroImage: '/assets/img/home-hero-panorama.webp',
  heroMobileImage: '/assets/img/home-hero-triathlon.webp',
  registration: {
    // Ogólne „Zapisz się” (menu, strona główna): lista wydarzeń Foxtera z filtrem na Lipiany — same nasze
    // zawody (sprawdzone 20.12.2026); osobnej strony organizatora Foxter nie ma.
    all: 'https://foxter-sport.pl/events?city=Lipiany',
    // Strony zapisów w Foxterze (przekazane 10.12.2026). Zapisy dzieci są na
    // stronie triathlonu, razem z pozostałymi dystansami niedzieli. Osobne
    // formularze dystansów (np. bezpośrednio do Sprintu) wpisz w variants.
    // Formularz sobotnich biegów dzieci: kidsRuns.signupUrl w kids-runs.ts.
    events: { triathlon: 'https://foxter-sport.pl/triathlon-lipiany-2027', 'open-water': 'https://foxter-sport.pl/wado-open-water-2027', bieg: 'https://foxter-sport.pl/bieg-nad-wadolem-2027', dzieci: 'https://foxter-sport.pl/triathlon-lipiany-2027' } as Record<EventId, string | null>,
    variants: { sprint: null, olimpijka: null, sztafety: null, dzieci: null, '1000': null, '3000': null } as Record<string, string | null>,
    // Czy zapisy w Foxterze są otwarte (od 16.12.2026, 00:00, na wszystkich trzech
    // stronach). Przy false przyciski pokazują „Zapisy wkrótce”, ale dalej prowadzą
    // na stronę zawodów w Foxterze.
    open: { triathlon: true, 'open-water': true, bieg: true, dzieci: true } as Record<EventId, boolean>,
  },
  resources: { triathlon: eventResources('triathlon'), 'open-water': eventResources('open-water'), bieg: eventResources('bieg'), dzieci: eventResources('dzieci') } as Record<EventId, EventResources>,
  // Program od organizatorów podaje 1000 m i 3000 m, a edycja 2026 miała
  // 1000 m i 5000 m. Regulamin Open Water 2027 (przekazany 8.12.2026) potwierdza
  // 1000 m i 3000 m. Gdyby jednak obowiązywało 5000 m, zmień tę tablicę, id
  // wiersza '3000' w schedule, klucz w registration.variants oraz opis
  // i distance wydarzenia 'open-water'.
  openWaterDistances: ['1000', '3000'],
  openWaterDistancesConfirmed: true,
  // Program weekendu przekazany przez organizatorów (wiadomość od Macieja,
  // listopad 2026); niemieckie etykiety to tłumaczenie tych samych punktów —
  // do przejrzenia przez tłumacza.
  // Sobota: program z dokumentu „Lipiany 2027 — Sobota: harmonogram i zmiany”
  // (grudzień 2026) i instrukcji A2 (bezpłatne biegi dzieci w ramach festynu,
  // własny regulamin 08). Te same godziny są w regulaminach Open Water i biegu.
  // Regulaminy 2027 z 14.12.2026 (z tymi godzinami) organizator zatwierdził
  // 16.12.2026 — zmiana godziny wymaga też zmiany w regulaminach (PDF).
  // Niedziela: 19 pozycji z miejscami według dokumentu organizatora z 10.12.2026
  // („Triathlon Lipiany 2027 — harmonogram”), zgodne z regulaminami; sztafety
  // startują razem z olimpijką (11:00) i dystansem 4:18:4 (11:45), bez osobnego wiersza.
  schedule: [
    // --- Sobota: Open Water, Bieg nad Wądołem i festyn rodzinny ---
    { id: 'ow-pakiety-1000', event: 'open-water', name: text('Odbiór pakietów Open Water 1000 m', 'Abholung der Startunterlagen Open Water 1000 m'), day: '2027-06-12', time: '9:30–11:00', place: places.saturdayOffice },
    { id: 'ow-pakiety-3000', event: 'open-water', name: text('Odbiór pakietów Open Water 3000 m', 'Abholung der Startunterlagen Open Water 3000 m'), day: '2027-06-12', time: '9:30–12:00', place: places.saturdayOffice },
    { id: 'weekend-otwarcie', event: 'weekend', name: text('Otwarcie Sportowego Weekendu w Lipianach', 'Eröffnung des Sportwochenendes in Lipiany'), day: '2027-06-12', time: '11:00', place: places.announced },
    { id: 'ow-odprawa-1000', event: 'open-water', name: text('Odprawa dystansu 1000 m', 'Wettkampfbesprechung 1000 m'), day: '2027-06-12', time: '11:15', place: places.openWaterStart },
    { id: '1000', event: 'open-water', name: text('Start Open Water 1000 m', 'Start Open Water 1000 m'), day: '2027-06-12', time: '11:30', place: places.openWaterStart },
    { id: 'bieg-pakiety', event: 'bieg', name: text('Odbiór pakietów biegu', 'Abholung der Startunterlagen Lauf'), day: '2027-06-12', time: '12:00–14:15', place: places.saturdayOffice },
    { id: 'ow-limit-1000', event: 'open-water', name: text('Koniec limitu 1000 m (40 minut)', 'Ende des Zeitlimits 1000 m (40 Minuten)'), day: '2027-06-12', time: '12:10', place: null },
    { id: 'ow-odprawa-3000', event: 'open-water', name: text('Odprawa dystansu 3000 m', 'Wettkampfbesprechung 3000 m'), day: '2027-06-12', time: '12:15', place: places.openWaterStart },
    { id: '3000', event: 'open-water', name: text('Start Open Water 3000 m', 'Start Open Water 3000 m'), day: '2027-06-12', time: '12:30', place: places.openWaterStart },
    { id: 'festyn-gastronomia', event: 'weekend', name: text('Otwarcie gastronomii i strefy wystawców', 'Gastronomie und Ausstellerbereich öffnen'), day: '2027-06-12', time: '13:00', place: places.festival },
    { id: 'ow-limit-3000', event: 'open-water', name: text('Koniec limitu 3000 m (90 minut)', 'Ende des Zeitlimits 3000 m (90 Minuten)'), day: '2027-06-12', time: '14:00', place: null },
    { id: 'ow-dekoracja', event: 'open-water', name: text('Wspólna dekoracja obu dystansów Open Water', 'Gemeinsame Siegerehrung beider Open-Water-Distanzen'), day: '2027-06-12', time: '14:15–14:35', place: places.announced },
    { id: 'bieg-odprawa', event: 'bieg', name: text('Odprawa i wspólna rozgrzewka biegaczy', 'Wettkampfbesprechung und gemeinsames Aufwärmen der Läufer'), day: '2027-06-12', time: '14:45', place: places.mgok },
    { id: 'bieg', event: 'bieg', name: text('Start Biegu nad Wądołem — około 8 km', 'Start Lauf am Wądół — ca. 8 km'), day: '2027-06-12', time: '15:00', place: places.mgok },
    { id: 'festyn-otwarcie', event: 'weekend', name: text('Otwarcie festynu rodzinnego', 'Eröffnung des Familienfestes'), day: '2027-06-12', time: '15:00', place: places.festival },
    { id: 'biegi-dzieci-numery', event: 'biegi-dzieci', name: text('Odbiór numerów dzieci i zapisy na miejscu w miarę wolnych miejsc', 'Startnummern für Kinder und Anmeldung vor Ort bei freien Plätzen'), day: '2027-06-12', time: '15:00–16:30', place: places.kidsRunsDesk },
    { id: 'bieg-pierwsi', event: 'bieg', name: text('Spodziewani pierwsi biegacze na mecie', 'Erste Läufer im Ziel erwartet'), day: '2027-06-12', time: 'ok. 15:30', place: places.runFinish },
    { id: 'bieg-limit', event: 'bieg', name: text('Koniec limitu biegu (75 minut)', 'Ende des Zeitlimits Lauf (75 Minuten)'), day: '2027-06-12', time: '16:15', place: places.runFinish },
    { id: 'bieg-dekoracja', event: 'bieg', name: text('Dekoracja Biegu nad Wądołem', 'Siegerehrung Lauf am Wądół'), day: '2027-06-12', time: '16:30–16:45', place: places.announced },
    { id: 'biegi-dzieci-rozgrzewka', event: 'biegi-dzieci', name: text('Zbiórka i wspólna rozgrzewka dzieci', 'Treffpunkt und gemeinsames Aufwärmen der Kinder'), day: '2027-06-12', time: '16:35', place: places.kidsRuns },
    { id: 'biegi-dzieci', event: 'biegi-dzieci', name: text('Bezpłatne biegi dzieci — start pierwszej serii', 'Kostenlose Kinderläufe — Start des ersten Durchgangs'), day: '2027-06-12', time: '16:45', place: places.kidsRuns },
    { id: 'triathlon-pakiety-sobota', event: 'triathlon', name: text('Odbiór pakietów na niedzielne konkurencje triathlonu', 'Abholung der Startunterlagen für die Triathlonwettkämpfe am Sonntag'), day: '2027-06-12', time: '17:00–20:00', place: places.office },
    { id: 'biegi-dzieci-dekoracja', event: 'biegi-dzieci', name: text('Wspólna dekoracja dzieci i pamiątkowe zdjęcie', 'Gemeinsame Siegerehrung der Kinder und Erinnerungsfoto'), day: '2027-06-12', time: '17:30', place: places.kidsRuns },
    { id: 'festyn-konkursy', event: 'weekend', name: text('Konkursy rodzinne i atrakcje partnerów', 'Familienwettbewerbe und Attraktionen der Partner'), day: '2027-06-12', time: '17:45', place: places.festival },
    { id: 'festyn-final', event: 'weekend', name: text('Finał konkursów z nagrodami', 'Finale der Wettbewerbe mit Preisen'), day: '2027-06-12', time: '18:30', place: places.festival },
    { id: 'festyn-zakonczenie', event: 'weekend', name: text('Zakończenie festynu', 'Ende des Familienfestes'), day: '2027-06-12', time: '19:00', place: places.festival },
    // --- Niedziela: Triathlon Lipiany ---
    { id: 'tri-pakiety-dzieci', event: 'dzieci', name: text('Odbiór pakietów dzieci i młodzieży', 'Abholung der Startunterlagen für Kinder und Jugendliche'), day: '2027-06-13', time: '7:00–8:45', place: places.office },
    { id: 'triathlon-office', event: 'triathlon', name: text('Odbiór pakietów dorosłych i sztafet', 'Abholung der Startunterlagen für Erwachsene und Staffeln'), day: '2027-06-13', time: '7:00–9:30', place: places.office },
    { id: 'triathlon-rowery', event: 'triathlon', name: text('Wstawianie rowerów do strefy zmian', 'Räder in die Wechselzone bringen'), day: '2027-06-13', time: '8:00–9:45', place: places.transition },
    { id: 'dzieci-odprawa', event: 'dzieci', name: text('Odprawa dzieci i opiekunów', 'Wettkampfbesprechung für Kinder und Betreuer'), day: '2027-06-13', time: '9:30', place: places.beach },
    { id: 'dzieci', event: 'dzieci', name: text('Start dzieci i młodzieży', 'Start Kinder und Jugendliche'), day: '2027-06-13', time: '9:45', place: places.beach },
    { id: 'dzieci-dekoracja', event: 'dzieci', name: text('Dekoracja dzieci i młodzieży', 'Siegerehrung Kinder und Jugendliche'), day: '2027-06-13', time: '10:45–11:00', place: places.announced },
    { id: 'triathlon-odprawa', event: 'triathlon', name: text('Odprawa olimpijki i sztafet olimpijskich', 'Wettkampfbesprechung olympische Distanz und olympische Staffeln'), day: '2027-06-13', time: '10:45', place: places.beach },
    { id: 'olimpijka', event: 'triathlon', name: text('Start olimpijki i sztafet olimpijskich: 1500 m / 40 km / 10 km', 'Start olympische Distanz und olympische Staffeln: 1500 m / 40 km / 10 km'), day: '2027-06-13', time: '11:00', place: places.beach },
    { id: 'sprint-odprawa', event: 'triathlon', name: text('Odprawa dystansu 4:18:4 i sztafet krótkich', 'Wettkampfbesprechung Distanz 4:18:4 und kurze Staffeln'), day: '2027-06-13', time: '11:30', place: places.beach },
    { id: 'sprint', event: 'triathlon', name: text('Start dystansu 4:18:4 i sztafet krótkich: 400 m / 18 km / 4 km', 'Start Distanz 4:18:4 und kurze Staffeln: 400 m / 18 km / 4 km'), day: '2027-06-13', time: '11:45', place: places.beach },
    { id: 'sprint-limit', event: 'triathlon', name: text('Koniec limitu czasu dystansu 4:18:4 - starty indywidualne', 'Ende des Zeitlimits Distanz 4:18:4 – Einzelstarter'), day: '2027-06-13', time: '13:25', place: places.finish },
    { id: 'sztafety-sprint-limit', event: 'triathlon', name: text('Koniec limitu czasu sztafet krótkich', 'Ende des Zeitlimits der kurzen Staffeln'), day: '2027-06-13', time: '13:35', place: places.finish },
    { id: 'olimpijka-limit-rower', event: 'triathlon', name: text('Koniec łącznego limitu pływania i jazdy na rowerze olimpijki oraz sztafet olimpijskich', 'Ende des gemeinsamen Zeitlimits für Schwimmen und Radfahren der olympischen Distanz und der olympischen Staffeln'), day: '2027-06-13', time: '13:45', place: places.transition },
    { id: 'trasa-kolarska-zamkniecie', event: 'triathlon', name: text('Zamknięcie trasy kolarskiej', 'Schließung der Radstrecke'), day: '2027-06-13', time: '14:00', place: places.bikeCourse },
    { id: 'sprint-dekoracja', event: 'triathlon', name: text('Dekoracja dystansu 4:18:4 i sztafet krótkich', 'Siegerehrung Distanz 4:18:4 und kurze Staffeln'), day: '2027-06-13', time: '14:00–14:30', place: places.announced },
    { id: 'olimpijka-limit', event: 'triathlon', name: text('Zamknięcie trasy biegowej i koniec limitu czasu olimpijki oraz sztafet olimpijskich', 'Schließung der Laufstrecke und Ende des Zeitlimits der olympischen Distanz und der olympischen Staffeln'), day: '2027-06-13', time: '15:00', place: places.runCourseFinish },
    { id: 'olimpijka-dekoracja', event: 'triathlon', name: text('Dekoracja olimpijki i sztafet olimpijskich', 'Siegerehrung olympische Distanz und olympische Staffeln'), day: '2027-06-13', time: '15:30–16:00', place: places.announced },
    { id: 'weekend-zakonczenie', event: 'weekend', name: text('Zakończenie sportowego weekendu', 'Abschluss des Sportwochenendes'), day: '2027-06-13', time: '16:00', place: places.ceremony },
    { id: 'triathlon-rowery-odbior', event: 'triathlon', name: text('Odbiór rowerów ze strefy zmian - po otwarciu wydawania przez obsługę', 'Räder aus der Wechselzone abholen – sobald das Personal die Ausgabe öffnet'), day: '2027-06-13', time: 'do 16:30', place: places.transition },
  ].map(row => ({ ...row,
    // Miejsca podane wprost przez organizatora (regulaminy, harmonogram) są zawsze widoczne.
    place: row.place || (showDetail('locations') ? schedulePlaces[row.id] || null : null),
    name: row.id === 'bieg' ? text(
      `Start Biegu nad Wądołem${showDetail('runningDistance') ? ` — ${runningDistance}` : ''}`,
      `Start Lauf am Wądół${showDetail('runningDistance') ? ` — ${runningDistance}` : ''}`,
    ) : row.name,
  })) as ScheduleItem[],
  relay: { variants: showDetail('relayFormat') ? relayVariants : null, teamComposition: showDetail('relayFormat') ? relayTeam : null, rules: relayChanges as Localized | null },
  children: { categories: showDetail('childrenCategories') ? childrenCategories : [], guardianRules: showDetail('guardianRules') ? guardianRules : null },
  running: { distance: showDetail('runningDistance') ? runningDistance : null, memorial: null as string | null },
  party: { audience: null as string | null, entryRules: null as string | null },
  logistics: { office: [officeInfo[0], officeInfo[1]] as (Localized | null)[], arrival: showDetail('locations') ? arrivalInfo : null, parking: [] as Localized[], spectatorPoints: showDetail('locations') ? spectatorPoints : [], spectatorActivities: [festivalInfo] },
  partnersConfirmed: false,
}

export const triathlonVariants = [
  { id: 'sprint' as const, name: text('Sprint', 'Sprint'), distances: [{ name: text('Pływanie', 'Schwimmen'), value: '400 m' }, { name: text('Rower', 'Rad'), value: '18 km' }, { name: text('Bieg', 'Laufen'), value: '4 km' }], description: text('Sprint 4:18:4 to 400 m pływania, 18 km jazdy na rowerze i 4 km biegu. Krótszy dystans to dobra okazja do pierwszego startu w triathlonie.', 'Sprint 4:18:4 umfasst 400 m Schwimmen, 18 km Radfahren und 4 km Laufen. Die kürzere Sprintdistanz eignet sich gut für deinen ersten Triathlon.') },
  { id: 'olimpijka' as const, name: text('Olimpijka', 'Olympische Distanz'), distances: [{ name: text('Pływanie', 'Schwimmen'), value: '1500 m' }, { name: text('Rower', 'Rad'), value: '40 km' }, { name: text('Bieg', 'Laufen'), value: '10 km' }], description: text('Szukasz dłuższego wyzwania? Olimpijka to 1500 m pływania, 40 km na rowerze i 10 km biegu. Wybierz ten dystans, jeśli chcesz sprawdzić przygotowanie, wytrzymałość i umiejętność rozłożenia sił w trzech dyscyplinach.', 'Du suchst eine längere Herausforderung? Die olympische Distanz umfasst 1500 m Schwimmen, 40 km Radfahren und 10 km Laufen. Teste deine Vorbereitung, Ausdauer und Krafteinteilung in drei Disziplinen.') },
]
// Punkty programu pokazywane jako „starty zawodów” — kolejność bierze się
// z kolejności w edition.schedule, więc lista sama układa się chronologicznie.
export const startIds = ['1000', '3000', 'bieg', 'biegi-dzieci', 'dzieci', 'olimpijka', 'sprint']
// Starty wyróżnione w niedzielnym harmonogramie.
export const highlightedStarts = ['dzieci', 'olimpijka', 'sprint']
export function eventById(id: EventId) { return events2027.find(event => event.id === id)! }
export function registrationOpen(id: EventId) { return edition.registration.open[id] }
export function signupUrl(id: EventId, variant?: string) { return (variant ? edition.registration.variants[variant] : null) || edition.registration.events[id] }
export function eventSchedule(id: EventId) { return edition.schedule.filter(row => row.event === id || (id === 'triathlon' && row.event === 'dzieci')) }
export function startSlot(id: string) { return edition.schedule.find(row => row.id === id) }
// Sztafety nie mają osobnego wiersza: startują z olimpijką i dystansem 4:18:4.
export function variantStart(id: string): ScheduleItem | undefined {
  if (id !== 'sztafety') return startSlot(id)
  const olympic = startSlot('olimpijka'), sprint = startSlot('sprint')
  return olympic && sprint ? { ...sprint, id, time: `${olympic.time} / ${sprint.time}` } : undefined
}
export function eventPath(event: Event2027, lang: Locale) { const [slug, hash] = event.slug.split('#'); return `${lang === 'de' ? '/de' : ''}/${slug}/${hash ? `#${hash}` : ''}` }
// Menu główne (grudzień 2026, po spotkaniu z organizatorem): jeden harmonogram, jedna
// strona zawodów z wyborem zawodów i regulaminami, jedna strona dla zawodnika i kibica.
// Partnerzy i oferta dla partnerów zostają osobno.
export const menu2027 = [
  { slug: 'harmonogram', label: text('Harmonogram', 'Zeitplan') },
  { slug: 'zawody', label: text('Zawody', 'Wettkämpfe') },
  { slug: 'informacje', label: text('Zawodnik i kibic', 'Teilnehmer und Zuschauer') },
]

// Filtr harmonogramu (/harmonogram/?zawody=…): które wiersze edition.schedule należą do których zawodów.
// Niedzielny triathlon dzieci jest częścią Triathlonu Lipiany; „festyn” to wspólne punkty weekendu.
export type ScheduleFilter = 'triathlon-lipiany' | 'open-water' | 'bieg-nad-wadolem' | 'dzieci' | 'festyn'
export const scheduleFilters: { id: ScheduleFilter; events: ScheduleItem['event'][]; label: Localized; page: string | null; signup: EventId | null }[] = [
  { id: 'triathlon-lipiany', events: ['triathlon'], label: text('Triathlon Lipiany', 'Triathlon Lipiany'), page: 'zawody/triathlon-lipiany', signup: 'triathlon' },
  { id: 'open-water', events: ['open-water'], label: text('Wądół Open Water', 'Wądół Open Water'), page: 'zawody/open-water', signup: 'open-water' },
  { id: 'bieg-nad-wadolem', events: ['bieg'], label: text('Bieg nad Wądołem', 'Lauf am Wądół'), page: 'zawody/bieg-nad-wadolem', signup: 'bieg' },
  // Dzieci: triathlon dzieci (niedziela) i biegi dzieci (sobota) — wspólny kolor i jeden filtr.
  { id: 'dzieci', events: ['dzieci', 'biegi-dzieci'], label: text('Dzieci', 'Kinder'), page: kidsRuns.slug, signup: null },
  { id: 'festyn', events: ['weekend'], label: text('Festyn i ceremonie', 'Fest und Zeremonien'), page: null, signup: null },
]
export function scheduleFilterOf(row: ScheduleItem) { return scheduleFilters.find(filter => filter.events.includes(row.event))! }
export function schedulePath(lang: Locale, filter?: ScheduleFilter, day?: string) { return `${lang === 'de' ? '/de' : ''}/harmonogram/${filter ? `?zawody=${filter}` : ''}${day ? `#${day}` : ''}` }

export const editionCopy = {
  heroLead: text('Triathlon, pływanie na wodach otwartych i bieg.', 'Triathlon, Freiwasserschwimmen und Laufen.'),
  weekend: text('Dwa dni sportowych emocji w Lipianach. W programie triathlon, pływanie na wodach otwartych, bieg i sportowa przygoda dla dzieci. W sobotę po południu zapraszamy na rodzinny festyn z bezpłatnymi biegami dzieci.', 'Zwei Tage Sport in Lipiany: Triathlon, Freiwasserschwimmen, Laufen und ein sportliches Abenteuer für Kinder. Am Samstagnachmittag laden wir zum Familienfest mit kostenlosen Kinderläufen ein.'),
  party: festivalInfo,
  relay: text('Jeden zespół, wspólny cel. Zbierz znajomych, współpracowników lub klubową ekipę i podzielcie między siebie sportowe wyzwanie. Sztafeta to okazja do wspólnego startu i kibicowania sobie na trasie.', 'Ein Team, ein gemeinsames Ziel. Teile die sportliche Herausforderung mit Freunden, Kollegen oder deinem Verein. Eine Staffel verbindet einen gemeinsamen Start mit gegenseitiger Unterstützung.'),
  children: text('Triathlon dzieci to zaproszenie do sportowej przygody w Lipianach.', 'Der Kindertriathlon lädt zu einem sportlichen Abenteuer in Lipiany ein.'),
  memorial: text('Ten bieg odbywa się ku czci Alexa. Łączy nas sport i pamięć.', 'Dieser Lauf findet zu Ehren von Alex statt. Sport und Erinnerung verbinden uns.'),
}

export function eventDistance(event: Event2027, lang: Locale) { return event.id === 'bieg' ? edition.running.distance || event.distance[lang] : event.id === 'dzieci' && edition.children.categories.length ? edition.children.categories.map(row => `${row.age} ${lang === 'pl' ? 'lat' : 'Jahre'}`).join(' · ') : event.distance[lang] }
