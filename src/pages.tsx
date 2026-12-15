import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { contact, labels, loadLegacyRedirects, path } from './data'
import type { Locale } from './data'
import { Icon, Loading, PageIntro, PageMeta } from './components'
import { localUrl } from './urls'

let cachedRedirects: Record<string, string> | null = null
function useLegacyRedirects() {
  const [redirects, setRedirects] = useState(cachedRedirects)
  const [error, setError] = useState<Error | null>(null)
  useEffect(() => {
    let active = true
    loadLegacyRedirects().then(data => { cachedRedirects = data; if (active) setRedirects(data) }).catch(error => { if (active) setError(error as Error) })
    return () => { active = false }
  }, [])
  if (error) throw error
  return redirects
}

export function ContactPage({ lang }: { lang: Locale }) {
  const t = labels[lang]
  const started = useRef(Date.now())
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle')
  const [mailLink, setMailLink] = useState(`mailto:${contact.email}`)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.set('ts', String(started.current))
    data.set('lang', lang)
    const subject = encodeURIComponent(String(data.get('subject') || ''))
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
    setMailLink(`mailto:${contact.email}?subject=${subject}&body=${body}`)
    if (import.meta.env.VITE_STATIC_HOSTING === 'true') { setStatus('fallback'); return }
    setStatus('sending')
    try {
      const response = await fetch(localUrl('/kontakt/wyslij.php'), { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      const result: { ok?: boolean } = await response.json()
      if (!response.ok || !result.ok) throw new Error('Mail unavailable')
      setStatus('sent'); form.reset()
    } catch { setStatus('fallback') }
  }
  return <><PageMeta lang={lang} title={t.contact} /><PageIntro lang={lang} title={t.contact} lead={t.contactLead} /><section className="section"><div className="shell contact-layout">
    <div className="contact-details"><p className="eyebrow">{t.organizer}</p><a href={`mailto:${contact.email}`}><Icon name="mail" /><span>{contact.email}</span></a><a href="tel:+48607602807"><Icon name="phone" /><span>{contact.phone}</span></a><a href={contact.facebook} target="_blank" rel="noreferrer"><span>Facebook</span><Icon name="external" /></a></div>
    <form className="contact-form" onSubmit={submit}><div className="form-grid"><label>{t.name}<input name="name" autoComplete="given-name" maxLength={80} required /></label><label>{t.email}<input name="email" type="email" autoComplete="email" maxLength={120} required /></label></div><label>{t.subject}<input name="subject" maxLength={120} required /></label><label>{t.message}<textarea name="message" rows={6} maxLength={5000} required /></label><p className="form-note">{t.privacyNote} <Link to={path(lang, 'polityka-prywatnosci')}>{t.privacyLink}</Link>.</p><div className="honeypot" aria-hidden="true"><input name="_gotcha" tabIndex={-1} autoComplete="off" aria-label="Leave empty" /></div><button type="submit" className="button" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send}</button><div className="form-status" role="status">{status === 'sent' && <p className="form-status--success"><Icon name="check" />{t.sent}</p>}{status === 'fallback' && <><p>{t.mailFallback}</p><a className="text-link" href={mailLink}>{t.openMail}<Icon name="external" /></a></>}</div></form>
  </div></section></>
}

// Serwer zwraca dla nieistniejących adresów kod 200 (aplikacja jednostronicowa),
// więc strona „Nie znaleziono” prosi wyszukiwarki, by jej nie indeksowały.
function useNoIndex() {
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    const previous = meta?.content ?? null
    if (!meta) { meta = document.createElement('meta'); meta.name = 'robots'; document.head.append(meta) }
    meta.content = 'noindex'
    return () => { if (previous === null) meta?.remove(); else if (meta) meta.content = previous }
  }, [])
}

export function MissingPage({ lang }: { lang: Locale }) {
  const t = labels[lang]
  useNoIndex()
  return <><PageMeta lang={lang} title={t.notFound} /><PageIntro lang={lang} title={t.notFound} lead={t.notFoundText}><Link className="button" to={path(lang)}>{t.backHome}<Icon /></Link></PageIntro></>
}

// Stare adresy: przekierowanie na aktualną podstronę albo strona „Nie znaleziono”.
export function ContentRoute({ lang }: { lang: Locale }) {
  const redirects = useLegacyRedirects()
  const location = useLocation()
  if (!redirects) return <Loading lang={lang} />
  const redirect = redirects[location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`]
  if (redirect) return <Navigate to={redirect} replace />
  return <MissingPage lang={lang} />
}
