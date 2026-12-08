import { contact } from './data'
import type { Locale, Localized } from './data'
import { text } from './edition'

// Podstrona „Dla partnerów”. Polskie teksty pochodzą od organizatora (dokument
// „Triathlon Lipiany 2027 | Dla partnerów”, grudzień 2026) i są przepisane bez
// zmian — poprawiono tylko typografię: półpauzy w zakresach dat i wtrąceniach.
// Niemieckie tłumaczenie (forma „Sie”, bo strona jest skierowana do firm)
// do przejrzenia przez tłumacza.
// Nie dopisuj tu cen pakietów, zasięgów, statystyk frekwencji, patronatów,
// sponsorów ani obietnic wyłączności — tego wymaga organizator.

export interface PartnerPhoto {
  src: string
  small: string
  width: number
  height: number
  alt: Localized
  // Podpis autora odczytany ze znaku wodnego na zdjęciu.
  credit: string
}

const photo = (file: string, small: string, height: number, credit: string, pl: string, de: string): PartnerPhoto => ({ src: file, small, width: 1400, height, alt: text(pl, de), credit })

const photos = {
  swimExit: photo('/assets/img/weekend-program.jpg', '/assets/img/weekend-program-800.jpg', 933, 'Dulny Foto',
    'Zawodnicy wychodzą z jeziora po etapie pływackim, na pomoście w tle stoją kibice.',
    'Athletinnen und Athleten kommen nach dem Schwimmen aus dem See, auf dem Steg im Hintergrund stehen Zuschauer.'),
  run: photo('/assets/img/tresc/289756765_567891228038893_7545871383586429753_n.jpg', '/assets/img/tresc/289756765_567891228038893_7545871383586429753_n-w800.jpg', 934, 'Dulny Foto',
    'Młodzi zawodnicy z numerami startowymi na trasie biegowej, obok chodnikiem idą kibice.',
    'Junge Teilnehmende mit Startnummern auf der Laufstrecke, daneben gehen Zuschauer auf dem Gehweg.'),
  transition: photo('/assets/img/tresc/290691924_571654034329279_7826286303397459888_n.jpg', '/assets/img/tresc/290691924_571654034329279_7826286303397459888_n-w800.jpg', 934, 'Dulny Foto',
    'Zawodniczka odkłada kask przy rowerze w strefie zmian.',
    'Eine Athletin legt in der Wechselzone ihren Helm am Fahrrad ab.'),
  family: photo('/assets/img/tresc/289594026_567886484706034_4173012077054302764_n.jpg', '/assets/img/tresc/289594026_567886484706034_4173012077054302764_n-w800.jpg', 934, 'Patryk Dulny Foto',
    'Młoda zawodniczka biegnie po niebieskim chodniku po wyjściu z jeziora, wzdłuż trasy kibicują widzowie.',
    'Eine junge Athletin läuft nach dem Schwimmen über den blauen Teppich, am Rand feuern Zuschauer an.'),
}

export const photoCredit = (lang: Locale, credit: string) => `${lang === 'pl' ? 'Fot.' : 'Foto:'} ${credit}`

export const partnerOffer = {
  menu: text('Dla partnerów', 'Für Partner'),
  documentTitle: text('Dla partnerów — Triathlon Lipiany 2027', 'Für Partner — Triathlon Lipiany 2027'),
  description: text(
    'Zostań partnerem Triathlonu Lipiany 2027. Poznaj możliwości promocji marki i współpracy przy sportowym weekendzie 12–13 czerwca w Lipianach.',
    'Werden Sie Partner des Triathlon Lipiany 2027. Entdecken Sie Möglichkeiten zur Präsentation Ihrer Marke und zur Zusammenarbeit beim Sportwochenende am 12. und 13. Juni in Lipiany.',
  ),
  hero: {
    eyebrow: text('Dla partnerów', 'Für Partner'),
    title: text('Twoja marka. Wspólne sportowe emocje.', 'Ihre Marke. Gemeinsame Sportemotionen.'),
    lead: text(
      'Dołącz do Sportowego Weekendu w Lipianach i pokaż swoją markę tam, gdzie spotykają się sport, lokalna społeczność i aktywny wypoczynek. W dniach 12–13 czerwca 2027 roku zapraszamy do Lipian na triathlon, Open Water, Bieg nad Wądołem oraz zawody dla dzieci.',
      'Seien Sie beim Sportwochenende in Lipiany dabei und präsentieren Sie Ihre Marke dort, wo Sport, lokale Gemeinschaft und aktive Freizeit zusammenkommen. Am 12. und 13. Juni 2027 laden wir nach Lipiany ein: zum Triathlon, zu Open Water, zum Lauf am Wądół und zu Wettkämpfen für Kinder.',
    ),
    facts: text('12–13 czerwca 2027 · Lipiany, Pomorze Zachodnie · Sportowy weekend nad jeziorem Wądół', '12.–13. Juni 2027 · Lipiany, Westpommern · Sportwochenende am Wądół-See'),
    contactButton: text('Porozmawiajmy o współpracy', 'Über eine Zusammenarbeit sprechen'),
    offerButton: text('Poznaj możliwości', 'Möglichkeiten entdecken'),
    photo: photos.swimExit,
  },
  invitation: {
    eyebrow: text('Zaproszenie do współpracy', 'Einladung zur Zusammenarbeit'),
    title: text('Zostań częścią naszego wydarzenia', 'Werden Sie Teil unserer Veranstaltung'),
    paragraphs: [
      text(
        'Zapraszamy do współpracy firmy, które chcą wspierać sport i budować relacje z osobami prowadzącymi aktywny styl życia. Triathlon Lipiany łączy rywalizację zawodników z atmosferą wspólnego kibicowania i spotkania nad jeziorem.',
        'Wir laden Unternehmen zur Zusammenarbeit ein, die den Sport unterstützen und Beziehungen zu Menschen mit aktivem Lebensstil aufbauen möchten. Der Triathlon Lipiany verbindet den sportlichen Wettkampf mit der Atmosphäre des gemeinsamen Anfeuerns und einem Treffen am See.',
      ),
      text(
        'Proponujemy współpracę finansową, rzeczową, usługową i medialną. Zakres dopasujemy do charakteru Twojej marki, jej celów oraz możliwości zaangażowania. Możesz wesprzeć cały weekend, wybraną konkurencję albo konkretną strefę wydarzenia.',
        'Wir bieten finanzielle Partnerschaften, Sach- und Dienstleistungssponsoring sowie Medienpartnerschaften an. Den Umfang passen wir an den Charakter Ihrer Marke, ihre Ziele und Ihre Möglichkeiten an. Sie können das ganze Wochenende, einen ausgewählten Wettkampf oder einen bestimmten Bereich der Veranstaltung unterstützen.',
      ),
    ],
    highlight: text(
      'Wspólnie wybierzemy taką formę obecności, która będzie wartościowa dla Twojej firmy i naszych uczestników.',
      'Gemeinsam wählen wir eine Form der Präsenz, die für Ihr Unternehmen und für unsere Teilnehmenden wertvoll ist.',
    ),
    photo: photos.run,
  },
  benefits: {
    eyebrow: text('Korzyści i świadczenia', 'Vorteile und Leistungen'),
    title: text('Jak możemy pokazać Twoją markę?', 'Wie können wir Ihre Marke präsentieren?'),
    items: [
      {
        title: text('Obecność podczas zawodów', 'Präsenz bei den Wettkämpfen'),
        text: text(
          'Ekspozycja marki na uzgodnionych nośnikach w miasteczku zawodów, przy starcie i mecie oraz w wybranych strefach wydarzenia.',
          'Sichtbarkeit Ihrer Marke auf vereinbarten Werbeträgern im Wettkampfdorf, an Start und Ziel sowie in ausgewählten Bereichen der Veranstaltung.',
        ),
      },
      {
        title: text('Promocja w internecie', 'Präsenz im Internet'),
        text: text(
          'Prezentacja partnera na stronie wydarzenia oraz uzgodnione publikacje w naszych kanałach społecznościowych.',
          'Vorstellung des Partners auf der Website der Veranstaltung sowie abgestimmte Beiträge in unseren Social-Media-Kanälen.',
        ),
      },
      {
        title: text('Bezpośredni kontakt z uczestnikami', 'Direkter Kontakt zu den Teilnehmenden'),
        text: text(
          'Możliwość przygotowania stoiska, prezentacji produktów, testów sprzętu lub aktywności angażujących zawodników i kibiców.',
          'Möglichkeit für einen Stand, Produktpräsentationen, Ausrüstungstests oder Aktivitäten, die Sportler und Zuschauer einbeziehen.',
        ),
      },
      {
        title: text('Produkty w pakietach i nagrodach', 'Produkte in Startpaketen und Preisen'),
        text: text(
          'Możliwość przekazania produktów, voucherów lub upominków do pakietów startowych i nagród dla uczestników.',
          'Möglichkeit, Produkte, Gutscheine oder Geschenke für die Startpakete und als Preise für die Teilnehmenden bereitzustellen.',
        ),
      },
      {
        title: text('Wspólne materiały i akcje promocyjne', 'Gemeinsame Inhalte und Werbeaktionen'),
        text: text(
          'Przygotowanie uzgodnionych treści, konkursów lub działań pokazujących markę w kontekście sportu i wydarzenia.',
          'Abgestimmte Inhalte, Gewinnspiele oder Aktionen, die Ihre Marke im Zusammenhang mit dem Sport und der Veranstaltung zeigen.',
        ),
      },
      {
        title: text('Partnerstwo wybranej konkurencji', 'Partnerschaft für einen Wettkampf'),
        text: text(
          'Możliwość związania marki z triathlonem, Open Water, biegiem, zawodami dziecięcymi lub wybraną strefą wydarzenia.',
          'Möglichkeit, Ihre Marke mit dem Triathlon, mit Open Water, mit dem Lauf, mit den Kinderwettkämpfen oder mit einem ausgewählten Bereich der Veranstaltung zu verbinden.',
        ),
      },
    ],
    note: text(
      'Każdą współpracę ustalamy indywidualnie. Dostępność miejsc, zakres promocji i szczegóły realizacji potwierdzamy w ofercie partnerskiej.',
      'Jede Zusammenarbeit vereinbaren wir individuell. Verfügbarkeit, Umfang der Werbung und Einzelheiten der Umsetzung bestätigen wir im Partnerangebot.',
    ),
  },
  products: {
    eyebrow: text('Produkty i usługi partnerów', 'Produkte und Dienstleistungen'),
    title: text('Masz produkt, który przyda się naszym zawodnikom?', 'Haben Sie ein Produkt, das unseren Teilnehmenden nützt?'),
    paragraphs: [
      text(
        'Tworzysz odzież lub sprzęt sportowy? Oferujesz żywność, napoje, usługi regeneracyjne albo rozwiązania przydatne podczas zawodów? Porozmawiajmy o tym, jak włączyć Twoją ofertę w Sportowy Weekend w Lipianach.',
        'Sie stellen Sportbekleidung oder Sportausrüstung her? Sie bieten Lebensmittel, Getränke, Regenerationsangebote oder Lösungen an, die bei Wettkämpfen nützlich sind? Sprechen wir darüber, wie Ihr Angebot Teil des Sportwochenendes in Lipiany werden kann.',
      ),
      text(
        'Szukamy współpracy, która wniesie konkretną wartość dla uczestników – od wyposażenia pakietów i nagród, przez punkty odżywcze, po strefę regeneracji i zaplecze techniczne.',
        'Wir suchen Partnerschaften, die den Teilnehmenden einen konkreten Mehrwert bieten – von der Ausstattung der Startpakete und Preise über Verpflegungsstellen bis zum Regenerationsbereich und zur technischen Infrastruktur.',
      ),
      text(
        'Zapraszamy również lokalnych producentów i przedsiębiorców z Pomorza Zachodniego. Chcemy, aby wydarzenie było okazją do poznania regionu oraz firm, które go tworzą.',
        'Wir laden auch lokale Hersteller und Unternehmen aus Westpommern ein. Die Veranstaltung soll eine Gelegenheit sein, die Region und die Unternehmen kennenzulernen, die sie prägen.',
      ),
    ],
    button: text('Zaproponuj produkt lub usługę', 'Produkt oder Dienstleistung vorschlagen'),
    photo: photos.transition,
  },
  initiatives: {
    eyebrow: text('Wspólne inicjatywy', 'Gemeinsame Initiativen'),
    title: text('Masz pomysł? Zróbmy coś razem.', 'Sie haben eine Idee? Setzen wir sie gemeinsam um.'),
    paragraphs: [
      text(
        'Strefa kibica, aktywności dla rodzin, testy sprzętu, warsztaty, konkurs lub wspólna akcja promocyjna – jesteśmy otwarci na pomysły, które wzbogacą wydarzenie i zaangażują jego uczestników.',
        'Zuschauerbereich, Aktivitäten für Familien, Ausrüstungstests, Workshops, ein Gewinnspiel oder eine gemeinsame Werbeaktion – wir sind offen für Ideen, die die Veranstaltung bereichern und ihre Teilnehmenden einbeziehen.',
      ),
      text(
        'Nie musisz przychodzić z gotowym projektem. Opowiedz nam o swojej marce i o tym, co chcesz osiągnąć. Wspólnie sprawdzimy, jak połączyć to ze sportowymi emocjami w Lipianach.',
        'Sie brauchen kein fertiges Konzept. Erzählen Sie uns von Ihrer Marke und davon, was Sie erreichen möchten. Gemeinsam prüfen wir, wie sich das mit den sportlichen Emotionen in Lipiany verbinden lässt.',
      ),
    ],
    button: text('Porozmawiajmy o pomyśle', 'Über Ihre Idee sprechen'),
    photo: photos.family,
  },
  process: {
    eyebrow: text('Ścieżka współpracy', 'Ablauf der Zusammenarbeit'),
    title: text('Od rozmowy do wspólnego działania', 'Vom Gespräch zur gemeinsamen Umsetzung'),
    steps: [
      {
        title: text('Poznajmy się', 'Kennenlernen'),
        text: text(
          'Napisz lub zadzwoń. Opowiedz nam o swojej firmie i proponowanej formie zaangażowania.',
          'Schreiben Sie uns oder rufen Sie an. Erzählen Sie uns von Ihrem Unternehmen und der gewünschten Form des Engagements.',
        ),
      },
      {
        title: text('Dopasujmy współpracę', 'Zusammenarbeit abstimmen'),
        text: text(
          'Ustalimy zakres świadczeń, możliwości obecności marki i warunki współpracy.',
          'Wir legen den Leistungsumfang, die Präsenz Ihrer Marke und die Bedingungen der Zusammenarbeit fest.',
        ),
      },
      {
        title: text('Zrealizujmy ustalenia', 'Vereinbarungen umsetzen'),
        text: text(
          'Przygotujemy działania przed wydarzeniem i podczas zawodów, a następnie podsumujemy wykonane świadczenia.',
          'Wir setzen die Maßnahmen vor der Veranstaltung und während der Wettkämpfe um und fassen anschließend die erbrachten Leistungen zusammen.',
        ),
      },
    ],
  },
  contact: {
    eyebrow: text('Kontakt', 'Kontakt'),
    title: text('Porozmawiajmy o partnerstwie', 'Sprechen wir über eine Partnerschaft'),
    lead: text(
      'Chcesz wesprzeć Triathlon Lipiany, zaprezentować swoją markę lub zaproponować wspólne działanie? Skontaktuj się z nami – ustalimy możliwości współpracy przy edycji 2027.',
      'Sie möchten den Triathlon Lipiany unterstützen, Ihre Marke präsentieren oder eine gemeinsame Aktion vorschlagen? Kontaktieren Sie uns – wir besprechen die Möglichkeiten einer Zusammenarbeit für die Ausgabe 2027.',
    ),
    emailLabel: text('E-mail', 'E-Mail'),
    phoneLabel: text('Telefon', 'Telefon'),
    mailButton: text('Napisz w sprawie współpracy', 'Per E-Mail anfragen'),
    phoneButton: text('Zadzwoń do organizatora', 'Veranstalter anrufen'),
    // Temat wiadomości zgodnie z dokumentem organizatora — może służyć do
    // filtrowania poczty, więc polska wersja zostaje dosłowna.
    subject: text('Współpraca partnerska - Triathlon Lipiany 2027', 'Partnerschaft - Triathlon Lipiany 2027'),
    hint: text(
      'W wiadomości podaj nazwę firmy, dane kontaktowe i krótko opisz, jaka forma współpracy Cię interesuje.',
      'Bitte nennen Sie in Ihrer Nachricht den Namen Ihres Unternehmens und Ihre Kontaktdaten und beschreiben Sie kurz, welche Form der Zusammenarbeit Sie interessiert.',
    ),
  },
  current: {
    link: text('Poznaj partnerów wydarzenia', 'Partner der Veranstaltung ansehen'),
    // Widoczne, dopóki edition.partnersConfirmed = false: strona „Partnerzy”
    // pokazuje logotypy poprzedniej edycji, nie potwierdzone partnerstwa 2027.
    previousEdition: text(
      'Lista partnerów edycji 2027 jest w przygotowaniu. Na stronie „Partnerzy” prezentujemy partnerów poprzedniej edycji.',
      'Die Partnerliste für 2027 wird vorbereitet. Auf der Seite „Partner“ stellen wir die Partner der letzten Ausgabe vor.',
    ),
  },
}

export function partnerMailUrl(lang: Locale) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(partnerOffer.contact.subject[lang])}`
}
export function phoneUrl() { return `tel:${contact.phone.replace(/[^\d+]/g, '')}` }
