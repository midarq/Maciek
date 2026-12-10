import type { Localized } from './data'

const t = (pl: string, de: string): Localized => ({ pl, de })

export interface RuleFact { label: Localized; value: Localized }

// Najważniejsze ustalenia przepisane z regulaminów 2027 (PDF przekazane
// 8.12.2026, public/assets/pdf/regulaminy-2027/). Klucze to id z ruleDocuments.
// Godzin startów i biura celowo tu nie ma: regulaminy podają godziny z 2026 r.,
// sprzeczne z programem weekendu — opis przy ruleDocuments w details.ts.
// Regulamin biegu nie podaje limitu czasu, a regulaminy triathlonu nie wymieniają
// kategorii „Mój pierwszy triathlon” — obie sprawy czekają na organizatora.
const label = {
  limits: t('Limity czasu', 'Zeitlimits'),
  entry: t('Warunki udziału', 'Teilnahme'),
  classification: t('Klasyfikacja', 'Wertung'),
  capacity: t('Limit miejsc', 'Teilnehmerlimit'),
  fee: t('Opłata startowa', 'Startgebühr'),
  deadline: t('Zapisy i płatności', 'Anmeldung und Zahlung'),
  discount: t('Rabat', 'Rabatt'),
  refund: t('Rezygnacja', 'Rücktritt'),
}

const triathlonDeadline = t('do 6 czerwca 2027, godz. 23:59, lub do wyczerpania limitu miejsc', 'bis 6. Juni 2027, 23:59 Uhr, oder bis das Teilnehmerlimit erreicht ist')
const triathlonRefund = t('zwrot 50% opłaty przy rezygnacji do 31 stycznia 2027, 25% do 31 marca 2027, później bez zwrotu', 'Erstattung von 50 % der Gebühr bei Rücktritt bis 31. Januar 2027, von 25 % bis 31. März 2027, danach keine Erstattung')
const sprintLimits = t('pływanie 20 min · pływanie i rower 1 h 10 min', 'Schwimmen 20 Min. · Schwimmen und Rad 1 Std. 10 Min.')
// Całość: 4 h od startu według harmonogramu niedzieli z 10.12.2026 (nowszy
// dokument); regulaminy w PDF nadal podają 4 h 15 min i czekają na podmianę.
const olympicLimits = t('pływanie 45 min · pływanie i rower 2 h 45 min · całość 4 h', 'Schwimmen 45 Min. · Schwimmen und Rad 2 Std. 45 Min. · gesamt 4 Std.')
const relayEntry = t('ukończone 16 lat w dniu zawodów; osoba niepełnoletnia startuje za pisemną zgodą opiekuna prawnego', 'vollendetes 16. Lebensjahr am Wettkampftag; Minderjährige starten mit schriftlicher Einwilligung der erziehungsberechtigten Person')
const relayCapacity = t('20 sztafet (60 osób); jeden pakiet obejmuje trzyosobową drużynę', '20 Staffeln (60 Personen); ein Paket gilt für ein Dreierteam')
const fee = (pl: string, de: string) => ({ label: label.fee, value: t(pl, de) })

export const ruleFacts: Record<string, RuleFact[]> = {
  sprint: [
    { label: label.limits, value: t(`${sprintLimits.pl} · całość 1 h 40 min`, `${sprintLimits.de} · gesamt 1 Std. 40 Min.`) },
    { label: label.entry, value: t('najmłodsza kategoria K1/M1: 15–17 lat; osoba niepełnoletnia startuje za pisemną zgodą opiekuna prawnego', 'jüngste Altersklasse K1/M1: 15–17 Jahre; Minderjährige starten mit schriftlicher Einwilligung der erziehungsberechtigten Person') },
    { label: label.capacity, value: t('220 zawodników', '220 Teilnehmende') },
    fee('219 zł (opłacone pakiety 1–40) · 249 zł (41–140) · 279 zł (141–220)', '219 zł (bezahlte Startplätze 1–40) · 249 zł (41–140) · 279 zł (141–220)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
  ],
  olimpijka: [
    { label: label.limits, value: olympicLimits },
    { label: label.entry, value: t('ukończone 18 lat w dniu zawodów', 'vollendetes 18. Lebensjahr am Wettkampftag') },
    { label: label.capacity, value: t('220 zawodników', '220 Teilnehmende') },
    fee('259 zł (opłacone pakiety 1–40) · 299 zł (41–140) · 339 zł (141–220)', '259 zł (bezahlte Startplätze 1–40) · 299 zł (41–140) · 339 zł (141–220)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
  ],
  'sztafeta-sprint': [
    { label: label.limits, value: t(`${sprintLimits.pl} · całość 1 h 50 min`, `${sprintLimits.de} · gesamt 1 Std. 50 Min.`) },
    { label: label.entry, value: relayEntry },
    { label: label.classification, value: t('drużyn oraz dodatkowo sztafet firmowych', 'Teamwertung und zusätzlich Firmenstaffeln') },
    { label: label.capacity, value: relayCapacity },
    fee('za drużynę: 349 zł (opłacone pakiety 1–5) · 389 zł (6–15) · 429 zł (16–20)', 'pro Team: 349 zł (bezahlte Pakete 1–5) · 389 zł (6–15) · 429 zł (16–20)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: triathlonRefund },
  ],
  'sztafeta-olimpijska': [
    { label: label.limits, value: olympicLimits },
    { label: label.entry, value: relayEntry },
    { label: label.classification, value: t('tylko drużyn', 'nur Teamwertung') },
    { label: label.capacity, value: relayCapacity },
    fee('za drużynę: 389 zł (opłacone pakiety 1–5) · 429 zł (6–15) · 469 zł (16–20)', 'pro Team: 389 zł (bezahlte Pakete 1–5) · 429 zł (6–15) · 469 zł (16–20)'),
    { label: label.deadline, value: triathlonDeadline },
    { label: label.refund, value: t(`${triathlonRefund.pl}; opłaty nie można przenieść na inną drużynę`, `${triathlonRefund.de}; die Gebühr kann nicht auf ein anderes Team übertragen werden`) },
  ],
  'open-water': [
    { label: label.limits, value: t('1000 m — 40 min · 3000 m — 2 h 15 min', '1000 m — 40 Min. · 3000 m — 2 Std. 15 Min.') },
    { label: label.entry, value: t('osoby pełnoletnie', 'nur Volljährige') },
    { label: label.classification, value: t('OW — wyłącznie w stroju tekstylnym, TRI — w piance; na 1000 m także kategorie wiekowe', 'OW — nur in textiler Schwimmbekleidung, TRI — im Neoprenanzug; über 1000 m zusätzlich Altersklassen') },
    { label: label.capacity, value: t('1000 m — 100 pakietów · 3000 m — 120 pakietów', '1000 m — 100 Startplätze · 3000 m — 120 Startplätze') },
    { label: t('Opłata startowa 1000 m', 'Startgebühr 1000 m'), value: t('69 zł (opłacone pakiety 1–20) · 89 zł (21–60) · 109 zł (61–100)', '69 zł (bezahlte Startplätze 1–20) · 89 zł (21–60) · 109 zł (61–100)') },
    { label: t('Opłata startowa 3000 m', 'Startgebühr 3000 m'), value: t('89 zł (opłacone pakiety 1–20) · 119 zł (21–70) · 139 zł (71–120)', '89 zł (bezahlte Startplätze 1–20) · 119 zł (21–70) · 139 zł (71–120)') },
    { label: label.discount, value: t('30% na każdy pakiet Open Water przy opłaconym starcie w Triathlonie Lipiany 2027 lub Biegu nad Wądołem 2027; bez takiego startu 30% na drugi dystans Open Water; rabaty się nie sumują', '30 % auf jedes Open-Water-Paket bei bezahltem Start beim Triathlon Lipiany 2027 oder beim Lauf am Wądół 2027; ohne solchen Start 30 % auf die zweite Open-Water-Distanz; Rabatte sind nicht kombinierbar') },
    { label: label.deadline, value: t('do 6 czerwca 2027, godz. 23:59, lub do wyczerpania limitu na danym dystansie', 'bis 6. Juni 2027, 23:59 Uhr, oder bis das Limit der jeweiligen Distanz erreicht ist') },
  ],
  bieg: [
    { label: label.entry, value: t('osoby pełnoletnie; roczniki 2011–2013 za zgodą rodzica lub opiekuna, który jest obecny z dowodem osobistym przy weryfikacji w biurze zawodów', 'Volljährige; Jahrgänge 2011–2013 mit Einwilligung eines Elternteils oder einer erziehungsberechtigten Person, die bei der Überprüfung im Wettkampfbüro mit Personalausweis anwesend ist') },
    { label: label.capacity, value: t('220 opłaconych pakietów', '220 bezahlte Startplätze') },
    fee('59 zł (opłacone pakiety 1–40) · 69 zł (41–140) · 79 zł (141–220)', '59 zł (bezahlte Startplätze 1–40) · 69 zł (41–140) · 79 zł (141–220)'),
    { label: label.discount, value: t('30% przy opłaconym starcie w Triathlonie Lipiany 2027; start w Open Water nie zwiększa rabatu', '30 % bei bezahltem Start beim Triathlon Lipiany 2027; ein Open-Water-Start erhöht den Rabatt nicht') },
    { label: label.deadline, value: t('do 6 czerwca 2027, godz. 23:59, lub do wyczerpania limitu; w dniu biegu tylko przy wolnych miejscach', 'bis 6. Juni 2027, 23:59 Uhr, oder bis das Limit erreicht ist; am Lauftag nur bei freien Plätzen') },
    { label: label.refund, value: t('opłata nie podlega zwrotowi', 'die Gebühr wird nicht erstattet') },
  ],
  dzieci: [
    { label: label.capacity, value: t('80 opłaconych pakietów', '80 bezahlte Startplätze') },
    fee('80 zł za zawodnika — jedna stała cena przez cały okres zapisów', '80 zł pro Kind — ein fester Preis während der gesamten Anmeldezeit'),
    { label: label.deadline, value: t('do 9 czerwca 2027, godz. 23:59, lub do wyczerpania limitu', 'bis 9. Juni 2027, 23:59 Uhr, oder bis das Limit erreicht ist') },
  ],
}
