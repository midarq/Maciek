// Metadane podstron: tytuły i opisy dla wyszukiwarek, podglądy linków
// (Open Graph — Messenger, Facebook, WhatsApp; karty X/Twitter) i dane
// strukturalne schema.org. Z tego pliku korzysta build (prerender.mjs: osobny
// plik HTML z pełnym <head> dla każdej podstrony i mapa strony) oraz aplikacja
// w przeglądarce (PageMeta przy przechodzeniu między podstronami).
// Nowa podstrona musi mieć tu wpis — bez niego serwer zwróci dla niej 404.
// Tytuły: do 65 znaków, opisy: 50–165 znaków (sprawdza to prerender.mjs).
import { contact, labels } from './data'
import type { Locale, Localized } from './data'
import { places } from './details'
import { edition } from './edition'
import { srcSet } from './images'
import { kidsRuns } from './kids-runs'

const t = (pl: string, de: string): Localized => ({ pl, de })

export const siteName = 'Triathlon Lipiany'
export const productionUrl = 'https://triathlon-lipiany.pl'
const organizerName = labels.pl.organizer
const [saturday, sunday] = edition.days.map(day => day.date)

export interface ShareImage { path: string; width: number; height: number; type: string; alt: Localized }
// Podglądy linków: 1200×630 px (proporcje 1,91:1 wymagane przez Facebooka i Messengera).
// Bez zdjęć dzieci — zgoda na dalszą publikację ich wizerunku nie jest jeszcze potwierdzona.
const shareImage = (file: string, alt: Localized): ShareImage => ({ path: `/assets/img/og/${file}`, width: 1200, height: 630, type: 'image/jpeg', alt })
const images = {
  start: shareImage('og-start.jpg', t('Pływak, kolarz i biegacz — trzy dyscypliny triathlonu', 'Schwimmer, Radfahrer und Läufer — die drei Disziplinen des Triathlons')),
  triathlon: shareImage('og-triathlon.jpg', t('Triathloniści podczas biegu, jazdy na rowerze i pływania', 'Triathleten beim Laufen, Radfahren und Schwimmen')),
  openWater: shareImage('og-open-water.jpg', t('Zawodniczka płynąca na wodach otwartych', 'Schwimmerin im Freiwasser')),
  run: shareImage('og-bieg.jpg', t('Biegacz w sportowych okularach, ochlapany wodą', 'Läufer mit Sportbrille, mit Wasser bespritzt')),
}

type EventKey = 'triathlon' | 'open-water' | 'bieg' | 'biegi-dzieci'
interface PageSeo {
  slug: string
  name: Localized // nazwa w ścieżce nawigacji (BreadcrumbList)
  parent?: string
  title: Localized
  description: Localized
  image: ShareImage
  events?: EventKey[]
}

const weekend = edition.weekend
const pages: PageSeo[] = [
  { slug: '', name: t(labels.pl.home, labels.de.home), image: images.start, events: ['triathlon', 'open-water', 'bieg', 'biegi-dzieci'],
    title: t(`Triathlon Lipiany 2027 — sportowy weekend ${weekend.pl.replace(' 2027', '')}`, `Triathlon Lipiany 2027 — Sportwochenende am ${weekend.de.replace(' 2027', '')}`),
    description: t(
      `Triathlon Lipiany, Wądół Open Water i Bieg nad Wądołem: ${weekend.pl} nad jeziorem Wądół w Lipianach. Sprint, olimpijka, sztafety, pływanie i biegi dzieci.`,
      `Triathlon Lipiany, Wądół Open Water und Lauf am Wądół: ${weekend.de} am Wądół-See in Lipiany (Polen). Sprint, olympische Distanz, Staffeln und Kinderläufe.`) },
  { slug: 'zawody/triathlon-lipiany', name: t('Triathlon Lipiany', 'Triathlon Lipiany'), image: images.triathlon, events: ['triathlon'],
    title: t('Triathlon Lipiany 2027 — Sprint, olimpijka i sztafety', 'Triathlon Lipiany 2027 — Sprint, olympische Distanz, Staffeln'),
    description: t(
      'Niedziela 13 czerwca 2027 nad jeziorem Wądół w Lipianach: Sprint 400 m / 18 km / 4 km, olimpijka 1500 m / 40 km / 10 km, sztafety i triathlon dzieci.',
      'Sonntag, 13. Juni 2027, am Wądół-See in Lipiany: Sprint 400 m / 18 km / 4 km, olympische Distanz 1500 m / 40 km / 10 km, Staffeln und Kindertriathlon.') },
  { slug: 'zawody/open-water', name: t('Wądół Open Water', 'Wądół Open Water'), image: images.openWater, events: ['open-water'],
    title: t('Wądół Open Water 2027 — pływanie 1000 m i 3000 m', 'Wądół Open Water 2027 — Freiwasser 1000 m und 3000 m'),
    description: t(
      'Sobota 12 czerwca 2027: zawody pływackie na wodach otwartych w jeziorze Wądół w Lipianach na dystansach 1000 m i 3000 m. Program, regulamin i zapisy.',
      'Samstag, 12. Juni 2027: Freiwasserschwimmen im Wądół-See in Lipiany über 1000 m und 3000 m. Programm, Reglement und Anmeldung.') },
  { slug: 'zawody/bieg-nad-wadolem', name: t('Bieg nad Wądołem', 'Lauf am Wądół'), image: images.run, events: ['bieg'],
    title: t('Bieg nad Wądołem 2027 — około 8 km w Lipianach', 'Lauf am Wądół 2027 — ca. 8 km in Lipiany'),
    description: t(
      'Sobota 12 czerwca 2027: Bieg nad Wądołem w Lipianach, bieg ku czci Alexa na dystansie około 8 km. Program, regulamin i zapisy.',
      'Samstag, 12. Juni 2027: der Lauf am Wądół in Lipiany zu Ehren von Alex, über etwa 8 km. Programm, Reglement und Anmeldung.') },
  { slug: kidsRuns.slug, name: kidsRuns.name, image: images.start, events: ['biegi-dzieci'],
    title: t('Biegi Dzieci Lipiany 2027 — bezpłatne biegi dla dzieci', 'Kinderläufe Lipiany 2027 — kostenlose Läufe für Kinder'),
    description: t(
      'Sobota 12 czerwca 2027: bezpłatne biegi dla dzieci i młodzieży podczas festynu rodzinnego w Lipianach. Medal dla każdego, kto ukończy bieg.',
      'Samstag, 12. Juni 2027: kostenlose Läufe für Kinder und Jugendliche beim Familienfest in Lipiany. Eine Medaille für alle, die das Ziel erreichen.') },
  { slug: 'program', name: t('Program', 'Programm'), image: images.start,
    title: t('Program sportowego weekendu 2027 — Triathlon Lipiany', 'Programm des Sportwochenendes 2027 — Triathlon Lipiany'),
    description: t(
      `Program na ${weekend.pl} w Lipianach. Sobota: Wądół Open Water, Bieg nad Wądołem, biegi dzieci i festyn rodzinny. Niedziela: Triathlon Lipiany.`,
      `Programm für den ${weekend.de} in Lipiany. Samstag: Wądół Open Water, Lauf am Wądół, Kinderläufe und Familienfest. Sonntag: Triathlon Lipiany.`) },
  { slug: 'program/triathlon-lipiany', parent: 'program', name: t('Triathlon Lipiany', 'Triathlon Lipiany'), image: images.triathlon,
    title: t('Program Triathlonu Lipiany 2027 — niedziela 13 czerwca', 'Programm Triathlon Lipiany 2027 — Sonntag, 13. Juni'),
    description: t(
      'Harmonogram niedzieli 13 czerwca 2027: odbiór pakietów, strefa zmian, odprawy, starty dzieci, olimpijki i Sprintu, limity czasu i dekoracje.',
      'Zeitplan für Sonntag, 13. Juni 2027: Startunterlagen, Wechselzone, Besprechungen, Starts der Kinder, der olympischen Distanz und des Sprints, Siegerehrungen.') },
  { slug: 'program/open-water', parent: 'program', name: t('Wądół Open Water', 'Wądół Open Water'), image: images.openWater,
    title: t('Program Wądół Open Water 2027 — sobota 12 czerwca', 'Programm Wądół Open Water 2027 — Samstag, 12. Juni'),
    description: t(
      'Harmonogram soboty 12 czerwca 2027: odbiór pakietów, odprawy i starty na 1000 m i 3000 m, limity czasu i dekoracja Wądół Open Water w Lipianach.',
      'Zeitplan für Samstag, 12. Juni 2027: Startunterlagen, Besprechungen und Starts über 1000 m und 3000 m, Zeitlimits und Siegerehrung in Lipiany.') },
  { slug: 'program/bieg-nad-wadolem', parent: 'program', name: t('Bieg nad Wądołem', 'Lauf am Wądół'), image: images.run,
    title: t('Program Biegu nad Wądołem 2027 — sobota 12 czerwca', 'Programm Lauf am Wądół 2027 — Samstag, 12. Juni'),
    description: t(
      'Harmonogram soboty 12 czerwca 2027: odbiór pakietów, odprawa i wspólna rozgrzewka, start Biegu nad Wądołem w Lipianach, limit czasu i dekoracja.',
      'Zeitplan für Samstag, 12. Juni 2027: Startunterlagen, Besprechung und Aufwärmen, Start des Laufs am Wądół in Lipiany, Zeitlimit und Siegerehrung.') },
  { slug: 'dla-zawodnika', name: t('Dla zawodnika', 'Für Teilnehmer'), image: images.triathlon,
    title: t('Dla zawodnika: informacje przed startem — Triathlon Lipiany', 'Für Teilnehmer: Infos vor dem Start — Triathlon Lipiany'),
    description: t(
      `Przygotuj start w Lipianach ${weekend.pl}: odbiór pakietów w biurze zawodów, godziny startów, dojazd, regulaminy i odpowiedzi na częste pytania.`,
      `Bereite deinen Start in Lipiany am ${weekend.de} vor: Startunterlagen im Wettkampfbüro, Startzeiten, Anreise, Reglements und häufige Fragen.`) },
  { slug: 'dla-kibica', name: t('Dla kibica', 'Für Zuschauer'), image: images.start,
    title: t('Dla kibica — sportowy weekend w Lipianach 2027', 'Für Zuschauer — Sportwochenende in Lipiany 2027'),
    description: t(
      `Kibicuj zawodnikom podczas sportowego weekendu w Lipianach ${weekend.pl}: najważniejsze starty, festyn rodzinny w sobotę i bezpłatne biegi dzieci.`,
      `Feuere die Athleten beim Sportwochenende in Lipiany am ${weekend.de} an: die wichtigsten Starts, Familienfest am Samstag und kostenlose Kinderläufe.`) },
  { slug: 'dla-partnerow', name: t('Dla partnerów', 'Für Partner'), image: images.start,
    title: t('Dla partnerów — współpraca z Triathlonem Lipiany 2027', 'Für Partner — Zusammenarbeit mit dem Triathlon Lipiany 2027'),
    description: t(
      `Zostań partnerem Triathlonu Lipiany 2027: promocja marki i współpraca przy sportowym weekendzie ${weekend.pl.replace(' 2027', '')} nad jeziorem Wądół w Lipianach.`,
      `Werden Sie Partner des Triathlon Lipiany 2027: Präsentation Ihrer Marke beim Sportwochenende am ${weekend.de.replace(' 2027', '')} am Wądół-See in Lipiany.`) },
  { slug: 'zapisy', name: t(labels.pl.signup, labels.de.signup), image: images.start,
    title: t('Zapisy 2027 — triathlon, Open Water i Bieg nad Wądołem', 'Anmeldung 2027 — Triathlon, Open Water und Lauf am Wądół'),
    description: t(
      `Zapisy na zawody sportowego weekendu w Lipianach ${weekend.pl} prowadzi serwis Foxter. Wybierz triathlon, Wądół Open Water lub Bieg nad Wądołem.`,
      `Die Anmeldung zum Sportwochenende in Lipiany am ${weekend.de} läuft über Foxter. Wähle Triathlon, Wądół Open Water oder den Lauf am Wądół.`) },
  { slug: 'kontakt', name: t(labels.pl.contact, labels.de.contact), image: images.start,
    title: t('Kontakt z organizatorem — Triathlon Lipiany', 'Kontakt zum Veranstalter — Triathlon Lipiany'),
    description: t(
      `Masz pytanie o zawody w Lipianach? Napisz do organizatora, Stowarzyszenia Epidemia Sportu: ${contact.email} lub zadzwoń: ${contact.phone}.`,
      `Fragen zu den Wettkämpfen in Lipiany? Schreibe dem Veranstalter, dem Verein Epidemia Sportu: ${contact.email} oder rufe an: ${contact.phone}.`) },
  { slug: 'regulaminy', name: t(labels.pl.rules, labels.de.rules), image: images.start,
    title: t('Regulaminy 2027 — Triathlon Lipiany', 'Reglements 2027 — Triathlon Lipiany'),
    description: t(
      'Regulaminy zawodów 2027 w PDF: triathlon (Sprint, olimpijka, sztafety, dzieci i młodzież), Wądół Open Water, Bieg nad Wądołem i biegi dzieci.',
      'Die Reglements 2027 als PDF (auf Polnisch): Triathlon (Sprint, olympische Distanz, Staffeln, Kinder), Wądół Open Water, Lauf am Wądół, Kinderläufe.') },
  { slug: 'partnerzy', name: t(labels.pl.partners, labels.de.partners), image: images.start,
    title: t('Partnerzy — Triathlon Lipiany', 'Partner — Triathlon Lipiany'),
    description: edition.partnersConfirmed
      ? t('Partnerzy Triathlonu Lipiany 2027 — firmy i instytucje, które wspierają sportowy weekend nad jeziorem Wądół w Lipianach.',
        'Partner des Triathlon Lipiany 2027 — Unternehmen und Institutionen, die das Sportwochenende am Wądół-See in Lipiany unterstützen.')
      : t('Partnerzy poprzedniej edycji Triathlonu Lipiany — firmy i instytucje wspierające sportowy weekend nad jeziorem Wądół w Lipianach.',
        'Partner der letzten Ausgabe des Triathlon Lipiany — Unternehmen und Institutionen, die das Sportwochenende am Wądół-See unterstützen.') },
  { slug: 'regulamin-serwisu', name: t('Regulamin serwisu', 'Nutzungsbedingungen'), image: images.start,
    title: t('Regulamin serwisu — Triathlon Lipiany', 'Nutzungsbedingungen — Triathlon Lipiany'),
    description: t(
      'Regulamin serwisu triathlon-lipiany.pl: kto prowadzi stronę, co można w niej zrobić, jak działają zapisy na zawody i jak zgłosić reklamację.',
      'Nutzungsbedingungen der Website triathlon-lipiany.pl: Betreiber, Angebot der Website, Anmeldung zu den Wettkämpfen und Beschwerden.') },
  { slug: 'polityka-prywatnosci', name: t('Polityka prywatności', 'Datenschutz'), image: images.start,
    title: t('Polityka prywatności — Triathlon Lipiany', 'Datenschutzerklärung — Triathlon Lipiany'),
    description: t(
      'Jak Stowarzyszenie Epidemia Sportu przetwarza dane osobowe w serwisie triathlon-lipiany.pl i przy organizacji zawodów oraz jakie masz prawa.',
      'Wie der Verein Epidemia Sportu personenbezogene Daten auf triathlon-lipiany.pl und bei der Organisation der Wettkämpfe verarbeitet und welche Rechte du hast.') },
]

const events: Record<EventKey, { name: Localized; date: string; place: Localized; sport: string; slug: string; image: ShareImage; free?: boolean }> = {
  triathlon: { name: t('Triathlon Lipiany 2027', 'Triathlon Lipiany 2027'), date: sunday, place: places.beach, sport: 'Triathlon', slug: 'zawody/triathlon-lipiany', image: images.triathlon },
  'open-water': { name: t('Wądół Open Water 2027', 'Wądół Open Water 2027'), date: saturday, place: places.openWaterStart, sport: 'Open water swimming', slug: 'zawody/open-water', image: images.openWater },
  bieg: { name: t('Bieg nad Wądołem 2027', 'Lauf am Wądół 2027'), date: saturday, place: places.mgok, sport: 'Running', slug: 'zawody/bieg-nad-wadolem', image: images.run },
  'biegi-dzieci': { name: kidsRuns.fullName, date: saturday, place: places.mgok, sport: 'Running', slug: kidsRuns.slug, image: images.start, free: true },
}

export const pathFor = (lang: Locale, slug: string) => `${lang === 'de' ? '/de/' : '/'}${slug ? `${slug}/` : ''}`
const ogLocale = (lang: Locale) => lang === 'de' ? 'de_DE' : 'pl_PL'

export interface SeoEntry {
  lang: Locale
  path: string
  alternates: Record<Locale, string>
  title: string
  description: string
  image: ShareImage
  jsonLd: (site: string) => object
}

function entry(page: PageSeo, lang: Locale): SeoEntry {
  return {
    lang,
    path: pathFor(lang, page.slug),
    alternates: { pl: pathFor('pl', page.slug), de: pathFor('de', page.slug) },
    title: page.title[lang],
    description: page.description[lang],
    image: page.image,
    jsonLd: site => structuredData(page, lang, site),
  }
}

/** Metadane dla adresu (np. „/de/zawody/open-water/”) albo null dla nieznanej strony. */
export function seoFor(pathname: string): SeoEntry | null {
  const parts = pathname.replace(/\/index\.html$/, '/').split('/').filter(Boolean)
  const lang: Locale = parts[0] === 'de' ? 'de' : 'pl'
  const slug = (lang === 'de' ? parts.slice(1) : parts).join('/')
  const page = pages.find(item => item.slug === slug)
  return page ? entry(page, lang) : null
}

/** Wszystkie podstrony w obu językach — z tej listy powstają pliki HTML i mapa strony. */
export const seoEntries = (): SeoEntry[] => pages.flatMap(page => [entry(page, 'pl'), entry(page, 'de')])

function placeNode(place: Localized, lang: Locale) {
  // Format miejsc w details.ts: „nazwa, ulica, miejscowość”.
  const parts = place[lang].split(', ')
  const locality = parts.pop()
  const street = parts.pop()
  return { '@type': 'Place', name: parts.join(', '), address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: locality, addressRegion: 'zachodniopomorskie', addressCountry: 'PL' } }
}

function structuredData(page: PageSeo, lang: Locale, site: string) {
  const url = (path: string) => `${site}${path}`
  const organizer = { '@type': 'SportsOrganization', '@id': `${site}/#organizer`, name: organizerName, url: url('/'), email: contact.email, telephone: contact.phone, logo: url('/assets/img/icon-512.png') }
  const nodes: object[] = []
  if (!page.slug) {
    nodes.push({ '@type': 'WebSite', '@id': `${site}/#website`, url: url(pathFor(lang, '')), name: siteName, inLanguage: lang === 'de' ? 'de-DE' : 'pl-PL', publisher: { '@id': organizer['@id'] } }, organizer)
  } else {
    const parent = page.parent ? pages.find(item => item.slug === page.parent) : undefined
    const trail = [pages[0], ...(parent ? [parent] : []), page]
    nodes.push({ '@type': 'BreadcrumbList', itemListElement: trail.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name[lang], item: url(pathFor(lang, item.slug)) })) })
  }
  for (const key of page.events || []) {
    const event = events[key]
    const eventPage = pages.find(item => item.slug === event.slug)!
    nodes.push({
      '@type': 'SportsEvent',
      name: event.name[lang],
      description: eventPage.description[lang],
      url: url(pathFor(lang, event.slug)),
      image: [url(event.image.path)],
      startDate: event.date,
      endDate: event.date,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      sport: event.sport,
      location: placeNode(event.place, lang),
      organizer: page.slug ? { '@type': 'SportsOrganization', name: organizerName, url: url('/') } : { '@id': organizer['@id'] },
      ...(event.free ? { isAccessibleForFree: true } : {}),
    })
  }
  return { '@context': 'https://schema.org', '@graph': nodes }
}

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Zdjęcie w nagłówku strony głównej to największy element pierwszego ekranu.
// Bez tego przeglądarka zaczyna je pobierać dopiero po wczytaniu i uruchomieniu
// skryptu strony. srcset i sizes muszą być takie same jak w Home2027
// (edition-pages.tsx), inaczej przeglądarka pobierze zdjęcie drugi raz.
const heroPreload = (seo: SeoEntry) => seo.path !== pathFor(seo.lang, '') ? [] : [
  [edition.heroMobileImage, '(max-width: 767px)'],
  [edition.heroImage, '(min-width: 768px)'],
].map(([image, media]) => `<link rel="preload" as="image" imagesrcset="${srcSet(image)}" imagesizes="100vw" media="${media}" fetchpriority="high" />`)

/** Znaczniki <head> jednej podstrony (między <!-- seo:start --> a <!-- seo:end --> w index.html). */
export function headHtml(seo: SeoEntry, site: string) {
  const url = (path: string) => `${site}${path}`
  const other: Locale = seo.lang === 'pl' ? 'de' : 'pl'
  const image = url(seo.image.path)
  const meta = (attr: 'name' | 'property', key: string, value: string) => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', 'index, follow, max-image-preview:large'),
    ...heroPreload(seo),
    `<link rel="canonical" href="${url(seo.path)}" />`,
    `<link rel="alternate" hreflang="pl" href="${url(seo.alternates.pl)}" />`,
    `<link rel="alternate" hreflang="de" href="${url(seo.alternates.de)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url(seo.alternates.pl)}" />`,
    meta('property', 'og:site_name', siteName),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', ogLocale(seo.lang)),
    meta('property', 'og:locale:alternate', ogLocale(other)),
    meta('property', 'og:url', url(seo.path)),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:secure_url', image),
    meta('property', 'og:image:type', seo.image.type),
    meta('property', 'og:image:width', String(seo.image.width)),
    meta('property', 'og:image:height', String(seo.image.height)),
    meta('property', 'og:image:alt', seo.image.alt[seo.lang]),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', seo.image.alt[seo.lang]),
    `<script type="application/ld+json" id="structured-data">${JSON.stringify(seo.jsonLd(site)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

/** <head> strony 404: bez adresu kanonicznego i z zakazem indeksowania. */
export const notFoundHeadHtml = () => [
  `<title>${escapeHtml(`${labels.pl.notFound} — ${siteName}`)}</title>`,
  `<meta name="robots" content="noindex" />`,
].join('\n    ')

/** Mapa strony z wersjami językowymi (hreflang) każdej podstrony. */
export function sitemapXml(site: string) {
  const urls = seoEntries().map(seo => [
    '  <url>',
    `    <loc>${site}${seo.path}</loc>`,
    `    <xhtml:link rel="alternate" hreflang="pl" href="${site}${seo.alternates.pl}" />`,
    `    <xhtml:link rel="alternate" hreflang="de" href="${site}${seo.alternates.de}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${seo.alternates.pl}" />`,
    '  </url>',
  ].join('\n'))
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}
