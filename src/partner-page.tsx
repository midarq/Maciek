import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { contact, path } from './data'
import type { Locale, Localized } from './data'
import { edition } from './edition'
import { Icon, PageIntro, PageMeta } from './components'
import { localUrl } from './urls'
import { partnerMailUrl, partnerOffer, phoneUrl, photoCredit } from './partner-offer'
import type { PartnerPhoto } from './partner-offer'

type Props = { lang: Locale }

// Zdjęcia nie są przycinane: znak wodny autora w prawym dolnym rogu zostaje widoczny.
function Photo({ lang, photo }: Props & { photo: PartnerPhoto }) {
  return <figure className="partner-photo">
    <img src={localUrl(photo.src)} srcSet={`${localUrl(photo.small)} 800w, ${localUrl(photo.src)} ${photo.width}w`} sizes="(max-width: 767px) calc(100vw - 32px), 520px" width={photo.width} height={photo.height} alt={photo.alt[lang]} loading="lazy" decoding="async" />
    <span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span>
    <figcaption>{photoCredit(lang, photo.credit)}</figcaption>
  </figure>
}

function Heading({ lang, eyebrow, title, id }: Props & { eyebrow: Localized; title: Localized; id: string }) {
  return <header className="partner-heading"><p className="eyebrow">{eyebrow[lang]}</p><h2 id={id}>{title[lang]}</h2></header>
}

function Feature({ lang, id, eyebrow, title, photo, reverse = false, children }: Props & { id: string; eyebrow: Localized; title: Localized; photo: PartnerPhoto; reverse?: boolean; children: ReactNode }) {
  return <section className={`section partner-feature${reverse ? ' partner-feature--reverse' : ''}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="shell partner-feature__inner">
      <Photo lang={lang} photo={photo} />
      <div className="partner-copy"><Heading lang={lang} id={`${id}-title`} eyebrow={eyebrow} title={title} />{children}</div>
    </div>
  </section>
}

function ContactButton({ label }: { label: string }) {
  return <a className="button" href="#kontakt">{label}<Icon /></a>
}

export function ForPartners2027({ lang }: Props) {
  const { hero, invitation, benefits, products, initiatives, process, contact: talk, current } = partnerOffer
  return <>
    <PageMeta lang={lang} title={partnerOffer.menu[lang]} documentTitle={partnerOffer.documentTitle[lang]} description={partnerOffer.description[lang]} />
    <PageIntro lang={lang} crumb={partnerOffer.menu[lang]} eyebrow={hero.eyebrow[lang]} title={hero.title[lang]} meta={hero.facts[lang]} lead={hero.lead[lang]} tone="partners"
      image={hero.photo.src} imageSmall={hero.photo.small} imageAlt={hero.photo.alt[lang]} credit={photoCredit(lang, hero.photo.credit)}>
      <div className="button-row"><ContactButton label={hero.contactButton[lang]} /><a className="button button--outline" href="#mozliwosci">{hero.offerButton[lang]}</a></div>
    </PageIntro>

    <Feature lang={lang} id="wspolpraca" eyebrow={invitation.eyebrow} title={invitation.title} photo={invitation.photo}>
      <div className="prose-stack">{invitation.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[lang]}</p>)}</div>
      <p className="partner-highlight">{invitation.highlight[lang]}</p>
    </Feature>

    <section className="section partner-benefits" id="mozliwosci" aria-labelledby="mozliwosci-title">
      <div className="shell">
        <Heading lang={lang} id="mozliwosci-title" eyebrow={benefits.eyebrow} title={benefits.title} />
        <ol className="partner-tiles">{benefits.items.map(item => <li className="partner-tile" key={item.title.pl}><h3>{item.title[lang]}</h3><p>{item.text[lang]}</p></li>)}</ol>
        <p className="partner-note">{benefits.note[lang]}</p>
      </div>
    </section>

    <Feature lang={lang} id="produkty" eyebrow={products.eyebrow} title={products.title} photo={products.photo} reverse>
      <div className="prose-stack">{products.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[lang]}</p>)}</div>
      <div className="button-row"><ContactButton label={products.button[lang]} /></div>
    </Feature>

    <Feature lang={lang} id="inicjatywy" eyebrow={initiatives.eyebrow} title={initiatives.title} photo={initiatives.photo}>
      <div className="prose-stack">{initiatives.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[lang]}</p>)}</div>
      <div className="button-row"><ContactButton label={initiatives.button[lang]} /></div>
    </Feature>

    <section className="section partner-process" id="sciezka" aria-labelledby="sciezka-title">
      <div className="shell">
        <Heading lang={lang} id="sciezka-title" eyebrow={process.eyebrow} title={process.title} />
        <ol className="partner-steps">{process.steps.map(step => <li className="partner-step" key={step.title.pl}><h3>{step.title[lang]}</h3><p>{step.text[lang]}</p></li>)}</ol>
      </div>
    </section>

    <section className="section partner-contact" id="kontakt" aria-labelledby="kontakt-title">
      <div className="shell">
        <div className="partner-contact__box">
          <div className="partner-contact__copy">
            <Heading lang={lang} id="kontakt-title" eyebrow={talk.eyebrow} title={talk.title} />
            <p>{talk.lead[lang]}</p>
          </div>
          <div className="partner-contact__actions">
            <dl className="partner-contact__details">
              <div><dt>{talk.emailLabel[lang]}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
              <div><dt>{talk.phoneLabel[lang]}</dt><dd><a href={phoneUrl()}>{contact.phone}</a></dd></div>
            </dl>
            <div className="button-row">
              <a className="button" href={partnerMailUrl(lang)}><Icon name="mail" />{talk.mailButton[lang]}</a>
              <a className="button button--outline-light" href={phoneUrl()}><Icon name="phone" />{talk.phoneButton[lang]}</a>
            </div>
            <p className="partner-contact__hint">{talk.hint[lang]}</p>
          </div>
          <span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span>
        </div>
      </div>
    </section>

    <section className="section partner-current" aria-label={current.link[lang]}>
      <div className="shell">
        <Link className="text-link" to={path(lang, 'partnerzy')}>{current.link[lang]}<Icon /></Link>
        {!edition.partnersConfirmed && <p>{current.previousEdition[lang]}</p>}
      </div>
    </section>
  </>
}
