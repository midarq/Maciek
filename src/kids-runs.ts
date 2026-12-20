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
  rulesUrl: '/assets/pdf/regulaminy-2027/regulamin-2027-biegi-dzieci.pdf',
  consentUrl: '/assets/pdf/regulaminy-2027/zgoda-opiekuna-biegi-dzieci-2027.pdf',
  name: t('Biegi dzieci', 'Kinderläufe'),
  fullName: t('Biegi Dzieci Lipiany 2027', 'Kinderläufe Lipiany 2027'),
  eyebrow: t('Małe kroki. Wielkie emocje.', 'Kleine Schritte. Große Gefühle.'),
  title: t('Bezpłatne biegi dzieci w Lipianach', 'Kostenlose Kinderläufe in Lipiany'),
  lead: t('12 czerwca 2027 roku najmłodsi również będą mieli swoje sportowe święto!', 'Am 12. Juni 2027 feiern auch die Jüngsten ihr eigenes Sportfest!'),
  description: t('Bezpłatne biegi dla dzieci i młodzieży w ramach sobotniego festynu rodzinnego. Każdy, kto dobiegnie do mety, wraca do domu z medalem.', 'Kostenlose Läufe für Kinder und Jugendliche beim Familienfest am Samstag. Wer das Ziel erreicht, geht mit einer Medaille nach Hause.'),
  highlight: [
    t('12 czerwca 2027 • start od 16:45 • udział bezpłatny', '12. Juni 2027 • Start ab 16:45 Uhr • Teilnahme kostenlos'),
    t('Limit 150 uczestników • medal dla każdego finiszera', 'Maximal 150 Kinder • Medaille für alle im Ziel'),
  ],
  intro: [
    t('W ramach rodzinnego festynu przygotowaliśmy bezpłatne biegi dla dzieci i młodzieży.', 'Im Rahmen des Familienfestes bereiten wir kostenlose Läufe für Kinder und Jugendliche vor.'),
    t('Tutaj liczy się przede wszystkim dobra zabawa, aktywność i radość z przekroczenia linii mety.', 'Hier zählen vor allem Spaß, Bewegung und die Freude, die Ziellinie zu überqueren.'),
  ],
  medal: t('Na każde dziecko, które ukończy bieg, czeka pamiątkowy medal!', 'Jedes Kind, das den Lauf beendet, bekommt eine Erinnerungsmedaille!'),
  // Brzmienie ustalone w instrukcji A2 — to samo zdanie jest w regulaminie (cz. IV pkt 2).
  route: t('Organizator dostosuje trasę i przebieg biegów do wieku i możliwości dzieci, liczby zgłoszeń oraz warunków na miejscu. Przed startem obsługa przedstawi dzieciom i opiekunom trasę, kolejność startów i zasady udziału opiekunów.', 'Der Veranstalter passt Strecke und Ablauf der Läufe an Alter und Möglichkeiten der Kinder, die Zahl der Anmeldungen und die Bedingungen vor Ort an. Vor dem Start stellt das Team den Kindern und Begleitpersonen die Strecke, die Startreihenfolge und die Regeln für Begleitpersonen vor.'),
  format: [
    t('Biegi mają charakter sportowo-rekreacyjny i integracyjny. Dzieci mogą biec lub maszerować.', 'Die Läufe sind ein Sport- und Freizeitangebot für alle. Die Kinder können laufen oder gehen.'),
    t('Nie prowadzimy elektronicznego pomiaru czasu ani oficjalnej klasyfikacji miejsc. Na wspólnej dekoracji świętujemy wszystkich, którzy ukończą bieg.', 'Es gibt keine elektronische Zeitmessung und keine offizielle Platzierung. Bei der gemeinsamen Siegerehrung feiern wir alle, die das Ziel erreichen.'),
    t('Ze względu na frekwencję i bezpieczeństwo biegi mogą odbywać się w seriach. Kolejna seria rusza dopiero po bezpiecznym zakończeniu poprzedniej.', 'Je nach Teilnehmerzahl und aus Sicherheitsgründen können die Läufe in mehreren Durchgängen stattfinden. Der nächste Durchgang startet erst, wenn der vorherige sicher beendet ist.'),
  ],
  place: t('Start i meta: wydzielona i zabezpieczona strefa festynu rodzinnego w rejonie MGOK, ul. Okrzei 1, Lipiany.', 'Start und Ziel: abgetrennter und gesicherter Bereich des Familienfestes beim Kulturzentrum MGOK, ul. Okrzei 1, Lipiany.'),
  registration: [
    t('Zapisy internetowe trwają do 6 czerwca 2027 r. lub do wyczerpania miejsc. Decyduje kolejność prawidłowych zgłoszeń.', 'Online-Anmeldung bis zum 6. Juni 2027 oder bis alle Plätze vergeben sind. Es zählt die Reihenfolge der vollständigen Anmeldungen.'),
    t('Dziecko zgłasza rodzic lub opiekun prawny, który akceptuje regulamin i wyraża zgodę na udział dziecka. Po zgłoszeniu otrzymasz e-mailem potwierdzenie uczestnictwa.', 'Ein Elternteil oder eine erziehungsberechtigte Person meldet das Kind an, akzeptiert das Reglement und stimmt der Teilnahme zu. Danach erhältst du eine Teilnahmebestätigung per E-Mail.'),
    t('W dniu wydarzenia, w miarę wolnych miejsc, zapiszesz dziecko na miejscu: w punkcie na terenie festynu przy MGOK, w godz. 15:00–16:30. Tam odbierzesz też numer startowy. Do zapisu na miejscu przyda się wydrukowana i wypełniona zgoda opiekuna.', 'Am Veranstaltungstag kannst du dein Kind bei freien Plätzen auch vor Ort anmelden: am Stand auf dem Festgelände beim MGOK, 15:00–16:30 Uhr. Dort gibt es auch die Startnummern. Für die Anmeldung vor Ort hilft die ausgedruckte und ausgefüllte Einwilligung (auf Polnisch).'),
    t('Udział nie wymaga zakupu pakietu, startu rodzica w innych konkurencjach ani zapisu na niedzielny Triathlon dzieci i młodzieży. Zgłoszenie jest niezależne od pozostałych zawodów.', 'Die Teilnahme setzt weder ein Startpaket noch einen Start der Eltern in anderen Wettkämpfen oder eine Anmeldung zum Kinder- und Jugendtriathlon am Sonntag voraus. Die Anmeldung ist unabhängig von allen anderen Wettkämpfen.'),
    t('Nie możecie przyjść? Napisz na info@triathlon-lipiany.pl — zwolnione miejsce przekażemy kolejnemu dziecku.', 'Ihr könnt nicht kommen? Schreib an info@triathlon-lipiany.pl — der Platz geht an ein anderes Kind.'),
  ],
  safety: [
    t('Przez cały czas wydarzenia przy dziecku musi być obecny na terenie imprezy rodzic, opiekun prawny lub pisemnie upoważniona osoba pełnoletnia.', 'Während der gesamten Veranstaltung muss ein Elternteil, eine erziehungsberechtigte Person oder eine schriftlich bevollmächtigte volljährige Person auf dem Gelände beim Kind sein.'),
    t('Opiekun może towarzyszyć dziecku na trasie za zgodą obsługi.', 'Eine Begleitperson darf das Kind mit Zustimmung des Teams auf der Strecke begleiten.'),
    t('Dziecko potrzebuje stroju i obuwia sportowego. Prosimy o stosowanie się do poleceń obsługi.', 'Das Kind braucht Sportkleidung und Sportschuhe. Bitte folgt den Anweisungen des Teams.'),
    t('Na trasie nie wolno korzystać z rowerów, hulajnóg ani rolek.', 'Fahrräder, Roller und Inlineskates sind auf der Strecke nicht erlaubt.'),
    t('Strefa startu i mety jest wydzielona. Przy odbiorze dziecka za metą obsługa sprawdza, czy oznaczenia dziecka i uprawnionego opiekuna są zgodne.', 'Start- und Zielbereich sind abgetrennt. Bei der Abholung hinter dem Ziel prüft das Team, ob die Kennzeichnung von Kind und berechtigter Begleitperson übereinstimmt.'),
    t('Uraz lub złe samopoczucie dziecka zgłoś od razu obsłudze. Ze względów bezpieczeństwa bieg może zostać przesunięty, wstrzymany lub przerwany.', 'Verletzungen oder Unwohlsein bitte sofort dem Team melden. Aus Sicherheitsgründen kann ein Lauf verschoben, unterbrochen oder abgebrochen werden.'),
  ],
  // Wykaz świadczeń z instrukcji A2 — bez obietnic upominków (nie są gwarantowane).
  benefits: [
    t('bezpłatny udział', 'kostenlose Teilnahme'),
    t('numer startowy', 'Startnummer'),
    t('medal za ukończenie biegu', 'Medaille für alle im Ziel'),
    t('woda na mecie', 'Wasser im Ziel'),
    t('oznakowana i zabezpieczona trasa', 'markierte und gesicherte Strecke'),
    t('dostęp do pomocy medycznej', 'Zugang zu medizinischer Hilfe'),
  ],
  gifts: t('Upominki od partnerów wydarzenia są możliwe, ale nie są gwarantowanym elementem udziału.', 'Kleine Geschenke von Partnern sind möglich, aber kein garantierter Teil der Teilnahme.'),
  sunday: t('Szukasz zawodów z pływaniem i rowerem? W niedzielę odbywa się osobny, płatny Triathlon dzieci i młodzieży z własnym regulaminem i zapisami.', 'Du suchst einen Wettkampf mit Schwimmen und Radfahren? Am Sonntag findet ein separater, kostenpflichtiger Kinder- und Jugendtriathlon mit eigenem Reglement und eigener Anmeldung statt.'),
  // Autentyczne zdjęcia z zawodów dzieci w poprzednich edycjach (nazwy mówią, co jest na zdjęciu), wybrane według
  // instrukcji A2: wspólny finisz dwóch chłopców (Piotr Krawczuk) i dzieci
  // z medalami (Dulny Foto). Znaki wodne fotografów zostają na zdjęciach.
  photos: {
    boysFinish: { src: '/assets/img/tresc/biegi-dzieci-wspolny-finisz.jpg', width: 1280, height: 853, credit: 'Piotr Krawczuk', alt: t('Dwóch chłopców z numerami startowymi biegnie razem do mety, jeden obejmuje drugiego', 'Zwei Jungen mit Startnummern laufen gemeinsam ins Ziel, einer legt dem anderen den Arm um die Schulter') },
    girlsMedals: { src: '/assets/img/tresc/biegi-dzieci-medale.jpg', width: 1280, height: 854, credit: 'Dulny Foto', alt: t('Trzy dziewczynki na mecie pokazują medale i unoszą kciuki', 'Drei Mädchen zeigen im Ziel ihre Medaillen und heben den Daumen') },
  },
  photoNote: t('Zdjęcia z zawodów dzieci w poprzednich edycjach.', 'Fotos von Kinderwettkämpfen früherer Ausgaben.'),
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

