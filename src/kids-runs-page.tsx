import { Link } from 'react-router'
import { contact, path } from './data'
import type { Locale } from './data'
import { edition, say, schedulePath } from './edition'
import { Icon, PageIntro, PageMeta } from './components'
import { CompetitionTabs, competitionsCrumb, Schedule, Section, SignupLink } from './edition-pages'
import { kidsRuns } from './kids-runs'
import { srcSet } from './images'
import { photoCredit } from './partner-offer'
import { RulesFor } from './rules'
import { localUrl } from './urls'

type Props = { lang: Locale }

// Podstrona „Biegi dzieci” (instrukcja A2). Treść w kids-runs.ts, godziny w edition.schedule.
function Downloads({ lang }: Props) {
  return <div className="button-row kids-actions">
    <SignupLink lang={lang} url={kidsRuns.signupUrl} label={say(lang, 'Zapisz dziecko', 'Kind anmelden')} event="biegi-dzieci" />
    <a className="button button--outline" href={localUrl(kidsRuns.rulesUrl)}><Icon name="file" />{say(lang, 'Pobierz regulamin', 'Reglement herunterladen')}</a>
    <a className="button button--outline" href={localUrl(kidsRuns.consentUrl)} download><Icon name="file" />{say(lang, 'Pobierz zgodę opiekuna', 'Einwilligung herunterladen')}</a>
  </div>
}

export function KidsRuns2027({ lang }: Props) {
  const { photos } = kidsRuns
  const rows = edition.schedule.filter(row => row.event === 'biegi-dzieci' || row.id === 'festyn-otwarcie' || row.id === 'festyn-zakonczenie')
  return <>
    <PageMeta lang={lang} title={kidsRuns.fullName[lang]} description={kidsRuns.description[lang]} />
    <CompetitionTabs lang={lang} current={kidsRuns.slug} />
    <PageIntro lang={lang} crumb={kidsRuns.name[lang]} parent={competitionsCrumb(lang)} eyebrow={kidsRuns.eyebrow[lang]} title={kidsRuns.title[lang]} lead={kidsRuns.lead[lang]} tone="biegi-dzieci"
      image={photos.hero.src} imageAlt={photos.hero.alt[lang]} credit={photoCredit(lang, photos.hero.credit)} />

    <section className="section kids-highlight" aria-label={say(lang, 'Najważniejsze informacje', 'Das Wichtigste')}>
      <div className="shell"><div className="kids-highlight__box">
        {kidsRuns.highlight.map(line => <p key={line.pl}>{line[lang]}</p>)}
        <Downloads lang={lang} />
        <span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span>
      </div></div>
    </section>

    <section className="section partner-feature kids-feature" aria-labelledby="biegi-dzieci-o-biegach">
      <div className="shell partner-feature__inner">
        <figure className="partner-photo">
          <img src={localUrl(photos.finish.src)} srcSet={srcSet(photos.finish.src)} sizes="(max-width: 767px) calc(100vw - 32px), 520px" width={photos.finish.width} height={photos.finish.height} alt={photos.finish.alt[lang]} loading="lazy" decoding="async" />
          <span className="discipline-stripe" aria-hidden="true"><span /><span /><span /></span>
          <figcaption>{kidsRuns.photoNote[lang]} {photoCredit(lang, photos.finish.credit)}</figcaption>
        </figure>
        <div className="partner-copy">
          <header className="partner-heading"><p className="eyebrow">{say(lang, 'Sobota, 12 czerwca 2027', 'Samstag, 12. Juni 2027')}</p><h2 id="biegi-dzieci-o-biegach">{say(lang, 'Sportowe święto najmłodszych', 'Das Sportfest der Jüngsten')}</h2></header>
          <div className="prose-stack">{kidsRuns.intro.map(paragraph => <p key={paragraph.pl}>{paragraph[lang]}</p>)}</div>
          <p className="partner-highlight">{kidsRuns.medal[lang]}</p>
        </div>
      </div>
    </section>

    <Section id="przebieg" title={say(lang, 'Jak wyglądają biegi', 'So laufen die Läufe ab')}>
      <p className="edition-prose kids-route">{kidsRuns.route[lang]}</p>
      <div className="prose-stack">{kidsRuns.format.map(paragraph => <p key={paragraph.pl}>{paragraph[lang]}</p>)}</div>
      <p className="location-line">{kidsRuns.place[lang]}</p>
    </Section>

    <Section id="harmonogram" title={say(lang, 'Harmonogram', 'Zeitplan')} eyebrow={say(lang, 'Sobota, 12 czerwca', 'Samstag, 12. Juni')}>
      <Schedule lang={lang} rows={rows} />
      <Link className="text-link" to={schedulePath(lang, undefined, '2027-06-12')}>{say(lang, 'Pełny harmonogram soboty', 'Der gesamte Zeitplan am Samstag')}</Link>
    </Section>

    <Section id="zapisy" title={say(lang, 'Zapisy', 'Anmeldung')}>
      <ul className="kids-list">{kidsRuns.registration.map(item => <li key={item.pl}>{item[lang]}</li>)}</ul>
      <Downloads lang={lang} />
    </Section>

    <Section id="bezpieczenstwo" title={say(lang, 'Bezpieczeństwo', 'Sicherheit')}>
      <ul className="kids-list">{kidsRuns.safety.map(item => <li key={item.pl}>{item[lang]}</li>)}</ul>
    </Section>

    <Section id="swiadczenia" title={say(lang, 'Co zapewniamy', 'Was wir bieten')}>
      <ul className="check-list check-list--light">{kidsRuns.benefits.map(item => <li key={item.pl}><Icon name="check" />{item[lang]}</li>)}</ul>
      <p className="edition-prose">{kidsRuns.gifts[lang]}</p>
    </Section>

    <Section id="dokumenty" title={say(lang, 'Regulamin i zgoda', 'Reglement und Einwilligung')}>
      <RulesFor lang={lang} event="biegi-dzieci" facts />
      <div className="contact-strip kids-contact"><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
      <p className="edition-prose">{kidsRuns.sunday[lang]} <Link to={`${path(lang, 'zawody/triathlon-lipiany')}#dzieci`}>{say(lang, 'Zobacz niedzielne zawody dzieci', 'Zu den Kinderwettkämpfen am Sonntag')}</Link></p>
    </Section>
  </>
}
