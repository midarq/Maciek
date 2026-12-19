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
  paragraphs: [
    t('Każdy kiedyś zaczynał. Może właśnie w Lipianach rozpocznie się Twoja triathlonowa przygoda?', 'Jeder hat einmal angefangen. Vielleicht beginnt dein Triathlon-Abenteuer genau in Lipiany?'),
    t('400 metrów pływania, 18 kilometrów na rowerze i 4 kilometry biegu. Dystans Sprint to doskonała okazja, aby spróbować swoich sił w triathlonie i po raz pierwszy przekroczyć linię mety jako triathlonista.', '400 Meter Schwimmen, 18 Kilometer Radfahren und 4 Kilometer Laufen. Die Sprintdistanz ist die perfekte Gelegenheit, den Triathlon auszuprobieren und zum ersten Mal als Triathlet die Ziellinie zu überqueren.'),
    t('W 2027 roku wprowadzamy specjalną klasyfikację „Mój pierwszy triathlon”, stworzoną z myślą o debiutantach.', '2027 führen wir die besondere Wertung „Mein erster Triathlon“ für Einsteigerinnen und Einsteiger ein.'),
  ],
  offerTitle: t('Co na Ciebie czeka?', 'Was erwartet dich?'),
  offer: [
    t('Osobna klasyfikacja kobiet i mężczyzn.', 'Eigene Wertung für Frauen und Männer.'),
    t('Statuetki dla trzech najlepszych debiutantek i debiutantów.', 'Pokale für die drei besten Einsteigerinnen und Einsteiger.'),
    t('Pamiątkowy medal po ukończeniu zawodów w limicie czasu.', 'Erinnerungsmedaille für alle, die im Zeitlimit ins Ziel kommen.'),
    t('Udział w dodatkowej klasyfikacji bez dopłaty.', 'Teilnahme an der Zusatzwertung ohne Aufpreis.'),
    t('Możliwość rozpoczęcia sportowej przygody w wyjątkowej atmosferze Lipian.', 'Dein Start ins Sportabenteuer in der besonderen Atmosphäre von Lipiany.'),
  ],
  call: t('Podczas zapisów zaznacz opcję „Mój pierwszy triathlon” i podejmij wyzwanie!', 'Wähle bei der Anmeldung die Option „Mein erster Triathlon“ und nimm die Herausforderung an!'),
  button: t('Zapisz się na swój pierwszy triathlon', 'Melde dich zu deinem ersten Triathlon an'),
  rulesTitle: t('Zasady klasyfikacji', 'Regeln der Wertung'),
  rules: [
    t('Dla kogo: ukończone 16 lat w dniu zawodów i indywidualny start w Sprincie 4:18:4. Osoba niepełnoletnia startuje za pisemną zgodą rodzica lub opiekuna prawnego. Klasyfikacja nie obejmuje sztafet ani olimpijki.', 'Für wen: vollendetes 16. Lebensjahr am Wettkampftag und Einzelstart im Sprint 4:18:4. Minderjährige starten mit schriftlicher Einwilligung der Eltern oder einer erziehungsberechtigten Person. Staffeln und die olympische Distanz sind nicht Teil der Wertung.'),
    t('Debiutant: osoba, która nigdy wcześniej nie wystartowała indywidualnie w oficjalnych zawodach triathlonowych na żadnym dystansie — liczy się sam start, także nieukończony. Wcześniejsze starty w sztafecie triathlonowej, duathlonie, aquathlonie oraz zawodach pływackich, kolarskich lub biegowych nie wykluczają.', 'Einsteiger: Wer noch nie einzeln bei einem offiziellen Triathlon auf irgendeiner Distanz gestartet ist — es zählt bereits der Start, auch ohne Zielankunft. Frühere Starts in einer Triathlonstaffel, im Duathlon, Aquathlon oder bei Schwimm-, Rad- oder Laufwettkämpfen schließen nicht aus.'),
    t('Zgłoszenie: zaznacz w formularzu zapisów pole „Mój pierwszy triathlon” i złóż oświadczenie o debiucie. Jeśli przed zawodami w Lipianach wystartujesz w innym triathlonie indywidualnym, poinformuj organizatora.', 'Anmeldung: Wähle im Anmeldeformular das Feld „Mein erster Triathlon“ und bestätige, dass es dein erster Start ist. Wenn du vor Lipiany bei einem anderen Triathlon einzeln startest, informiere den Veranstalter.'),
    t('Klasyfikacja: osobno kobiety i mężczyźni, według oficjalnego czasu całego Sprintu; klasyfikowane są osoby, które prawidłowo ukończyły zawody w limicie czasu. Zachowujesz miejsce w klasyfikacji OPEN, wiekowej i powiatu pyrzyckiego.', 'Wertung: getrennt nach Frauen und Männern, nach der offiziellen Gesamtzeit des Sprints; gewertet wird, wer regulär im Zeitlimit ins Ziel kommt. Deine Platzierung in der OPEN-, Alters- und Kreiswertung bleibt erhalten.'),
    t('Nagrody: statuetki za miejsca I–III wśród kobiet i mężczyzn, wręczane podczas oficjalnej dekoracji Sprintu. Można je łączyć z pozostałymi nagrodami. Organizator może dodać nagrody rzeczowe od partnerów.', 'Preise: Pokale für die Plätze 1–3 bei Frauen und Männern, überreicht bei der offiziellen Siegerehrung des Sprints. Sie sind mit anderen Preisen kombinierbar. Der Veranstalter kann Sachpreise von Partnern ergänzen.'),
    t('Organizator może sprawdzić deklarację w publicznych wynikach. Nieprawdziwa deklaracja oznacza usunięcie z tej klasyfikacji; pozostałe wyniki pozostają ważne, jeśli nie naruszono innych zasad.', 'Der Veranstalter kann die Angabe anhand öffentlicher Ergebnisse prüfen. Bei falscher Angabe wird die Person aus dieser Wertung gestrichen; die übrigen Ergebnisse bleiben gültig, sofern keine anderen Regeln verletzt wurden.'),
  ],
  short: t('Pierwszy triathlon? W Sprincie 4:18:4 prowadzimy dodatkową klasyfikację „Mój pierwszy triathlon” — osobno dla kobiet i mężczyzn, bez dopłaty. Zaznacz ją podczas zapisów.', 'Dein erster Triathlon? Im Sprint 4:18:4 gibt es die Zusatzwertung „Mein erster Triathlon“ — getrennt für Frauen und Männer, ohne Aufpreis. Wähle sie bei der Anmeldung aus.'),
}

// Krótkie pytania i odpowiedzi (Dla zawodnika → Najczęstsze pytania).
export const faq = [
  { question: t('Kto może wziąć udział w klasyfikacji „Mój pierwszy triathlon”?', 'Wer kann an der Wertung „Mein erster Triathlon“ teilnehmen?'), answer: t('Osoba, która ma ukończone 16 lat w dniu zawodów, startuje indywidualnie w Sprincie 4:18:4 i nigdy wcześniej nie wystartowała indywidualnie w oficjalnym triathlonie. Starty w sztafecie triathlonowej, duathlonie, aquathlonie czy zawodach pływackich, kolarskich lub biegowych nie wykluczają.', 'Wer am Wettkampftag 16 Jahre alt ist, einzeln im Sprint 4:18:4 startet und noch nie einzeln bei einem offiziellen Triathlon gestartet ist. Starts in einer Triathlonstaffel, im Duathlon, Aquathlon oder bei Schwimm-, Rad- und Laufwettkämpfen schließen nicht aus.') },
  { question: t('Jak zgłosić się do klasyfikacji debiutantów i ile to kosztuje?', 'Wie melde ich mich zur Einsteigerwertung an und was kostet sie?'), answer: t('Podczas zapisów na Sprint w Foxterze zaznacz pole „Mój pierwszy triathlon” i złóż oświadczenie o debiucie. Udział jest bezpłatny — cena pakietu Sprintu się nie zmienia.', 'Wähle bei der Anmeldung zum Sprint bei Foxter das Feld „Mein erster Triathlon“ und bestätige deinen ersten Start. Die Teilnahme ist kostenlos — der Preis des Sprint-Pakets ändert sich nicht.') },
  { question: t('Czy debiutanci są też klasyfikowani w OPEN i kategoriach wiekowych?', 'Werden Einsteiger auch in der OPEN- und Altersklassenwertung geführt?'), answer: t('Tak. Klasyfikacja „Mój pierwszy triathlon” jest dodatkowa. Statuetki dla miejsc I–III wśród kobiet i mężczyzn można łączyć z pozostałymi nagrodami.', 'Ja. „Mein erster Triathlon“ ist eine Zusatzwertung. Die Pokale für die Plätze 1–3 bei Frauen und Männern sind mit anderen Preisen kombinierbar.') },
  { question: t('Ile kosztuje udział w sobotnich biegach dzieci?', 'Was kostet die Teilnahme an den Kinderläufen am Samstag?'), answer: t('Nic — udział jest bezpłatny. Limit wynosi 150 dzieci łącznie. Każde dziecko, które ukończy bieg, otrzyma medal.', 'Nichts — die Teilnahme ist kostenlos. Insgesamt gibt es 150 Plätze. Jedes Kind, das den Lauf beendet, bekommt eine Medaille.') },
  { question: t('Jak zapisać dziecko na biegi dzieci?', 'Wie melde ich mein Kind zu den Kinderläufen an?'), answer: t('Przez formularz internetowy do 6 czerwca 2027 r. albo na miejscu, w dniu wydarzenia, w godz. 15:00–16:30, jeśli zostaną wolne miejsca. Dziecko zgłasza rodzic lub opiekun prawny.', 'Über das Online-Formular bis zum 6. Juni 2027 oder am Veranstaltungstag vor Ort von 15:00 bis 16:30 Uhr, wenn noch Plätze frei sind. Die Anmeldung erfolgt durch ein Elternteil oder eine erziehungsberechtigte Person.') },
  { question: t('Jaki dystans przebiegnie moje dziecko?', 'Welche Strecke läuft mein Kind?'), answer: t('Organizator dostosuje trasę i przebieg biegów do wieku i możliwości dzieci, liczby zgłoszeń oraz warunków na miejscu. Przed startem obsługa przedstawi dzieciom i opiekunom trasę, kolejność startów i zasady udziału opiekunów.', 'Der Veranstalter passt Strecke und Ablauf der Läufe an Alter und Möglichkeiten der Kinder, die Zahl der Anmeldungen und die Bedingungen vor Ort an. Vor dem Start stellt das Team den Kindern und Begleitpersonen die Strecke, die Startreihenfolge und die Regeln für Begleitpersonen vor.') },
  { question: t('Czy rodzic musi być obecny podczas biegów dzieci?', 'Muss ein Elternteil bei den Kinderläufen dabei sein?'), answer: t('Tak. Przez cały czas wydarzenia na terenie imprezy musi być rodzic, opiekun prawny lub pisemnie upoważniona osoba pełnoletnia. Za metą obsługa wydaje dziecko osobie ze zgodnym oznaczeniem.', 'Ja. Während der gesamten Veranstaltung muss ein Elternteil, eine erziehungsberechtigte oder eine schriftlich bevollmächtigte volljährige Person auf dem Gelände sein. Hinter dem Ziel übergibt das Team das Kind nur an die Person mit passender Kennzeichnung.') },
]
