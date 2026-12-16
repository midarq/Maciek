import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { path } from './data'
import type { Locale, Localized } from './data'
import { say } from './edition'
import { PageIntro, PageMeta } from './components'
import { reviewContent } from './details'
import { Section } from './edition-pages'
import { legalDocuments, legalEffectiveDate } from './legal'
import type { LegalBlock, LegalDocument } from './legal'

type Props = { lang: Locale }

// [[slug|etykieta]] — link wewnętrzny; adresy https:// i e-mail — zwykłe linki.
function RichText({ lang, value }: Props & { value: string }) {
  const parts: ReactNode[] = []
  const pattern = /\[\[([^|\]]+)\|([^\]]+)\]\]|https?:\/\/[^\s]+[^\s.,;)]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
  let last = 0
  for (const match of value.matchAll(pattern)) {
    parts.push(value.slice(last, match.index))
    const [token, slug, label] = match
    if (slug) parts.push(<Link key={match.index} to={path(lang, slug)}>{label}</Link>)
    else if (token.includes('@') && !token.startsWith('http')) parts.push(<a key={match.index} href={`mailto:${token}`}>{token}</a>)
    else parts.push(<a key={match.index} href={token} target="_blank" rel="noopener noreferrer">{token}</a>)
    last = match.index + token.length
  }
  parts.push(value.slice(last))
  return <>{parts}</>
}

function Pending({ lang, value }: Props & { value: Localized }) {
  return <p className="unconfirmed">{say(lang, 'Do uzupełnienia przed publikacją', 'Vor der Veröffentlichung zu ergänzen')}: {value[lang]}</p>
}

function Block({ lang, block, numbered }: Props & { block: LegalBlock; numbered?: boolean }) {
  if ('pending' in block) return reviewContent ? <Pending lang={lang} value={block.pending} /> : null
  if ('list' in block) {
    const items = block.list.map(item => <li key={item.pl}><RichText lang={lang} value={item[lang]} /></li>)
    return numbered ? <ol className="legal-list">{items}</ol> : <ul className="legal-list legal-list--bullets">{items}</ul>
  }
  return <p><RichText lang={lang} value={block[lang]} /></p>
}

export function LegalPage({ lang, document }: Props & { document: LegalDocument }) {
  const other = legalDocuments.find(item => item !== document)!
  const date = document.effective || legalEffectiveDate
  const effective = date ? new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'de-DE', { dateStyle: 'long' }).format(new Date(`${date}T12:00:00`)) : null
  return <>
    <PageMeta lang={lang} title={document.title[lang]} description={document.description[lang]} />
    <PageIntro lang={lang} title={document.title[lang]} eyebrow="Triathlon Lipiany" lead={document.description[lang]} />
    {(reviewContent || lang === 'de' || effective) && <section className="section legal-status"><div className="shell">
      {reviewContent && <p className="unconfirmed">{say(lang, 'Projekt do zatwierdzenia przed publikacją — treść od organizatora (grudzień 2026). Miejsca do uzupełnienia są oznaczone poniżej i nie pojawiają się w wersji publicznej.', 'Entwurf, vor der Veröffentlichung zu bestätigen — Text des Veranstalters (Dezember 2026). Offene Punkte sind unten markiert und erscheinen nicht in der öffentlichen Fassung.')}</p>}
      {lang === 'de' && <p className="edition-prose">Übersetzung aus dem Polnischen. Verbindlich ist die polnische Fassung.</p>}
      {effective && <p className="edition-prose">{say(lang, 'Obowiązuje od', 'Gültig ab')} {effective}.</p>}
      {reviewContent && !effective && <p className="unconfirmed">{say(lang, 'Do uzupełnienia przed publikacją', 'Vor der Veröffentlichung zu ergänzen')}: {say(lang, 'data obowiązywania (legalEffectiveDate w src/legal.ts)', 'Gültigkeitsdatum (legalEffectiveDate in src/legal.ts)')}</p>}
    </div></section>}
    {document.sections.map(section => <Section key={section.title.pl} id={section.id} title={section.title[lang]} className="legal-section">
      <div className="legal-body">{section.blocks.map((block, index) => <Block key={index} lang={lang} block={block} numbered={document.numbered} />)}</div>
    </Section>)}
    <Section title="" className="legal-section"><Link className="text-link" to={path(lang, other.slug)}>{other.title[lang]}</Link></Section>
  </>
}
