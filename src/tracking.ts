// Statystyki odwiedzin (Google Analytics 4) i piksel Meta.
// Oba narzędzia ładują się dopiero po zgodzie z banera (src/cookie-consent.tsx)
// i tylko na triathlon-lipiany.pl. Bez identyfikatorów (null) strona nie pokazuje
// banera, nie zapisuje cookies, a polityka prywatności mówi, że ich nie używa.
export const tracking = {
  // Identyfikator pomiaru GA4 („G-…”): Administracja → Strumienie danych → strona.
  ga4: 'G-RVR1M1DE6W' as string | null,
  // Identyfikator piksela Meta (same cyfry): Menedżer zdarzeń → źródło danych → Ustawienia.
  metaPixel: '1715190336881143' as string | null,
  // Dzień uruchomienia (RRRR-MM-DD): od niego obowiązuje polityka prywatności z opisem cookies.
  since: '2026-12-19' as string | null,
}
export const trackingEnabled = Boolean(tracking.ga4 || tracking.metaPixel)

export interface Consent { statistics: boolean; marketing: boolean; date: string; version: string }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: Fbq
    _fbq?: Fbq
  }
}
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[]; push: Fbq; loaded: boolean; version: string }

const storageKey = 'tl-zgody'
// Nowa usługa = nowa wersja: wcześniejsza zgoda jej nie obejmuje, więc baner pyta ponownie.
const version = `1${tracking.ga4 ? 's' : ''}${tracking.metaPixel ? 'm' : ''}`
const maxAge = 365 * 24 * 3600 * 1000
const productionHost = 'triathlon-lipiany.pl'
const loaded = { ga: false, meta: false }
let memory: Consent | null = null

// Poza oficjalną domeną (podgląd, GitHub Pages, komputer wykonawcy) nic się nie ładuje,
// żeby testy nie trafiały do statystyk. Test lokalny: localStorage „tl-test-zgody” = „1”.
export function trackingActive() {
  if (!trackingEnabled || typeof window === 'undefined') return false
  if (window.location.hostname === productionHost) return true
  try { return localStorage.getItem('tl-test-zgody') === '1' } catch { return false }
}

export function readConsent(): Consent | null {
  let value = memory
  try { value = JSON.parse(localStorage.getItem(storageKey) || 'null') as Consent | null } catch { /* zostaje wybór z pamięci karty */ }
  if (!value || value.version !== version || !(Date.now() - Date.parse(value.date) < maxAge)) return null
  return value
}

export function saveConsent(statistics: boolean, marketing: boolean) {
  const consent: Consent = { statistics: statistics && Boolean(tracking.ga4), marketing: marketing && Boolean(tracking.metaPixel), date: new Date().toISOString(), version }
  memory = consent
  try { localStorage.setItem(storageKey, JSON.stringify(consent)) } catch { /* tryb prywatny: wybór obowiązuje do zamknięcia karty */ }
  // Wczytanego skryptu nie da się wyłączyć: po cofnięciu zgody usuwamy jego cookies i przeładowujemy stronę.
  if ((loaded.ga && !consent.statistics) || (loaded.meta && !consent.marketing)) {
    removeTrackingCookies()
    window.location.reload()
    return
  }
  applyConsent(consent)
}

export function applyConsent(consent: Consent | null) {
  if (!consent || !trackingActive()) return
  if (consent.statistics && tracking.ga4 && !loaded.ga) loadGoogleAnalytics(tracking.ga4)
  if (consent.marketing && tracking.metaPixel && !loaded.meta) loadMetaPixel(tracking.metaPixel)
}

function removeTrackingCookies() {
  const host = window.location.hostname
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim()
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) continue
    for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
  }
}

function addScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function loadGoogleAnalytics(id: string) {
  loaded.ga = true
  window.dataLayer = window.dataLayer || []
  // gtag.js wymaga obiektu arguments, nie zwykłej tablicy.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  // Tylko statystyka: bez reklam Google, bez sygnałów Google (łączenia z kontami Google).
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  window.gtag('js', new Date())
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })
  addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`)
}

function loadMetaPixel(id: string) {
  loaded.meta = true
  if (!window.fbq) {
    // Odpowiednik oficjalnego fragmentu kodu Meta: kolejka wywołań do czasu wczytania fbevents.js.
    const fbq = function () {
      // eslint-disable-next-line prefer-rest-params
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments as unknown as unknown[])
      // eslint-disable-next-line prefer-rest-params
      else fbq.queue.push(arguments)
    } as Fbq
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    window.fbq = fbq
    if (!window._fbq) window._fbq = fbq
    addScript('https://connect.facebook.net/en_US/fbevents.js')
  }
  // Bez automatycznego wykrywania przycisków i formularzy: zdarzenia wysyłamy sami.
  window.fbq('set', 'autoConfig', false, id)
  window.fbq('init', id)
  // PageView kolejnych podstron piksel liczy sam (zmiany adresu w przeglądarce).
  window.fbq('track', 'PageView')
  trackView(window.location.pathname)
}

const eventPages: Record<string, string> = {
  'zawody/triathlon-lipiany': 'triathlon', 'zawody/open-water': 'open-water',
  'zawody/bieg-nad-wadolem': 'bieg', 'zawody/biegi-dzieci': 'biegi-dzieci',
}
const foxterEvents: Record<string, string> = {
  'triathlon-lipiany-2027': 'triathlon', 'wado-open-water-2027': 'open-water', 'bieg-nad-wadolem-2027': 'bieg',
}

// Strona zawodów (PL i DE): zainteresowanie konkretnymi zawodami w Meta (np. do grup odbiorców reklam).
let lastView = ''
export function trackView(pathname: string) {
  if (!loaded.meta || !window.fbq || pathname === lastView) return
  lastView = pathname
  const parts = pathname.split('/').filter(Boolean)
  const name = eventPages[(parts[0] === 'de' ? parts.slice(1) : parts).join('/')]
  if (name) window.fbq('track', 'ViewContent', { content_name: name, content_category: 'zawody' })
}

// Kliknięcie dowolnego linku do Foxtera (przyciski „Zapisz się”, linki w regulaminach):
// GA4 „zapisz_sie” z nazwą zawodów i dystansem, Meta „Lead”. Przycisk może podać zawody
// i dystans w data-zawody / data-dystans; w innym wypadku zawody wynikają z adresu Foxtera.
let clicksInstalled = false
export function installSignupTracking() {
  if (clicksInstalled) return
  clicksInstalled = true
  document.addEventListener('click', event => {
    if (!loaded.ga && !loaded.meta) return
    const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (!link) return
    let url: URL
    try { url = new URL(link.href) } catch { return }
    if (!/(^|\.)foxter-sport\.pl$/.test(url.hostname) || url.pathname.startsWith('/polityka')) return
    const zawody = link.dataset.zawody || foxterEvents[url.pathname.split('/')[1]] || 'inne'
    const dystans = link.dataset.dystans || ''
    // GA4 zbiera zdarzenia przez ok. 5 s i wysyła zaległe przy opuszczaniu strony (fetch keepalive
    // na „pagehide”), więc wystarczy chwila na przetworzenie zdarzenia przed przejściem do Foxtera.
    if (loaded.ga && window.gtag) window.gtag('event', 'zapisz_sie', { zawody, dystans, strona: window.location.pathname, link_url: url.href })
    if (loaded.meta && window.fbq) window.fbq('track', 'Lead', { content_name: zawody, content_category: dystans || zawody })
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (link.target && link.target !== '_self')) return
    event.preventDefault()
    window.setTimeout(() => { window.location.href = link.href }, 300)
  })
}
