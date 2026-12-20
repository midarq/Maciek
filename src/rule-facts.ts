import type { Localized } from './data'

const t = (pl: string, de: string): Localized => ({ pl, de })

export interface RuleFact { label: Localized; value: Localized }

// Najważniejsze ustalenia przepisane z regulaminów 2027 w wersji uzgodnionej
// 9.12.2026 (public/assets/pdf/regulaminy-2027/) z późniejszymi zmianami:
// klasyfikacja „Mój pierwszy triathlon” w Sprincie, nowe godziny soboty
// i regulamin biegów dzieci (grudzień 2026). Klucze to id z ruleDocuments.
// Godziny startów, biura i dekoracji są w programie weekendu (edition.ts) —
// regulaminy podają te same godziny.
const label = {
  limits: t('Limity czasu', 'Zeitlimits'),
  entry: t('Warunki udziału', 'Teilnahme'),
  classification: t('Klasyfikacja', 'Wertung'),
  capacity: t('Limit miejsc', 'Teilnehmerlimit'),
  fee: t('Opłata startowa', 'Startgebühr'),
  deadline: t('Zapisy i płatności', 'Anmeldung und Zahlung'),
  discount: t('Rabat', 'Rabatt'),
  refund: t('Rezygnacja', 'Rücktritt'),
  noSwim: t('Wariant bez pływania', 'Variante ohne Schwimmen'),
  onSite: t('Na miejscu', 'Vor Ort'),
}

const triathlonDeadline = t('do 6 czerwca 2027, godz. 23:59, lub do wyczerpania limitu miejsc', 'bis 6. Juni 2027, 23:59 Uhr, oder bis das Teilnehmerlimit erreicht ist')
const triathlonRefund = t('zwrot 50% opłaty przy rezygnacji do 31 stycznia 2027, 25% do 31 marca 2027, później bez zwrotu', 'Erstattung von 50 % der Gebühr bei Rücktritt bis 31. Januar 2027, von 25 % bis 31. März 2027, danach keine Erstattung')
const sprintLimits = t('pływanie 20 min · pływanie i rower 1 h 10 min', 'Schwimmen 20 Min. · Schwimmen und Rad 1 Std. 10 Min.')
const olympicLimits = t('pływanie 45 min · pływanie i rower 2 h 45 min · całość 4 h (do 15:00)', 'Schwimmen 45 Min. · Schwimmen und Rad 2 Std. 45 Min. · gesamt 4 Std. (bis 15:00 Uhr)')
const minorConsent = t('osoba niepełnoletnia startuje za pisemną zgodą rodzica lub opiekuna prawnego', 'Minderjährige starten mit schriftlicher Einwilligung eines Elternteils oder einer erziehungsberechtigten Person')
const relayEntry = t('każda osoba w drużynie ma ukończone 16 lat w dniu zawodów; osoba niepełnoletnia startuje za pisemną zgodą opiekuna prawnego', 'jede Person im Team hat am Wettkampftag das 16. Lebensjahr vollendet; Minderjährige starten mit schriftlicher Einwilligung der erziehungsberechtigten Person')
const relayCapacity = t('20 sztafet (60 osób); jeden pakiet obejmuje trzyosobową drużynę', '20 Staffeln (60 Personen); ein Paket gilt für ein Dreierteam')
const onSite = { label: label.onSite, value: t('szatnie z natryskami i depozyt', 'Umkleiden mit Duschen und Gepäckaufbewahrung') }
// Gdy pływanie nie będzie bezpieczne: bieg zastępczy przed rowerem, końcowy bieg bez zmian.
const noSwim = (pl: string, de: string) => ({ label: label.noSwim, value: t(
  `jeśli pływanie nie będzie bezpieczne, organizator może zastąpić je biegiem ${pl} przed etapem rowerowym; końcowy bieg bez zmian, a w sztafecie bieg zastępczy pokonuje osoba zgłoszona do pływania`,
  `wenn das Schwimmen nicht sicher möglich ist, kann der Veranstalter es durch einen Lauf von ${de} vor der Radstrecke ersetzen; der abschließende Lauf bleibt gleich, in der Staffel läuft die für das Schwimmen gemeldete Person`,
) })
const sprintNoSwim = noSwim('ok. 2,5 km (1 pętla)', 'ca. 2,5 km (1 Runde)')
const olympicNoSwim = noSwim('ok. 5 km (2 pętle po ok. 2,5 km)', 'ca. 5 km (2 Runden à ca. 2,5 km)')
const fee = (pl: string, de: string) => ({ label: label.fee, value: t(pl, de) })

// Sprint i olimpijka mają te same klasyfikacje (Sprint dodatkowo K1/M1 i „Mój pierwszy triathlon” — osobny wiersz).
const individualClassification = t('OPEN, kategorie wiekowe, najlepsza zawodniczka i zawodnik powiatu pyrzyckiego', 'OPEN, Altersklassen, beste Teilnehmerin und bester Teilnehmer des Kreises Pyrzyce')

export const ruleFacts: Record<string, RuleFact[]> = {
  sprint: [
    { label: label.limits, value: t(`${sprintLimits.pl} · całość 1 h 40 min (do 13:25)`, `${sprintLimits.de} · gesamt 1 Std. 40 Min. (bis 13:25 Uhr)`) },
    { label: label.entry, value: t(`ukończone 16 lat w dniu startu; ${minorConsent.pl}; najmłodsza kategoria K1/M1: 16–17 lat`, `vollendetes 16. Lebensjahr am Wettkampftag; ${minorConsent.de}; jüngste Altersklasse K1/M1: 16–17 Jahre`) },
    { label: label.classification, value: individualClassification },
    { label: t('Mój pierwszy triathlon', 'Mein erster Triathlon'), value: t('dla osób, które nigdy wcześniej nie wystartowały indywidualnie w oficjalnym triathlonie (starty w sztafecie, duathlonie, aquathlonie oraz zawodach pływackich, kolarskich i biegowych nie wykluczają); osobno kobiety i mężczyźni, bez dopłaty; statuetki za miejsca I–III', 'für alle, die noch nie einzeln bei einem offiziellen Triathlon gestartet sind (Starts in einer Staffel, im Duathlon, Aquathlon oder bei Schwimm-, Rad- und Laufwettkämpfen schließen nicht aus); getrennt für Frauen und Männer, ohne Aufpreis; Pokale für die Plätze 1–3') },
    { label: label.capacity, value: t('220 zawodników', '220 Teilnehmende') },
    fee('219 zł (opłacone pakiety 1–40) · 249 zł (41–140) · 279 zł (141–220)', '219 zł (bezahlte Startplätze 1–40) · 249 zł (41–140) · 279 zł (141–220)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
    sprintNoSwim,
    onSite,
  ],
  olimpijka: [
    { label: label.limits, value: olympicLimits },
    { label: label.entry, value: t('ukończone 18 lat w dniu zawodów', 'vollendetes 18. Lebensjahr am Wettkampftag') },
    { label: label.classification, value: individualClassification },
    { label: label.capacity, value: t('220 zawodników', '220 Teilnehmende') },
    fee('259 zł (opłacone pakiety 1–40) · 299 zł (41–140) · 339 zł (141–220)', '259 zł (bezahlte Startplätze 1–40) · 299 zł (41–140) · 339 zł (141–220)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
    olympicNoSwim,
    onSite,
  ],
  'sztafeta-sprint': [
    { label: label.limits, value: t(`${sprintLimits.pl} · całość 1 h 50 min (do 13:35)`, `${sprintLimits.de} · gesamt 1 Std. 50 Min. (bis 13:35 Uhr)`) },
    { label: label.entry, value: relayEntry },
    { label: label.classification, value: t('drużyn oraz dodatkowo sztafet firmowych', 'Teamwertung und zusätzlich Firmenstaffeln') },
    { label: label.capacity, value: relayCapacity },
    fee('za drużynę: 349 zł (opłacone pakiety 1–5) · 389 zł (6–15) · 429 zł (16–20)', 'pro Team: 349 zł (bezahlte Pakete 1–5) · 389 zł (6–15) · 429 zł (16–20)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
    sprintNoSwim,
    onSite,
  ],
  'sztafeta-olimpijska': [
    { label: label.limits, value: olympicLimits },
    { label: label.entry, value: relayEntry },
    { label: label.classification, value: t('tylko drużyn', 'nur Teamwertung') },
    { label: label.capacity, value: relayCapacity },
    fee('za drużynę: 389 zł (opłacone pakiety 1–5) · 429 zł (6–15) · 469 zł (16–20)', 'pro Team: 389 zł (bezahlte Pakete 1–5) · 429 zł (6–15) · 469 zł (16–20)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: t(`${triathlonRefund.pl}; opłaty nie można przenieść na inną drużynę`, `${triathlonRefund.de}; die Gebühr kann nicht auf ein anderes Team übertragen werden`) },
    olympicNoSwim,
    onSite,
  ],
  'open-water': [
    { label: label.limits, value: t('1000 m — 40 min (do 12:10) · 3000 m — 90 min (do 14:00)', '1000 m — 40 Min. (bis 12:10 Uhr) · 3000 m — 90 Min. (bis 14:00 Uhr)') },
    { label: label.entry, value: t('osoby pełnoletnie', 'nur Volljährige') },
    { label: label.classification, value: t('OW — wyłącznie w stroju tekstylnym, TRI — w piance; na 1000 m także kategorie wiekowe', 'OW — nur in textiler Schwimmbekleidung, TRI — im Neoprenanzug; über 1000 m zusätzlich Altersklassen') },
    { label: label.capacity, value: t('1000 m — 100 pakietów · 3000 m — 120 pakietów', '1000 m — 100 Startplätze · 3000 m — 120 Startplätze') },
    { label: t('Opłata startowa 1000 m', 'Startgebühr 1000 m'), value: t('69 zł (opłacone pakiety 1–20) · 89 zł (21–60) · 109 zł (61–100)', '69 zł (bezahlte Startplätze 1–20) · 89 zł (21–60) · 109 zł (61–100)') },
    { label: t('Opłata startowa 3000 m', 'Startgebühr 3000 m'), value: t('89 zł (opłacone pakiety 1–20) · 119 zł (21–70) · 139 zł (71–120)', '89 zł (bezahlte Startplätze 1–20) · 119 zł (21–70) · 139 zł (71–120)') },
    { label: label.discount, value: t('30% na każdy pakiet Open Water przy opłaconym starcie w Triathlonie Lipiany 2027 lub Biegu nad Wądołem 2027; bez takiego startu 30% na drugi dystans Open Water; rabaty się nie sumują', '30 % auf jedes Open-Water-Paket bei bezahltem Start beim Triathlon Lipiany 2027 oder beim Lauf am Wądół 2027; ohne solchen Start 30 % auf die zweite Open-Water-Distanz; Rabatte sind nicht kombinierbar') },
    { label: label.deadline, value: t('do 6 czerwca 2027, godz. 23:59, lub do wyczerpania limitu na danym dystansie', 'bis 6. Juni 2027, 23:59 Uhr, oder bis das Limit der jeweiligen Distanz erreicht ist') },
  ],
  bieg: [
    { label: label.limits, value: t('75 min od startu (do 16:15)', '75 Min. ab dem Start (bis 16:15 Uhr)') },
    { label: label.entry, value: t('ukończone 16 lat w dniu startu; osoba niepełnoletnia startuje za pisemną zgodą rodzica lub opiekuna prawnego, który jest obecny z dokumentem tożsamości przy weryfikacji w biurze zawodów', 'vollendetes 16. Lebensjahr am Wettkampftag; Minderjährige starten mit schriftlicher Einwilligung eines Elternteils oder einer erziehungsberechtigten Person, die bei der Überprüfung im Wettkampfbüro mit Ausweis anwesend ist') },
    { label: label.classification, value: t('OPEN oraz kategorie wiekowe od K-16/M-16 (16–19 lat) do K70+/M70+; nagrody się nie dublują', 'OPEN und Altersklassen von K-16/M-16 (16–19 Jahre) bis K70+/M70+; keine doppelten Preise') },
    { label: label.capacity, value: t('220 opłaconych pakietów', '220 bezahlte Startplätze') },
    fee('59 zł (opłacone pakiety 1–40) · 69 zł (41–140) · 79 zł (141–220)', '59 zł (bezahlte Startplätze 1–40) · 69 zł (41–140) · 79 zł (141–220)'),
    { label: label.discount, value: t('30% przy opłaconym starcie w Triathlonie Lipiany 2027; start w Open Water nie zwiększa rabatu', '30 % bei bezahltem Start beim Triathlon Lipiany 2027; ein Open-Water-Start erhöht den Rabatt nicht') },
    { label: label.deadline, value: t('do 6 czerwca 2027, godz. 23:59, lub do wyczerpania limitu; w dniu biegu tylko przy wolnych miejscach', 'bis 6. Juni 2027, 23:59 Uhr, oder bis das Limit erreicht ist; am Lauftag nur bei freien Plätzen') },
    { label: label.refund, value: t('przy dobrowolnej rezygnacji opłata nie podlega zwrotowi', 'bei freiwilligem Rücktritt wird die Gebühr nicht erstattet') },
  ],
  dzieci: [
    { label: label.entry, value: t('dzieci i młodzież 8–15 lat według rocznika (urodzeni w latach 2012–2019), za pisemną zgodą rodzica lub opiekuna prawnego', 'Kinder und Jugendliche von 8 bis 15 Jahren nach Jahrgang (Geburtsjahre 2012–2019) mit schriftlicher Einwilligung eines Elternteils oder einer erziehungsberechtigten Person') },
    { label: label.capacity, value: t('80 opłaconych pakietów', '80 bezahlte Startplätze') },
    fee('80 zł za zawodnika — jedna stała cena przez cały okres zapisów', '80 zł pro Kind — ein fester Preis während der gesamten Anmeldezeit'),
    { label: label.deadline, value: t('do 9 czerwca 2027, godz. 23:59, lub do wyczerpania limitu', 'bis 9. Juni 2027, 23:59 Uhr, oder bis das Limit erreicht ist') },
  ],
  'biegi-dzieci': [
    { label: label.entry, value: t('dziecko zgłasza rodzic lub opiekun prawny; przez cały czas wydarzenia na terenie imprezy jest rodzic, opiekun prawny lub pisemnie upoważniona osoba pełnoletnia', 'die Anmeldung erfolgt durch ein Elternteil oder eine erziehungsberechtigte Person; während der gesamten Veranstaltung ist ein Elternteil, eine erziehungsberechtigte oder eine schriftlich bevollmächtigte volljährige Person auf dem Gelände') },
    { label: label.capacity, value: t('150 dzieci łącznie', 'insgesamt 150 Kinder') },
    fee('bezpłatnie', 'kostenlos'),
    { label: t('Zapisy', 'Anmeldung'), value: t('formularz internetowy do 6 czerwca 2027 lub do wyczerpania miejsc; na miejscu 12 czerwca w godz. 15:00–16:30 w punkcie na terenie festynu przy MGOK, w miarę wolnych miejsc (przyda się wydrukowana i wypełniona zgoda opiekuna) — tam też odbierzesz numer startowy', 'Online-Formular bis 6. Juni 2027 oder bis alle Plätze vergeben sind; vor Ort am 12. Juni von 15:00 bis 16:30 Uhr am Stand auf dem Festgelände beim MGOK bei freien Plätzen (die ausgedruckte und ausgefüllte Einwilligung hilft) — dort gibt es auch die Startnummern') },
    { label: label.classification, value: t('bez pomiaru czasu i klasyfikacji miejsc; wspólna dekoracja wszystkich, którzy ukończą bieg', 'ohne Zeitmessung und Platzierung; gemeinsame Siegerehrung für alle im Ziel') },
  ],
}

// Strona triathlonu: zasady wspólne dla Sprintu, olimpijki i sztafet są raz, w „Zasadach”;
// w tabelach porównawczych zostaje tylko to, czym warianty się różnią (limity, warunki, klasyfikacja, miejsca, opłaty).
const commonLabels = [label.deadline, label.refund, label.noSwim, label.onSite].map(item => item.pl)
const own = (facts: RuleFact[]) => facts.filter(fact => !commonLabels.includes(fact.label.pl))
export const triathlonFacts = {
  common: [
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
    { label: label.noSwim, value: t(
      'jeśli pływanie nie będzie bezpieczne, organizator może zastąpić je biegiem przed etapem rowerowym: w Sprincie ok. 2,5 km (1 pętla), w olimpijce ok. 5 km (2 pętle po ok. 2,5 km); końcowy bieg bez zmian, a w sztafecie bieg zastępczy pokonuje osoba zgłoszona do pływania',
      'wenn das Schwimmen nicht sicher möglich ist, kann der Veranstalter es durch einen Lauf vor der Radstrecke ersetzen: im Sprint ca. 2,5 km (1 Runde), auf der olympischen Distanz ca. 5 km (2 Runden à ca. 2,5 km); der abschließende Lauf bleibt gleich, in der Staffel läuft die für das Schwimmen gemeldete Person',
    ) },
    onSite,
  ] as RuleFact[],
  sprint: own(ruleFacts.sprint),
  olimpijka: own(ruleFacts.olimpijka),
  'sztafeta-sprint': own(ruleFacts['sztafeta-sprint']),
  'sztafeta-olimpijska': own(ruleFacts['sztafeta-olimpijska']),
  // Tylko regulamin sztafety olimpijskiej (cz. IV pkt 10); regulamin sztafety sprint o tym nie mówi.
  relayTransfer: t('W sztafecie olimpijskiej opłaty startowej nie można przenieść na inną drużynę.', 'In der olympischen Staffel kann die Startgebühr nicht auf ein anderes Team übertragen werden.'),
  // Wiek i roczniki są w tabeli kategorii, zgoda opiekuna w wierszu dla rodzica — bez powtarzania warunków udziału.
  dzieci: ruleFacts.dzieci.filter(fact => fact.label.pl !== label.entry.pl),
}
