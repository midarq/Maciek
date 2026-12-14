import type { Localized } from './data'
import type { EventId } from './edition'

const t = (pl: string, de: string): Localized => ({ pl, de })

// An ordinary build uses confirmed information. Development and the organizer's
// GitHub Pages preview also show proposals, clearly marked as a draft.
export const reviewContent = import.meta.env.VITE_REVIEW_CONTENT === 'true'
  || (import.meta.env.DEV && import.meta.env.VITE_REVIEW_CONTENT !== 'false')
export const confirmations = {
  locations: false,
  triathlonRoutes: false,
  childrenRoute: false,
  // Kategorie, roczniki i dystanse dzieci, zasady dla opiekunów, dystans biegu
  // i skład sztafet potwierdzają regulaminy 2027 (wersja uzgodniona 9.12.2026).
  // Miejsca startów, biur i punktów programu soboty i niedzieli podają regulaminy
  // i harmonogram — są wpisane w edition.schedule. „locations” obejmuje już tylko
  // dojazd, punkty kibicowania i miejsca mety przy limitach Open Water.
  childrenCategories: true,
  guardianRules: true,
  openWaterRoute: false,
  openWater1000Route: false,
  runningRoute: false,
  runningDistance: true,
  relayFormat: true,
  // Sprzęt i pakiety potwierdzamy osobno dla każdych zawodów: regulaminy 2027
  // opisują zasady sprzętu triathlonu i Open Water oraz świadczenia biegu
  // i zawodów dzieci. Pakiet triathlonu (punkty odżywcze, posiłek) i Open Water
  // (napoje, owoce) nie wynika z regulaminów — czeka na organizatora.
  triathlonEquipment: true,
  openWaterEquipment: true,
  runningEquipment: false,
  childrenEquipment: false,
  triathlonPackage: false,
  openWaterPackage: false,
  runningPackage: true,
  childrenPackage: true,
} satisfies Record<string, boolean>
export const showDetail = (area: keyof typeof confirmations) => reviewContent || confirmations[area]
export const runningDistance = '~8 km'

export const places = {
  mgok: t('Miejsko-Gminny Ośrodek Kultury (MGOK), ul. Okrzei 1, Lipiany', 'Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  saturdayOffice: t('Biuro zawodów w rejonie MGOK, ul. Okrzei 1, Lipiany', 'Wettkampfbüro beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  openWaterStart: t('Jezioro Wądół przy MGOK, ul. Okrzei 1, Lipiany', 'Wądół-See beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  openWaterFinish: t('Brzeg jeziora Wądół przy MGOK, ul. Okrzei 1, Lipiany', 'Ufer des Wądół-Sees beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  runFinish: t('Meta przy MGOK, ul. Okrzei 1, Lipiany', 'Ziel beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  office: t('Biuro zawodów, Hala Sportowa, ul. Kopernika 9, Lipiany', 'Wettkampfbüro, Sporthalle, ul. Kopernika 9, Lipiany'),
  beach: t('Plaża miejska nad jeziorem Wądół, ul. Lipowa, Lipiany', 'Stadtstrand am Wądół-See, ul. Lipowa, Lipiany'),
  transition: t('Strefa zmian przy Stadionie Miejskim, Lipiany', 'Wechselzone am Stadtstadion, Lipiany'),
  // Miejsca z harmonogramu niedzieli (10.12.2026) i regulaminów soboty (9.12.2026).
  announced: t('Miejsce zostanie podane w komunikacie organizacyjnym', 'Der Ort wird in der Organisationsmitteilung bekanntgegeben'),
  finish: t('Meta zawodów', 'Ziel'),
  bikeCourse: t('Trasa kolarska', 'Radstrecke'),
  runCourseFinish: t('Trasa biegowa i meta zawodów', 'Laufstrecke und Ziel'),
  ceremony: t('Miejsce dekoracji', 'Ort der Siegerehrung'),
  // Festyn rodzinny i bezpłatne biegi dzieci (instrukcja A2, grudzień 2026).
  festival: t('Teren festynu rodzinnego w rejonie MGOK, ul. Okrzei 1, Lipiany', 'Familienfest beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  kidsRunsDesk: t('Punkt biegów dzieci na terenie festynu przy MGOK, ul. Okrzei 1, Lipiany', 'Stand der Kinderläufe auf dem Festgelände beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  kidsRuns: t('Wydzielona strefa startu i mety biegów dzieci przy MGOK, ul. Okrzei 1, Lipiany', 'Abgetrennter Start- und Zielbereich der Kinderläufe beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
}

// Propozycje miejsc (tylko podgląd): regulaminy nie podają miejsca przy
// końcu limitów Open Water. Pozostałe miejsca są wpisane w edition.schedule.
export const schedulePlaces: Record<string, Localized> = {
  'ow-limit-1000': places.openWaterFinish,
  'ow-limit-3000': places.openWaterFinish,
}

export const routeDescriptions: Record<EventId, Localized> = {
  triathlon: t(
    'Etap pływacki zaczyna się w wodzie przy plaży miejskiej nad jeziorem Wądół, przy ul. Lipowej w Lipianach. Od wyjścia z wody do strefy zmian przy Stadionie Miejskim jest około 100 m. Etap kolarski biegnie po pofałdowanej trasie asfaltowej. Etap biegowy prowadzi ulicami Lipian, po asfalcie i kostce brukowej. Przebieg etapów, nawroty i metę pokazują mapy poszczególnych dystansów.',
    'Der Schwimmstart erfolgt im Wasser des Wądół-Sees am Stadtstrand an der ul. Lipowa. Vom Wasserausstieg sind es rund 100 m bis zur Wechselzone am Stadtstadion. Die Radstrecke verläuft auf einer welligen Asphaltstrecke. Gelaufen wird auf Asphalt und Pflaster. Auf den Streckenkarten sind die einzelnen Abschnitte, Wendepunkte und das Ziel eingezeichnet.',
  ),
  dzieci: t(
    'Start triathlonu dzieci znajduje się na plaży miejskiej nad jeziorem Wądół przy ul. Lipowej w Lipianach. Strefa zmian i meta są w rejonie plaży miejskiej oraz Stadionu Miejskiego; szczegółowe rozmieszczenie stanowisk określa plan organizacyjny zawodów. Trasa rowerowa prowadzi przez Lipiany i odcinek drogi wojewódzkiej nr 119. Na etapie biegowym zawodnicy pokonują dwie pętle przy ul. Lipowej. Kolejność startu grup podajemy w tabeli.',
    'Der Start des Kindertriathlons liegt am Stadtstrand am Wądół-See an der ul. Lipowa in Lipiany. Wechselzone und Ziel befinden sich im Bereich des Stadtstrands und des Stadtstadions; die genaue Aufteilung legt der Organisationsplan des Wettkampfs fest. Die Radstrecke führt durch Lipiany und über einen Abschnitt der Woiwodschaftsstraße 119. Gelaufen werden zwei Runden an der ul. Lipowa. Die Reihenfolge der Startwellen steht in der Tabelle.',
  ),
  'open-water': t(
    'Zawody odbędą się na jeziorze Wądół w Lipianach. Baza zawodów znajduje się przy Miejsko-Gminnym Ośrodku Kultury, ul. Okrzei 1. Start odbywa się z wody, z linii wyznaczonej bojami, a meta znajduje się przy brzegu. Trasę każdego dystansu wyznaczają boje.',
    'Der Wettkampf findet im Wądół-See in Lipiany statt. Der Treffpunkt liegt am Kulturzentrum MGOK, ul. Okrzei 1. Der Start erfolgt im Wasser zwischen Bojen. Das Ziel liegt am Ufer. Die Strecken sind mit Bojen markiert.',
  ),
  bieg: t(
    'Start i meta Biegu nad Wądołem znajdują się przy Miejsko-Gminnym Ośrodku Kultury w Lipianach, ul. Okrzei 1. Trasa przełajowa prowadzi wokół jeziora Wądół. Na zawodników czekają odcinki leśne, podbiegi i zbiegi, a podłoże miejscami jest piaszczyste lub trawiaste. Na trasie występują też korzenie.',
    'Start und Ziel des Geländelaufs befinden sich am Kulturzentrum MGOK, ul. Okrzei 1, Lipiany. Die Strecke führt rund um den Wądół-See. Sie umfasst Waldwege, Anstiege und Gefälle sowie Abschnitte mit Sand, Gras und Wurzeln.',
  ),
}

export const equipment: Record<EventId, Localized[]> = {
  // Zasady z regulaminów triathlonu 2027 (części II i V).
  triathlon: [t('Do biura zawodów zabierz dokument ze zdjęciem potwierdzający tożsamość. Pianki neoprenowe są dozwolone; po wyjściu z wody nie wolno zsuwać pianki poniżej bioder, zanim dobiegniesz do swojego stanowiska w strefie zmian. Kask ochronny jest obowiązkowy — zapięty pod szyją od zdjęcia roweru ze stojaka do jego odstawienia. Rower i kask oklejasz numerami z pakietu, a na etapie biegowym numer startowy ma być widoczny z przodu, na wysokości pasa. Na rowerze i w biegu nie wolno używać słuchawek. Jazda odbywa się bez draftingu: zachowaj co najmniej 7 m odstępu do tyłu i 2 m z boku.', 'Bringe für das Wettkampfbüro einen Lichtbildausweis mit. Neoprenanzüge sind erlaubt; nach dem Schwimmen darf der Anzug erst an deinem Platz in der Wechselzone unter die Hüfte gezogen werden. Ein Schutzhelm ist Pflicht und muss vom Abnehmen des Rads vom Ständer bis zum Zurückstellen unter dem Kinn geschlossen sein. Rad und Helm werden mit den Nummern aus dem Startpaket beklebt, beim Laufen muss die Startnummer vorne in Hüfthöhe sichtbar sein. Kopfhörer sind auf der Rad- und Laufstrecke verboten. Es gilt Windschattenverbot: mindestens 7 m Abstand nach hinten und 2 m zur Seite.')],
  'open-water': [t('W klasyfikacji OW startujesz wyłącznie w stroju tekstylnym, a w klasyfikacji TRI — w piance. Możesz użyć okularków pływackich, klipsa na nos i zatyczek do uszu. Sprzęt pomocniczy, taki jak bojka, deska czy łapki, jest niedozwolony. Organizator nie zapewnia szatni.', 'In der Wertung OW startest du ausschließlich in textiler Schwimmbekleidung, in der Wertung TRI im Neoprenanzug. Erlaubt sind Schwimmbrille, Nasenklammer und Ohrstöpsel. Hilfsmittel wie Boje, Brett oder Paddles sind nicht erlaubt. Der Veranstalter stellt keine Umkleiden zur Verfügung.')],
  bieg: [t('Wybierz obuwie odpowiednie do biegu w terenie. Zabierz do biura dokumenty wymagane przez regulamin. Numer startowy otrzymasz przy odbiorze pakietu.', 'Wähle Schuhe, die für das Laufen im Gelände geeignet sind. Bringe die in der Ausschreibung genannten Unterlagen mit. Du erhältst deine Startnummer bei der Abholung der Startunterlagen.')],
  dzieci: [t('Przygotujcie strój pływacki, okularki, rower, kask, buty do biegania i dokument potwierdzający wiek dziecka. Przy odbiorze pakietu rodzic lub opiekun prawny podpisuje zgodę według zasad regulaminu.', 'Bringt Schwimmbekleidung, Schwimmbrille, Fahrrad, Helm, Laufschuhe und einen Altersnachweis des Kindes mit. Die Einwilligung unterschreibt ein Elternteil oder eine erziehungsberechtigte Person bei der Abholung der Startunterlagen im Wettkampfbüro.')],
}

export const packages: Record<EventId, Localized[]> = {
  triathlon: [t('W pakiecie otrzymasz numery startowe. Na zawodach działa elektroniczny pomiar czasu. Na trasie rowerowej i biegowej przewidziane są punkty odżywcze. Na mecie otrzymasz medal finiszera, a po starcie będzie dostępny posiłek regeneracyjny.', 'Das Startpaket enthält die Startnummern. Die Zeitmessung erfolgt elektronisch. Auf der Rad- und Laufstrecke gibt es Verpflegungsstellen. Im Ziel erhältst du eine Finisher-Medaille. Nach dem Wettkampf gibt es eine Mahlzeit zur Regeneration.')],
  'open-water': [t('Podczas zawodów działa elektroniczny pomiar czasu. Po zakończeniu wyścigu dla uczestników przewidziane są napoje i owoce. Zawodnicy, którzy ukończą wyścig, otrzymają pamiątkowy medal.', 'Die Zeitmessung erfolgt elektronisch. Nach dem Wettkampf stehen Getränke und Obst bereit. Wer das Rennen beendet, erhält eine Finisher-Medaille.')],
  bieg: [t('Przed startem otrzymasz numer startowy. Czas zostanie zmierzony elektronicznie, a po ukończeniu biegu otrzymasz medal. Organizator zapewnia też owoce i wodę.', 'Deine Startnummer erhältst du vor dem Lauf. Die Zeitmessung erfolgt elektronisch. Im Ziel erhältst du eine Finisher-Medaille. Der Veranstalter stellt außerdem Obst und Wasser bereit.')],
  dzieci: [t('Pakiet młodego zawodnika obejmuje numery startowe, czepek i posiłek regeneracyjny. Każdy zawodnik, który ukończy zawody, otrzyma medal.', 'Das Startpaket enthält die Startnummern, eine Badekappe und eine Mahlzeit zur Regeneration. Wer den Wettkampf beendet, erhält eine Medaille.')],
}

export interface RouteMap {
  id: string
  variant: 'sprint' | 'olimpijka' | '1000'
  name: Localized
  alt: Localized
  url: string
}
const map = (id: string, variant: RouteMap['variant'], pl: string, de: string, file: string): RouteMap => ({ id, variant, name: t(pl, de), alt: t(`Mapa trasy: ${pl}`, `Streckenkarte: ${de}`), url: `/assets/img/tresc/${file}` })
export const routeMaps: RouteMap[] = [
  map('sprint-swim', 'sprint', 'Sprint — pływanie 400 m', 'Sprint — Schwimmen 400 m', '6c089a64-4df8-4c46-a387-2aa8acfa7cde.jpg'),
  map('sprint-bike', 'sprint', 'Sprint — rower 18 km, jedna pętla', 'Sprint — Radfahren 18 km, eine Runde', '0ffddca5-9ab6-4cb3-85eb-4fe05994790f.jpg'),
  map('sprint-run', 'sprint', 'Sprint — bieg 4 km, dwie pętle po 2 km', 'Sprint — Laufen 4 km, zwei Runden à 2 km', '8e22c2c0-f823-4c67-935e-3af35d89d1f7.jpg'),
  map('olympic-swim', 'olimpijka', 'Olimpijka — pływanie 1500 m', 'Olympische Distanz — Schwimmen 1500 m', 'trasa-pływacka-Olimpijka.jpg'),
  map('olympic-bike', 'olimpijka', 'Olimpijka — rower 40 km, dwie pętle po 20 km', 'Olympische Distanz — Radfahren 40 km, zwei Runden à 20 km', 'trasa-rowerowa-Olimpijka.jpg'),
  // Cztery pętle po 2,5 km — tak jak na mapie i w regulaminie po korekcie z 11.12.2026.
  map('olympic-run', 'olimpijka', 'Olimpijka — bieg 10 km, cztery pętle po 2,5 km', 'Olympische Distanz — Laufen 10 km, vier Runden à 2,5 km', 'trasa-biegowa-Olimpijka.jpg'),
  map('ow-1000', '1000', 'Open Water — jedna pętla 1000 m wyznaczona bojami', 'Open Water — eine mit Bojen markierte Runde über 1000 m', 'trasa-1km.jpg'),
]

export const routeLaps = {
  sprint: t('400 m w jeziorze Wądół · 18 km rowerem: jedna pętla · 4 km biegiem: dwie pętle po 2 km.', '400 m im Wądół-See · 18 km Radfahren: eine Runde · 4 km Laufen: zwei Runden à 2 km.'),
  olimpijka: t('1500 m w jeziorze Wądół · 40 km rowerem: dwie pętle po 20 km · 10 km biegiem: cztery pętle po 2,5 km.', '1500 m im Wądół-See · 40 km Radfahren: zwei Runden à 20 km · 10 km Laufen: vier Runden à 2,5 km.'),
}
export const relayVariants = [
  t('Sprint: 400 m pływania, 18 km na rowerze i 4 km biegu.', 'Sprint: 400 m Schwimmen, 18 km Radfahren und 4 km Laufen.'),
  t('Olimpijka: 1500 m pływania, 40 km na rowerze i 10 km biegu.', 'Olympische Distanz: 1500 m Schwimmen, 40 km Radfahren und 10 km Laufen.'),
]
export const relayTeam = t('Drużyna składa się z trzech osób, bez względu na płeć: jedna osoba płynie, druga jedzie na rowerze, a trzecia biegnie. Każda osoba musi mieć ukończone 16 lat w dniu zawodów; osoba niepełnoletnia startuje za pisemną zgodą opiekuna prawnego.', 'Ein Team besteht aus drei Personen, unabhängig vom Geschlecht: Eine Person schwimmt, die zweite fährt Rad und die dritte läuft. Jede Person muss am Wettkampftag das 16. Lebensjahr vollendet haben; Minderjährige starten mit schriftlicher Einwilligung der erziehungsberechtigten Person.')
// Zmiany składu sztafety: decyzja klienta z 11.12.2026 (regulaminy sztafet o tym nie mówią).
export const relayChanges = t('Skład drużyny można zmieniać do końca zapisów.', 'Die Teambesetzung kann bis zum Ende der Anmeldung geändert werden.')
export const guardianRules = t('Dziecko startuje za pisemną zgodą rodzica lub opiekuna prawnego. Opiekun podpisuje zgodę w biurze zawodów przy odbiorze pakietu startowego. Podczas weryfikacji w biurze zawodnik powinien mieć legitymację szkolną lub inny dokument potwierdzający dane i wiek. Zawody mają charakter rodzinny: mogą w nich wystartować także dorośli, rodzice i opiekunowie, ale nie są klasyfikowani.', 'Kinder starten mit schriftlicher Einwilligung eines Elternteils oder einer erziehungsberechtigten Person. Die Einwilligung wird bei der Abholung der Startunterlagen im Wettkampfbüro unterschrieben. Zur Überprüfung im Wettkampfbüro brauchen die Kinder einen Schülerausweis oder ein anderes Dokument, das Personalien und Alter bestätigt. Es ist ein Familienwettkampf: Auch Erwachsene, Eltern und Betreuer können starten, werden aber nicht gewertet.')
const childrenCourse = { swim: '100 m', bike: '6 km', run: '1 km' }
// Fale startują od najstarszej kategorii: pierwsza o 9:45, kolejne na sygnał sędziego.
const wave = (number: number) => t(`${number === 1 ? '9:45 — ' : ''}fala ${number}`, `${number === 1 ? '9:45 Uhr — ' : ''}Welle ${number}`)
export const childrenCategories = [
  { name: t('Dzieci', 'Kinder'), age: '8–10', birthYears: '2017–2019', ...childrenCourse, start: wave(4) },
  { name: t('Żacy', 'Schüler'), age: '11–12', birthYears: '2015–2016', ...childrenCourse, start: wave(3) },
  { name: t('Młodzik', 'Jugend B'), age: '13–14', birthYears: '2013–2014', ...childrenCourse, start: wave(2) },
  { name: t('Młodzież', 'Jugend A'), age: '15', birthYears: '2012', ...childrenCourse, start: wave(1) },
]
export const childrenWaves = t('Starty w wodzie odbywają się falami od najstarszej do najmłodszej kategorii. Pierwsza fala startuje o 9:45, kolejne — na sygnał sędziego po zwolnieniu odcinka startowego, bez sztywnych odstępów minutowych. Wiek liczy się według rocznika: 2027 minus rok urodzenia.', 'Die Starts im Wasser erfolgen in Wellen von der ältesten zur jüngsten Altersklasse. Die erste Welle startet um 9:45 Uhr, die weiteren auf Signal des Kampfrichters, sobald der Startbereich frei ist, ohne feste Abstände. Das Alter ergibt sich aus dem Jahrgang: 2027 minus Geburtsjahr.')

export const officeInfo = [
  t('W sobotę 12 czerwca pakiety Open Water i Biegu nad Wądołem odbierzesz w biurze zawodów w rejonie MGOK przy ul. Okrzei 1. Pakiety Open Water 1000 m wydajemy w godz. 9:30–11:00, 3000 m w godz. 9:30–12:00, a biegu w godz. 12:00–14:15. Numery na bezpłatne biegi dzieci wydajemy w godz. 15:00–16:30 w punkcie na terenie festynu przy MGOK. Pakiety na niedzielne konkurencje triathlonu odbierzesz w sobotę w godz. 17:00–20:00 w Hali Sportowej przy ul. Kopernika 9.', 'Am Samstag, 12. Juni, werden die Startunterlagen für Wądół Open Water und den Lauf am Wądół im Wettkampfbüro beim Kulturzentrum MGOK an der ul. Okrzei 1 ausgegeben: Open Water 1000 m von 9:30 bis 11:00 Uhr, Open Water 3000 m von 9:30 bis 12:00 Uhr und der Lauf am Wądół von 12:00 bis 14:15 Uhr. Die Startnummern für die kostenlosen Kinderläufe gibt es von 15:00 bis 16:30 Uhr am Stand auf dem Festgelände beim MGOK. Die Startunterlagen für die Triathlonwettkämpfe am Sonntag kannst du am Samstag von 17:00 bis 20:00 Uhr in der Sporthalle an der ul. Kopernika 9 abholen.'),
  t('W niedzielę 13 czerwca biuro zawodów działa w Hali Sportowej przy ul. Kopernika 9. Pakiety dzieci i młodzieży będą wydawane w godz. 7:00–8:45, a pakiety dorosłych i sztafet w godz. 7:00–9:30. Pakiety na wszystkie niedzielne konkurencje można odebrać również w sobotę, 12 czerwca, w godz. 17:00–20:00 w Hali Sportowej przy ul. Kopernika 9. Rowery wstawisz do strefy zmian przy Stadionie Miejskim w godz. 8:00–9:45.', 'Am Sonntag, 13. Juni, ist das Wettkampfbüro in der Sporthalle an der ul. Kopernika 9. Startunterlagen für Kinder und Jugendliche werden von 7:00 bis 8:45 Uhr ausgegeben, für Erwachsene und Staffeln von 7:00 bis 9:30 Uhr. Die Startunterlagen für alle Wettkämpfe am Sonntag gibt es auch am Samstag, 12. Juni, von 17:00 bis 20:00 Uhr in der Sporthalle an der ul. Kopernika 9. Die Räder bringst du von 8:00 bis 9:45 Uhr in die Wechselzone am Stadtstadion.'),
]
// Decyzja klienta z 11.12.2026: szczegóły dojazdu, parkingów i utrudnień w ruchu
// organizator poda 1–2 tygodnie przed zawodami; wtedy trafią do logistics.parking.
export const arrivalLater = t('Szczegółowe informacje o dojeździe, parkingach i utrudnieniach w ruchu opublikujemy 1–2 tygodnie przed zawodami.', 'Genaue Informationen zu Anreise, Parkplätzen und Verkehrsbehinderungen veröffentlichen wir 1–2 Wochen vor dem Wettkampf.')
export const arrivalInfo = t('Sobotnie zawody Open Water i Bieg nad Wądołem odbywają się w rejonie MGOK przy ul. Okrzei 1 w Lipianach. W niedzielę kieruj się na plażę miejską przy ul. Lipowej, jeśli chcesz zobaczyć start triathlonu. Biuro niedzielnych zawodów mieści się w Hali Sportowej przy ul. Kopernika 9. Plan parkingów i zmiany w organizacji ruchu opublikujemy przed weekendem.', 'Am Samstag finden Wądół Open Water und der Lauf am Wądół beim Kulturzentrum MGOK an der ul. Okrzei 1 statt. Am Sonntag könnt ihr die Triathlonstarts am Stadtstrand an der ul. Lipowa verfolgen. Das Wettkampfbüro am Sonntag befindet sich in der Sporthalle an der ul. Kopernika 9. Informationen zu Parkplätzen und Verkehrsänderungen veröffentlichen wir vor dem Sportwochenende.')
export const spectatorPoints = [t('W sobotę zawodnikom można kibicować w wyznaczonej strefie nad jeziorem przy MGOK oraz w rejonie startu i mety biegu. W niedzielę dobre miejsca do obserwowania triathlonu znajdziesz w strefie startu przy plaży miejskiej oraz przy wyznaczonych punktach na trasie biegowej i mecie. Dokładne lokalizacje i dojścia pokażemy na planie zawodów.', 'Am Samstag könnt ihr die Wettkämpfe von den ausgewiesenen Bereichen am See beim Kulturzentrum MGOK und am Start und Ziel des Laufs verfolgen. Am Sonntag gibt es Zuschauerbereiche am Start am Stadtstrand sowie an ausgewiesenen Punkten der Laufstrecke und im Zielbereich. Die genauen Standorte stehen im Veranstaltungsplan.')]
export const festivalInfo = t('W sobotę w rejonie MGOK przy ul. Okrzei 1 trwa festyn rodzinny. Gastronomia i strefa wystawców działają od 13:00, a festyn otwiera start Biegu nad Wądołem o 15:00. O 16:45 ruszają bezpłatne biegi dzieci, od 17:45 trwają konkursy rodzinne i atrakcje partnerów, a o 18:30 finał konkursów z nagrodami. Festyn kończy się o 19:00.', 'Am Samstag findet beim Kulturzentrum MGOK an der ul. Okrzei 1 ein Familienfest statt. Gastronomie und Ausstellerbereich sind ab 13:00 Uhr geöffnet, eröffnet wird das Fest mit dem Start des Laufs am Wądół um 15:00 Uhr. Um 16:45 Uhr beginnen die kostenlosen Kinderläufe, ab 17:45 Uhr gibt es Familienwettbewerbe und Attraktionen der Partner, um 18:30 Uhr das Finale der Wettbewerbe mit Preisen. Das Fest endet um 19:00 Uhr.')

// Grupy dokumentów: zawody z events2027 oraz sobotnie biegi dzieci (osobna podstrona).
export type RuleEvent = EventId | 'biegi-dzieci'
export interface RuleDocument {
  id: string
  event: RuleEvent
  // form — formularz do druku (inny opis odnośnika), nie regulamin
  kind?: 'form'
  name: Localized
  source: string
  url: string | null
  startId: string
  distances: string
  proposedLimit: string | null
}
// Regulaminy 2027 w wersji uzgodnionej 9.12.2026 (PDF, public/assets/pdf/regulaminy-2027/;
// zastąpiły wersję z 8.12.2026). Godziny, limity i miejsca są zgodne z programem
// weekendu w edition.ts; adres organizatora: ul. Barlinecka 3J, 74-240 Lipiany.
// Korekty klienta z 11.12.2026 naniesione w PDF-ach: bieg olimpijki i sztafety
// olimpijskiej — 4 pętle po 2,5 km (było 3); kontakt w części 11 regulaminu biegu —
// info@triathlon-lipiany.pl (było eventy@epidemiasportu-team.pl).
// Grudzień 2026 (instrukcje A1, A2 i program soboty): Sprint z klasyfikacją
// „Mój pierwszy triathlon”, nowe godziny Open Water i biegu, nowy regulamin
// biegów dzieci i formularz zgody opiekuna. Źródła TXT i generator PDF:
// dokumenty/ (python dokumenty/generuj_pdf.py); plik zbiorczy: rulesBundleUrl.
// Najważniejsze ustalenia z regulaminów (opłaty, limity, warunki udziału)
// są w rule-facts.ts i pokazują się pod dokumentami na stronach zawodów.
export const ruleDocuments: RuleDocument[] = [
  { id: 'sprint', event: 'triathlon', name: t('Sprint 4:18:4', 'Sprint 4:18:4'), source: 'https://triathlon-lipiany.pl/regulaminy/#yf55', url: '/assets/pdf/regulaminy-2027/regulamin-2027-sprint.pdf', startId: 'sprint', distances: '400 m / 18 km / 4 km', proposedLimit: '100 min' },
  { id: 'olimpijka', event: 'triathlon', name: t('Olimpijka', 'Olympische Distanz'), source: 'https://triathlon-lipiany.pl/regulaminy/#w7bb', url: '/assets/pdf/regulaminy-2027/regulamin-2027-olimpijka.pdf', startId: 'olimpijka', distances: '1500 m / 40 km / 10 km', proposedLimit: '240 min' },
  { id: 'sztafeta-sprint', event: 'triathlon', name: t('Sztafeta sprint', 'Sprintstaffel'), source: 'https://triathlon-lipiany.pl/regulaminy/#x63a', url: '/assets/pdf/regulaminy-2027/regulamin-2027-sztafeta-sprint.pdf', startId: 'sprint', distances: '400 m / 18 km / 4 km', proposedLimit: '110 min' },
  { id: 'sztafeta-olimpijska', event: 'triathlon', name: t('Sztafeta olimpijska', 'Olympische Staffel'), source: 'https://triathlon-lipiany.pl/regulaminy/#yd23', url: '/assets/pdf/regulaminy-2027/regulamin-2027-sztafeta-olimpijska.pdf', startId: 'olimpijka', distances: '1500 m / 40 km / 10 km', proposedLimit: '240 min' },
  { id: 'open-water', event: 'open-water', name: t('Wądół Open Water — 1000 m i 3000 m', 'Wądół Open Water — 1000 m und 3000 m'), source: 'https://triathlon-lipiany.pl/wp-content/uploads/2026/03/Wadol-Open-Water2.pdf', url: '/assets/pdf/regulaminy-2027/regulamin-2027-open-water.pdf', startId: '1000', distances: '1000 m / 3000 m', proposedLimit: '40 min / 90 min' },
  { id: 'bieg', event: 'bieg', name: t('Bieg nad Wądołem', 'Lauf am Wądół'), source: 'https://triathlon-lipiany.pl/wp-content/uploads/2026/06/Regulamin-Bieg-nad-Wadolem-2026.pdf', url: '/assets/pdf/regulaminy-2027/regulamin-2027-bieg-nad-wadolem.pdf', startId: 'bieg', distances: runningDistance, proposedLimit: '75 min' },
  { id: 'dzieci', event: 'dzieci', name: t('Triathlon dzieci i młodzieży', 'Kinder- und Jugendtriathlon'), source: 'https://triathlon-lipiany.pl/wp-content/uploads/2025/11/REGULAMIN-Tri-dzieci-i-Modziez-2026.pdf', url: '/assets/pdf/regulaminy-2027/regulamin-2027-triathlon-dzieci.pdf', startId: 'dzieci', distances: `${childrenCourse.swim} / ${childrenCourse.bike} / ${childrenCourse.run}`, proposedLimit: null },
  // Bez dystansu i kategorii — trasę dostosowuje obsługa na miejscu (instrukcja A2).
  { id: 'biegi-dzieci', event: 'biegi-dzieci', name: t('Biegi Dzieci Lipiany', 'Kinderläufe Lipiany'), source: '', url: '/assets/pdf/regulaminy-2027/regulamin-2027-biegi-dzieci.pdf', startId: 'biegi-dzieci', distances: '', proposedLimit: null },
  { id: 'zgoda-biegi-dzieci', event: 'biegi-dzieci', kind: 'form', name: t('Zgoda rodzica lub opiekuna prawnego — formularz do druku', 'Einwilligung der Eltern — Formular zum Ausdrucken'), source: '', url: '/assets/pdf/regulaminy-2027/zgoda-opiekuna-biegi-dzieci-2027.pdf', startId: 'biegi-dzieci', distances: '', proposedLimit: null },
]
// Wszystkie regulaminy w jednym pliku (01–08, z zakładkami) — tworzy go generuj_pdf.py.
export const rulesBundleUrl = '/assets/pdf/regulaminy-2027/regulaminy-2027-komplet.pdf'

export const archivalVideo = '/assets/bieg-nad-wadolem-archiwum.mp4'
export const archivedSitePlan = '/assets/img/tresc/plan-sytuacyjny.jpg'
