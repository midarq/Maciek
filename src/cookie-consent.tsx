import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { path } from './data'
import type { Locale } from './data'
import { say } from './edition'
import { applyConsent, installSignupTracking, readConsent, saveConsent, tracking, trackingActive } from './tracking'

const reopenEvent = 'tl-zgody'
export const openCookieSettings = () => window.dispatchEvent(new Event(reopenEvent))

// Przycisk w stopce: zmiana lub wycofanie zgody w każdej chwili.
export function CookieSettingsButton({ lang }: { lang: Locale }) {
  const [active, setActive] = useState(false)
  useEffect(() => setActive(trackingActive()), [])
  return active ? <button type="button" className="footer__cookies" onClick={openCookieSettings}>{say(lang, 'Ustawienia cookies', 'Cookie-Einstellungen')}</button> : null
}

// Baner zgód. „Odrzucam” jest tak samo widoczny jak „Akceptuję”; bez decyzji nic się nie ładuje.
export function CookieConsent({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(false)
  const [statistics, setStatistics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  useEffect(() => {
    if (!trackingActive()) return
    installSignupTracking()
    const consent = readConsent()
    if (consent) applyConsent(consent)
    else setOpen(true)
    const reopen = () => {
      const current = readConsent()
      setStatistics(Boolean(current?.statistics))
      setMarketing(Boolean(current?.marketing))
      setDetails(true)
      setOpen(true)
    }
    window.addEventListener(reopenEvent, reopen)
    return () => window.removeEventListener(reopenEvent, reopen)
  }, [])
  if (!open) return null
  const decide = (allowStatistics: boolean, allowMarketing: boolean) => { setOpen(false); saveConsent(allowStatistics, allowMarketing) }
  const purposes = [
    tracking.ga4 && say(lang, 'statystyk odwiedzin (Google Analytics)', 'Besucherstatistiken (Google Analytics)'),
    tracking.metaPixel && say(lang, 'reklam wydarzenia na Facebooku i Instagramie (piksel Meta)', 'Werbung für die Veranstaltung auf Facebook und Instagram (Meta-Pixel)'),
  ].filter(Boolean).join(say(lang, ' i ', ' und '))
  return <section className="cookie-consent" role="dialog" aria-modal="false" aria-labelledby="cookie-consent-title" aria-describedby="cookie-consent-text">
    <div className="cookie-consent__inner">
      <h2 id="cookie-consent-title">{say(lang, 'Pliki cookies', 'Cookies')}</h2>
      <p id="cookie-consent-text">
        {say(lang, `Za Twoją zgodą użyjemy plików cookies do ${purposes}. Bez zgody strona działa tak samo. Zgodę możesz zmienić w każdej chwili w stopce („Ustawienia cookies”).`, `Mit deiner Einwilligung verwenden wir Cookies für ${purposes}. Ohne Einwilligung funktioniert die Website genauso. Du kannst deine Wahl jederzeit in der Fußzeile ändern („Cookie-Einstellungen“).`)}
        {' '}<Link to={`${path(lang, 'polityka-prywatnosci')}#cookies`} onClick={() => setDetails(true)}>{say(lang, 'Szczegóły w Polityce prywatności', 'Details in der Datenschutzerklärung')}</Link>
      </p>
      {details && <fieldset className="cookie-consent__options">
        <legend className="sr-only">{say(lang, 'Wybierz rodzaje plików cookies', 'Cookie-Arten auswählen')}</legend>
        <label><input type="checkbox" checked disabled /><span><strong>{say(lang, 'Niezbędne', 'Notwendig')}</strong> {say(lang, 'Zapamiętanie Twojego wyboru. Zawsze włączone.', 'Speichert deine Auswahl. Immer aktiv.')}</span></label>
        {tracking.ga4 && <label><input type="checkbox" checked={statistics} onChange={event => setStatistics(event.target.checked)} /><span><strong>{say(lang, 'Statystyka', 'Statistik')}</strong> {say(lang, 'Google Analytics: liczba odwiedzin, czytane podstrony, źródła wejść i kliknięcia „Zapisz się”.', 'Google Analytics: Besuche, gelesene Seiten, Herkunft der Besuche und Klicks auf „Anmelden“.')}</span></label>}
        {tracking.metaPixel && <label><input type="checkbox" checked={marketing} onChange={event => setMarketing(event.target.checked)} /><span><strong>{say(lang, 'Marketing', 'Marketing')}</strong> {say(lang, 'Piksel Meta: skuteczność reklam na Facebooku i Instagramie oraz reklamy dla osób, które odwiedziły stronę.', 'Meta-Pixel: Wirksamkeit von Anzeigen auf Facebook und Instagram sowie Anzeigen für Besucher der Website.')}</span></label>}
      </fieldset>}
      <div className="cookie-consent__actions">
        {details && <button type="button" className="button" onClick={() => decide(statistics, marketing)}>{say(lang, 'Zapisz wybór', 'Auswahl speichern')}</button>}
        <button type="button" className={details ? 'button button--outline-light' : 'button'} onClick={() => decide(true, true)}>{say(lang, 'Akceptuję wszystkie', 'Alle akzeptieren')}</button>
        <button type="button" className="button button--outline-light" onClick={() => decide(false, false)}>{say(lang, 'Odrzucam', 'Ablehnen')}</button>
        {!details && <button type="button" className="cookie-consent__more" onClick={() => setDetails(true)}>{say(lang, 'Ustawienia', 'Einstellungen')}</button>}
      </div>
    </div>
  </section>
}
