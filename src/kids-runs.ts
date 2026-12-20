import type { Localized } from './data'

const t = (pl: string, de: string): Localized => ({ pl, de })

// Bezpłatne biegi dzieci w ramach sobotniego festynu (instrukcja A2, grudzień 2026).
// Zasady są w regulaminie 08_Biegi_Dzieci_Lipiany_2027 (dokumenty/regulaminy-2027/),
// godziny — w edition.schedule (wiersze z event: 'biegi-dzieci').
// Regulamin wymaga, aby strona nie podawała kategorii, przedziałów wieku,
// roczników, długości tras ani rozpisek serii — trasę ustala obsługa na miejscu.
export const kidsRuns = {
  slug: 'zawody/biegi-dzieci',
  // Adres formularza zapisów (Foxter, cena 0 zł). Dopóki jest null, przycisk
  // „Zapisz dziecko” pokazuje „Zapisy wkrótce”.
  signupUrl: null as string | null,
  name: t('Biegi dzieci', 'Kinderläufe'),
  fullName: t('Biegi Dzieci Lipiany 2027', 'Kinderläufe Lipiany 2027'),
  title: t('Bezpłatne biegi dzieci w Lipianach', 'Kostenlose Kinderläufe in Lipiany'),
  description: t('Bezpłatne biegi dla dzieci i młodzieży w ramach sobotniego festynu rodzinnego. Każdy, kto dobiegnie do mety, wraca do domu z medalem.', 'Kostenlose Läufe für Kinder und Jugendliche beim Familienfest am Samstag. Wer das Ziel erreicht, geht mit einer Medaille nach Hause.'),
  // Brzmienie ustalone w instrukcji A2 — to samo zdanie jest w regulaminie (cz. IV pkt 2).
  // Trasy nie pokazujemy na mapie: regulamin każe ją ustalać na miejscu.
  route: t('Organizator dostosuje trasę i przebieg biegów do wieku i możliwości dzieci, liczby zgłoszeń oraz warunków na miejscu. Przed startem obsługa przedstawi dzieciom i opiekunom trasę, kolejność startów i zasady udziału opiekunów.', 'Der Veranstalter passt Strecke und Ablauf der Läufe an Alter und Möglichkeiten der Kinder, die Zahl der Anmeldungen und die Bedingungen vor Ort an. Vor dem Start stellt das Team den Kindern und Begleitpersonen die Strecke, die Startreihenfolge und die Regeln für Begleitpersonen vor.'),
  place: t('wydzielona i zabezpieczona strefa festynu rodzinnego w rejonie MGOK, ul. Okrzei 1, Lipiany', 'abgetrennter und gesicherter Bereich des Familienfestes beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany'),
  // Wiersze „Zasad” spoza regulaminowego skrótu (rule-facts.ts): przebieg i bezpieczeństwo z instrukcji A2.
  course: t('dzieci mogą biec lub maszerować; ze względu na frekwencję i bezpieczeństwo biegi mogą odbywać się w seriach — kolejna rusza dopiero po bezpiecznym zakończeniu poprzedniej', 'die Kinder können laufen oder gehen; je nach Teilnehmerzahl und aus Sicherheitsgründen gibt es mehrere Durchgänge — der nächste startet erst, wenn der vorherige sicher beendet ist'),
  onCourse: t('opiekun może towarzyszyć dziecku na trasie za zgodą obsługi; za metą obsługa wydaje dziecko tylko osobie ze zgodnym oznaczeniem', 'eine Begleitperson darf das Kind mit Zustimmung des Teams auf der Strecke begleiten; hinter dem Ziel übergibt das Team das Kind nur an die Person mit passender Kennzeichnung'),
  outfit: t('strój i obuwie sportowe; na trasie nie wolno korzystać z rowerów, hulajnóg ani rolek', 'Sportkleidung und Sportschuhe; Fahrräder, Roller und Inlineskates sind auf der Strecke nicht erlaubt'),
  safety: t('uraz lub złe samopoczucie dziecka zgłoś od razu obsłudze; ze względów bezpieczeństwa bieg może zostać przesunięty, wstrzymany lub przerwany', 'Verletzungen oder Unwohlsein bitte sofort dem Team melden; aus Sicherheitsgründen kann ein Lauf verschoben, unterbrochen oder abgebrochen werden'),
  cancel: t('napisz do nas — zwolnione miejsce przekażemy kolejnemu dziecku', 'schreib uns — der Platz geht an ein anderes Kind'),
  sunday: t('osobne, płatne zawody w niedzielę — z pływaniem i rowerem, z własnym regulaminem i zapisami. Na biegi dzieci zapisujesz się niezależnie od nich i od startu rodzica w innych konkurencjach.', 'ein separater, kostenpflichtiger Wettkampf am Sonntag — mit Schwimmen und Radfahren, eigenem Reglement und eigener Anmeldung. Die Kinderläufe sind davon und vom Start der Eltern in anderen Wettkämpfen unabhängig.'),
  // Wykaz świadczeń z instrukcji A2 — upominki nie są gwarantowane.
  package: t('Numer startowy, medal za ukończenie biegu i woda na mecie. Trasa jest oznakowana i zabezpieczona, na miejscu jest pomoc medyczna. Upominki od partnerów są możliwe, ale nie są gwarantowane.', 'Startnummer, Medaille für alle im Ziel und Wasser im Ziel. Die Strecke ist markiert und gesichert, medizinische Hilfe ist vor Ort. Kleine Geschenke von Partnern sind möglich, aber nicht garantiert.'),
  // Autentyczne zdjęcie z zawodów dzieci w poprzedniej edycji (instrukcja A2): wspólny finisz dwóch chłopców
  // (Piotr Krawczuk). Znak wodny fotografa zostaje na zdjęciu.
  photos: {
    boysFinish: { src: '/assets/img/tresc/biegi-dzieci-wspolny-finisz.jpg', width: 1280, height: 853, credit: 'Piotr Krawczuk', alt: t('Dwóch chłopców z numerami startowymi biegnie razem do mety, jeden obejmuje drugiego', 'Zwei Jungen mit Startnummern laufen gemeinsam ins Ziel, einer legt dem anderen den Arm um die Schulter') },
  },
}

// „Mój pierwszy triathlon” (instrukcja A1) — klasyfikacja dodatkowa wyłącznie
// w indywidualnym Sprincie 4:18:4; zasady w regulaminie Sprintu (cz. III, IV pkt 11,
// V pkt 3–4, VI pkt 8–9).
export const firstTriathlon = {
  eyebrow: t('Mój pierwszy triathlon', 'Mein erster Triathlon'),
  photo: { src: '/assets/img/tresc/sprint-debiutant.jpg', width: 1280, height: 854, credit: 'Dulny Foto', alt: t('Triathlonista na trasie biegowej w Lipianach rozkłada ręce z radości', 'Ein Triathlet breitet auf der Laufstrecke in Lipiany vor Freude die Arme aus') },
  title: t('Twój pierwszy triathlon?', 'Dein erster Triathlon?'),
  paragraph: t('Każdy kiedyś zaczynał. Może właśnie w Lipianach rozpocznie się Twoja triathlonowa przygoda?', 'Jeder hat einmal angefangen. Vielleicht beginnt dein Triathlon-Abenteuer genau in Lipiany?'),
  call: t('Podczas zapisów zaznacz opcję „Mój pierwszy triathlon” i podejmij wyzwanie!', 'Wähle bei der Anmeldung die Option „Mein erster Triathlon“ und nimm die Herausforderung an!'),
  button: t('Zapisz się na swój pierwszy triathlon', 'Melde dich zu deinem ersten Triathlon an'),
}

