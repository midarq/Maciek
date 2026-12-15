import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { contact, labels, partnerGroups, partners, path } from './data'
import type { Locale } from './data'
import { edition, events2027, eventPath, menu2027, say } from './edition'
import { kidsRuns } from './kids-runs'
import { legalDocuments } from './legal'
import { partnerOffer } from './partner-offer'
import { seoFor, siteName } from './seo'
import { absoluteUrl, localUrl } from './urls'

const icons = {
  arrow: 'M4 12h16m-6-6 6 6-6 6', chevron: 'm6 9 6 6 6-6', menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M6 18 18 6', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  clock: 'M12 8v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  file: 'M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8M8 16h6',
  external: 'M14 3h7v7m0-7L10 14M10 3H3v18h18v-7',
  mail: 'M3 5h18v14H3V5Zm0 0 9 8 9-8',
  phone: 'm8 3 3 5-3 3c1 3 2 4 5 5l3-3 5 3c-1 6-6 6-12 0S2 4 8 3Z',
  check: 'm5 12 4 4L20 5',
}
export function Icon({ name = 'arrow', className = '' }: { name?: keyof typeof icons; className?: string }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>
}

function FacebookLink({ lang, className = '' }: { lang: Locale; className?: string }) {
  return <a className={`social-link ${className}`} href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label={lang === 'pl' ? 'Triathlon Lipiany na Facebooku (nowa karta)' : 'Triathlon Lipiany auf Facebook (neuer Tab)'} title="Facebook">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.025 4.388 11.018 10.125 11.927v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.931-1.956 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.091 24 18.098 24 12.073Z" /></svg>
  </a>
}

export function Brand({ lang }: { lang: Locale }) {
  return <Link className="brand" to={path(lang)} aria-label="Triathlon Lipiany">
    <span className="brand__mark" aria-hidden="true"><img src={localUrl('/assets/img/logo.webp')} alt="" width="320" height="132" /></span>
    <span className="brand__name" aria-hidden="true">Triathlon <span>Lipiany</span></span>
  </Link>
}

function Dropdown({ title, items, open, setOpen }: { title: string; items: { label: string; to: string }[]; open: boolean; setOpen: (value: boolean) => void }) {
  const { pathname } = useLocation()
  const currentPath = pathname.replace(/\/index\.html$/, '/')
  const ref = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => {
    const close = (event: globalThis.MouseEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])
  return <div className="dropdown" data-active={items.some(item => item.to === currentPath) || undefined} ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => { if (!ref.current?.contains(document.activeElement)) setOpen(false) }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }} onKeyDown={event => {
    if (event.key === 'Escape') { setOpen(false); button.current?.focus(); event.preventDefault() }
    if (event.key === 'ArrowDown' && event.target === button.current) { setOpen(true); requestAnimationFrame(() => ref.current?.querySelector<HTMLAnchorElement>('a')?.focus()); event.preventDefault() }
  }}>
    <button className="nav-link" ref={button} aria-expanded={open} aria-controls={id} onClick={event => { if (event.detail === 0) setOpen(!open); else setOpen(true) }}>{title}<Icon name="chevron" /></button>
    <div className="dropdown__panel" id={id} hidden={!open}>
      {items.map(item => <Link key={item.to} to={item.to} aria-current={item.to === currentPath ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
    </div>
  </div>
}

export function Header({ lang, slug }: { lang: Locale; slug: string }) {
  const t = labels[lang]
  const location = useLocation()
  const [mobile, setMobile] = useState(false)
  const [openMenu, setOpenMenu] = useState<'events' | 'program' | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const eventItems = menu2027.events.map(item => ({ label: item.label[lang], to: path(lang, item.slug) }))
  const programItems = menu2027.program.map(item => ({ label: item.label[lang], to: path(lang, item.slug) }))
  function changeMenu(name: 'events' | 'program', open: boolean) { setOpenMenu(current => open ? name : current === name ? null : current) }
  useEffect(() => { setMobile(false); setOpenMenu(null) }, [location.pathname])
  useEffect(() => {
    if (mobile) { dialog.current?.showModal(); document.body.style.overflow = 'hidden' }
    else { dialog.current?.close(); document.body.style.overflow = '' }
    return () => { document.body.style.overflow = '' }
  }, [mobile])
  useEffect(() => {
    const mq = matchMedia('(min-width: 1200px)')
    const close = () => { if (mq.matches) setMobile(false) }
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])
  function languageLink(next: Locale) {
    return path(next, slug) + location.search + location.hash
  }
  const language = <div className="languages" role="group" aria-label={t.language}>{(['pl', 'de'] as const).map(value => <Link key={value} to={languageLink(value)} lang={value} aria-label={value === 'pl' ? 'Polski' : 'Deutsch'} title={value === 'pl' ? 'Polski' : 'Deutsch'} aria-current={value === lang ? 'page' : undefined}>
    <svg className="language-flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <rect width="30" height="20" fill={value === 'pl' ? '#fff' : '#000'} />
      <rect y={value === 'pl' ? 10 : 20 / 3} width="30" height={value === 'pl' ? 10 : 20 / 3} fill={value === 'pl' ? '#dc143c' : '#d00'} />
      {value === 'de' && <rect y={40 / 3} width="30" height={20 / 3} fill="#ffce00" />}
    </svg>
  </Link>)}</div>
  return <>
    <header className="header">
      <div className="shell header__inner">
        <Brand lang={lang} />
        <nav className="desktop-nav" aria-label={lang === 'pl' ? 'Menu główne' : 'Hauptmenü'}>
          <Dropdown title={t.events} items={eventItems} open={openMenu === 'events'} setOpen={open => changeMenu('events', open)} />
          <Dropdown title={say(lang, 'Program', 'Programm')} items={programItems} open={openMenu === 'program'} setOpen={open => changeMenu('program', open)} />
          <Link className="nav-link" to={path(lang, 'dla-zawodnika')} aria-current={slug === 'dla-zawodnika' ? 'page' : undefined}>{say(lang, 'Dla zawodnika', 'Für Teilnehmer')}</Link>
          <Link className="nav-link" to={path(lang, 'dla-kibica')} aria-current={slug === 'dla-kibica' ? 'page' : undefined}>{say(lang, 'Dla kibica', 'Für Zuschauer')}</Link>
          <Link className="nav-link" to={path(lang, 'dla-partnerow')} aria-current={slug === 'dla-partnerow' ? 'page' : undefined}>{partnerOffer.menu[lang]}</Link>
        </nav>
        <div className="header__actions">
          <div className="header__languages">{language}</div>
          <button className="icon-button burger" type="button" onClick={() => setMobile(true)} aria-label={t.menu} aria-expanded={mobile} aria-controls="mobile-menu"><Icon name="menu" /></button>
          <Link className="button header__signup" to={path(lang, 'zapisy')} aria-current={slug === 'zapisy' ? 'page' : undefined}>{t.signup}</Link>
          <FacebookLink lang={lang} className="header__social" />
        </div>
      </div>
    </header>
    <dialog className="mobile-menu" ref={dialog} id="mobile-menu" onCancel={event => { event.preventDefault(); setMobile(false) }} onClose={() => setMobile(false)} onClick={event => { if (event.target === event.currentTarget) setMobile(false) }}>
      <div className="mobile-menu__top"><Brand lang={lang} /><button className="icon-button" onClick={() => setMobile(false)} aria-label={t.close}><Icon name="close" /></button></div>
      <nav className="mobile-menu__nav" aria-label={t.menu}>
        <Link to={path(lang)}>{t.home}</Link>
        <details><summary>{t.events}<Icon name="chevron" /></summary><div>{eventItems.map(item => <Link key={item.to} to={item.to} aria-current={path(lang, slug) === item.to ? 'page' : undefined}>{item.label}</Link>)}</div></details>
        <details><summary>{say(lang, 'Program', 'Programm')}<Icon name="chevron" /></summary><div>{programItems.map(item => <Link key={item.to} to={item.to} aria-current={path(lang, slug) === item.to ? 'page' : undefined}>{item.label}</Link>)}</div></details>
        <Link to={path(lang, 'dla-zawodnika')} aria-current={slug === 'dla-zawodnika' ? 'page' : undefined}>{say(lang, 'Dla zawodnika', 'Für Teilnehmer')}</Link><Link to={path(lang, 'dla-kibica')} aria-current={slug === 'dla-kibica' ? 'page' : undefined}>{say(lang, 'Dla kibica', 'Für Zuschauer')}</Link><Link to={path(lang, 'dla-partnerow')} aria-current={slug === 'dla-partnerow' ? 'page' : undefined}>{partnerOffer.menu[lang]}</Link>
      </nav>
      <div className="mobile-menu__bottom">{language}<div className="mobile-menu__end"><Link className="button" to={path(lang, 'zapisy')}>{t.signup}</Link><FacebookLink lang={lang} /></div></div>
    </dialog>
  </>
}

// Pływający przycisk „Zapisz się” w prawym dolnym rogu (prośba organizatora,
// 16.12.2026). Pojawia się po przewinięciu, chowa się przy stopce i nie ma go
// na samej stronie zapisów.
export function FloatingSignup({ lang, slug }: { lang: Locale; slug: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.5)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    const footer = document.querySelector('.footer')
    if (!footer || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting))
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])
  if (slug === 'zapisy') return null
  return <Link className="button floating-signup" to={path(lang, 'zapisy')} data-visible={(scrolled && !footerVisible) || undefined}>{labels[lang].signup}</Link>
}

export function Footer({ lang }: { lang: Locale }) {
  const t = labels[lang]
  return <><div className="discipline-stripe footer-stripe" aria-hidden="true"><span /><span /><span /></div><footer className="footer"><div className="shell">
    <div className="footer__grid">
      <div className="footer__brand">
        <div className="footer__identity"><Brand lang={lang} /><FacebookLink lang={lang} className="footer__social" /></div>
        <p>{t.footer}</p>
      </div>
      <nav className="footer__group footer__events" aria-label={t.events}>
        <h2>{t.events}</h2>
        <div className="footer__links">{events2027.map(event => <Link key={event.id} to={eventPath(event, lang)}>{event.name[lang]}</Link>)}<Link to={path(lang, kidsRuns.slug)}>{kidsRuns.name[lang]}</Link></div>
      </nav>
      <nav className="footer__group footer__information" aria-label={t.information}>
        <h2>{t.information}</h2>
        <div className="footer__links footer__links--columns">{[{ slug: 'program', name: say(lang, 'Program weekendu', 'Wochenendprogramm') }, { slug: 'dla-zawodnika', name: say(lang, 'Dla zawodnika', 'Für Teilnehmer') }, { slug: 'dla-kibica', name: say(lang, 'Dla kibica', 'Für Zuschauer') }, { slug: 'dla-partnerow', name: partnerOffer.menu[lang] }, { slug: 'regulaminy', name: t.rules }, { slug: 'partnerzy', name: t.partners }, { slug: 'kontakt', name: t.contact }, ...legalDocuments.map(document => ({ slug: document.slug, name: document.title[lang] }))].map(item => <Link key={item.slug} to={path(lang, item.slug)}>{item.name}</Link>)}</div>
      </nav>
      <div className="footer__group footer__contact-group">
        <h2>{t.contact}</h2>
        <address className="footer__contact">
          <a href={`mailto:${contact.email}`}><Icon name="mail" />{contact.email}</a>
          <a href="tel:+48607602807"><Icon name="phone" />{contact.phone}</a>
        </address>
        <p className="footer__organizer">{t.organizer}</p>
      </div>
    </div>
  </div></footer></>
}

export function PartnerGroups({ lang }: { lang: Locale }) {
  return <div className="partner-groups">
    {partnerGroups.map(group => <section className={`partner-group partner-group--${group.key}`} key={group.key} aria-labelledby={`${group.key}-title`}>
      <h2 id={`${group.key}-title`}>{group.title[lang]}</h2>
      <ul className="partner-grid" aria-label={group.title[lang]}>
        {partners.filter(partner => partner.group === group.key).map(partner => <li className="partner-card" key={partner.name}>
          <a className="partner-link" href={partner.website} target="_blank" rel="noopener noreferrer" aria-label={`${partner.name} — ${lang === 'pl' ? 'strona internetowa (nowa karta)' : 'Website (neuer Tab)'}`}>
            <span className="partner-mark"><img src={localUrl(partner.image)} alt={partner.name} loading="lazy" decoding="async" /></span>
          </a>
        </li>)}
      </ul>
    </section>)}
  </div>
}

export function PageMeta({ title, description, lang, documentTitle }: { title: string; description?: string; lang: Locale; documentTitle?: string }) {
  const location = useLocation()
  useEffect(() => {
    // Ten sam opis podstrony co w plikach HTML z buildu (src/seo.ts); props zostają
    // dla stron spoza listy, np. „Nie znaleziono strony”.
    const seo = seoFor(location.pathname)
    const pageTitle = seo?.title || documentTitle || `${title} — ${siteName}`
    const summary = seo?.description || description || labels[lang].lead
    const set = (selector: string, attribute: string, value: string) => document.querySelector(selector)?.setAttribute(attribute, value)
    document.title = pageTitle
    document.documentElement.lang = lang
    set('meta[name="description"]', 'content', summary)
    for (const key of ['og:title', 'twitter:title']) set(`meta[property="${key}"], meta[name="${key}"]`, 'content', pageTitle)
    for (const key of ['og:description', 'twitter:description']) set(`meta[property="${key}"], meta[name="${key}"]`, 'content', summary)
    set('meta[property="og:locale"]', 'content', lang === 'de' ? 'de_DE' : 'pl_PL')
    set('meta[property="og:locale:alternate"]', 'content', lang === 'de' ? 'pl_PL' : 'de_DE')
    const clean = location.pathname.replace(/\/index\.html$/, '/')
    const canonical = seo?.path || (clean.endsWith('/') ? clean : `${clean}/`)
    const pl = seo?.alternates.pl || canonical.replace(/^\/de\//, '/')
    const de = seo?.alternates.de || `/de${pl}`
    set('link[rel="canonical"]', 'href', absoluteUrl(canonical))
    set('link[hreflang="pl"]', 'href', absoluteUrl(pl))
    set('link[hreflang="de"]', 'href', absoluteUrl(de))
    set('link[hreflang="x-default"]', 'href', absoluteUrl(pl))
    set('meta[property="og:url"]', 'content', absoluteUrl(canonical))
    if (seo) {
      for (const key of ['og:image', 'og:image:secure_url', 'twitter:image']) set(`meta[property="${key}"], meta[name="${key}"]`, 'content', absoluteUrl(seo.image.path))
      for (const key of ['og:image:alt', 'twitter:image:alt']) set(`meta[property="${key}"], meta[name="${key}"]`, 'content', seo.image.alt[lang])
      const data = document.getElementById('structured-data')
      if (data) data.textContent = JSON.stringify(seo.jsonLd(absoluteUrl('').replace(/\/$/, '')))
    }
  }, [title, description, lang, documentTitle, location.pathname])
  return null
}

export function PageIntro({ lang, title, lead, children, centered = false, image, imageSmall, imageAlt = '', credit, crumb, eyebrow, tone, meta }: { lang: Locale; title: string; lead?: string; children?: ReactNode; centered?: boolean; image?: string; imageSmall?: string; imageAlt?: string; credit?: string; crumb?: string; eyebrow?: string; tone?: string; meta?: string }) {
  return <section className={`page-intro${centered ? ' page-intro--centered' : ''}${image ? ' page-intro--photo' : ''}${tone ? ` page-intro--${tone}` : ''}`}><div className="shell page-intro__inner"><div className="page-intro__copy"><nav className="breadcrumb" aria-label={lang === 'pl' ? 'Nawigacja okruszkowa' : 'Brotkrümelnavigation'}><Link to={path(lang)}>{labels[lang].home}</Link><span>/</span><span>{crumb || title}</span></nav><p className="eyebrow">{eyebrow || edition.weekend[lang]}</p><h1>{title}</h1>{meta && <p className="page-intro__meta">{meta}</p>}</div>{image && <figure className="page-intro__photo"><img src={localUrl(image)} srcSet={imageSmall ? `${localUrl(imageSmall)} 800w, ${localUrl(image)} 1400w` : undefined} sizes={imageSmall ? '(max-width: 767px) 100vw, 680px' : undefined} alt={imageAlt} width="1400" height="934" fetchPriority="high" />{credit && <figcaption className="page-intro__credit">{credit}</figcaption>}<span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span></figure>}</div>{(lead || children) && <div className="shell page-intro__after">{lead && <p className="page-intro__lead">{lead}</p>}{children && <div className="page-intro__actions">{children}</div>}</div>}</section>
}

export function Loading({ lang }: { lang: Locale }) { return <div className="loading shell" role="status"><span className="loading__dot" />{labels[lang].loading}</div> }
