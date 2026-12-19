import { Component, useEffect } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { Footer, Header } from './components'
import { labels, path } from './data'
import type { Locale } from './data'
import { events2027 } from './edition'
import { ContentReviewNotice, Event2027Page, Harmonogram2027, Home2027, Info2027, Partners2027, Rule2027Page, Rules2027 } from './edition-pages'
import { ContactPage, ContentRoute, MissingPage } from './pages'
import { ForPartners2027 } from './partner-page'
import { KidsRuns2027 } from './kids-runs-page'
import { kidsRuns } from './kids-runs'
import { LegalPage } from './legal-page'
import { legalDocuments } from './legal'
import { SiteMotion } from './motion'
import { CookieConsent } from './cookie-consent'
import { trackView } from './tracking'
import { reviewContent, ruleDocuments } from './details'

class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error(error, info.componentStack) }
  render() { return this.state.failed ? <div className="shell error-page"><h1>Nie udało się wczytać strony</h1><button className="button" onClick={() => window.location.reload()}>Odśwież stronę</button></div> : this.props.children }
}
// Dawne adresy → aktualne podstrony (cel może mieć ?filtr i #kotwicę). Te same przekierowania
// (z kodem 301) ma serwer w public/.htaccess.
const redirects: Record<string, string> = {
  triathlon: 'zawody/triathlon-lipiany', 'open-water': 'zawody/open-water', bieg: 'zawody/bieg-nad-wadolem',
  'triathlon-dzieci': 'zawody/triathlon-lipiany#dzieci', 'triathlon-dzieci-i-mlodzikow': 'zawody/triathlon-lipiany#dzieci',
  trasy: 'zawody/triathlon-lipiany', 'plan-sytuacyjny': 'zawody/triathlon-lipiany',
  'opis-imprezy': 'zawody/triathlon-lipiany', 'pakiet-startowy': 'informacje#pakiety', dojazd: 'informacje#dojazd',
  'dane-konta': '#zawody',
  regulaminy: 'zawody/regulaminy', 'regulaminy-puchar': 'zawody/regulaminy', 'bieg-nad-wadolem': 'zawody/bieg-nad-wadolem', 'open-water-13-czerwca-2026': 'zawody/open-water',
  'biegi-dzieci': kidsRuns.slug,
  // Do grudnia 2026: cztery strony programu i osobne strony dla zawodnika, kibica i regulaminów.
  program: 'harmonogram', 'program/triathlon-lipiany': 'harmonogram?zawody=triathlon-lipiany', 'program/open-water': 'harmonogram?zawody=open-water', 'program/bieg-nad-wadolem': 'harmonogram?zawody=bieg-nad-wadolem',
  'dla-zawodnika': 'informacje', 'dla-kibica': 'informacje#kibice',
  // Grudzień 2026: przegląd zawodów to karty na stronie głównej; „Zawody” w menu to lista stron zawodów.
  zawody: '#zawody',
  // Zapisy są przyciskami na kartach zawodów na stronie głównej (osobna strona zapisów usunięta 19.12.2026).
  zapisy: '#zawody',
}
export default function App() {
  const location = useLocation()
  const parts = location.pathname.replace(/\/index\.html$/, '/').split('/').filter(Boolean)
  const lang: Locale = parts[0] === 'de' ? 'de' : 'pl'
  const slug = (lang === 'de' ? parts.slice(1) : parts).join('/')
  const event = events2027.find(event => event.id !== 'dzieci' && event.slug === slug)
  const ruleDocument = ruleDocuments.find(document => slug === `regulaminy/${document.id}`)
  const legacyRule = slug === 'regulaminy' ? ruleDocuments.find(document => location.hash === `#${document.id}`) : undefined
  const legalDocument = legalDocuments.find(document => document.slug === slug)
  useEffect(() => {
    document.documentElement.lang = lang
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
    else {
      let attempts = 0
      const timer = window.setInterval(() => {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
        if (target) { target.scrollIntoView({ behavior: 'instant' }); clearInterval(timer) }
        if (++attempts > 40) clearInterval(timer)
      }, 50)
      return () => clearInterval(timer)
    }
  }, [location.pathname, location.hash, lang])
  useEffect(() => trackView(location.pathname), [location.pathname])
  let page: ReactNode
  // Stary adres regulaminu z kotwicą (#sprint itd.) w podglądzie roboczym prowadzi do projektu.
  if (legacyRule && reviewContent && !legacyRule.url) page = <Navigate to={`${lang === 'de' ? '/de' : ''}/regulaminy/${legacyRule.id}/`} replace />
  else if (redirects[slug]) {
    const [target, hash] = redirects[slug].split('#')
    const [pathname, query] = target.split('?')
    page = <Navigate to={path(lang, pathname) + (query ? `?${query}` : '') + (hash ? `#${hash}` : location.hash)} replace />
  } else if (!slug) page = <Home2027 lang={lang} />
  else if (event) page = <Event2027Page lang={lang} event={event} />
  else if (slug === 'harmonogram') page = <Harmonogram2027 lang={lang} />
  else if (slug === 'zawody/regulaminy') page = <Rules2027 lang={lang} />
  else if (slug === 'informacje') page = <Info2027 lang={lang} />
  else if (slug === 'dla-partnerow') page = <ForPartners2027 lang={lang} />
  else if (slug === kidsRuns.slug) page = <KidsRuns2027 lang={lang} />
  // Przed wzorcem starych adresów (łapie on wszystko, co zaczyna się od „regulamin”).
  else if (legalDocument) page = <LegalPage lang={lang} document={legalDocument} />
  // Gotowy regulamin (PDF) zastępuje roboczy szablon; stary adres prowadzi do wykazu.
  else if (ruleDocument?.url) page = <Navigate to={`${path(lang, 'zawody/regulaminy')}#rules-${ruleDocument.event}`} replace />
  else if (ruleDocument && reviewContent) page = <Rule2027Page lang={lang} document={ruleDocument} />
  else if (slug === 'partnerzy') page = <Partners2027 lang={lang} />
  else if (slug === 'kontakt') page = <ContactPage lang={lang} />
  else if (/^(?:2026\/|category\/|portfolio\/|pl\/|opis-imprezy|regulamin|formularz|rejestracja|blog-home-page|search-results-page|triathlon-lipiany-2024)/.test(slug)) page = <ContentRoute lang={lang} />
  else page = <MissingPage lang={lang} />
  return <><a className="skip-link" href="#main">{labels[lang].skip}</a><CookieConsent lang={lang} /><Header lang={lang} slug={slug} /><main id="main" className={slug ? `subpage${ruleDocument ? ' subpage--document' : ''}` : undefined} tabIndex={-1}><ContentReviewNotice lang={lang} /><PageBoundary key={`${lang}/${slug}`}>{page}</PageBoundary></main><Footer lang={lang} /><SiteMotion pageKey={location.pathname} /></>
}
