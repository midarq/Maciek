// Po `vite build`: osobny plik HTML z pełnym <head> (tytuł, opis, adres
// kanoniczny, wersje językowe, Open Graph, dane strukturalne) dla każdej
// podstrony z src/seo.ts, strona 404 bez indeksowania i mapa strony.
// Messenger, Facebook i inne serwisy nie uruchamiają JavaScriptu, więc
// metadane muszą być w pliku HTML, a nie dopiero w aplikacji.
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const marker = /<!-- seo:start[\s\S]*?<!-- seo:end -->/
const template = await readFile('dist/index.html', 'utf8')
if (!marker.test(template)) throw new Error('dist/index.html: brak znaczników <!-- seo:start --> … <!-- seo:end -->')

// src/seo.ts korzysta z danych w TypeScripcie, więc najpierw budujemy go jako moduł dla Node.
const outDir = await mkdtemp(join(tmpdir(), 'triathlon-seo-'))
try {
  await build({ configFile: false, base: process.env.VITE_BASE_PATH || '/', logLevel: 'warn', publicDir: false, build: { ssr: 'src/seo.ts', outDir, emptyOutDir: true, target: 'node20' } })
  const seo = await import(pathToFileURL(join(outDir, 'seo.js')).href)
  const site = seo.productionUrl
  const problems = []
  const titles = new Set()

  for (const entry of seo.seoEntries()) {
    if (entry.title.length < 10 || entry.title.length > 65) problems.push(`${entry.path}: tytuł ma ${entry.title.length} znaków (10–65): ${entry.title}`)
    if (entry.description.length < 50 || entry.description.length > 165) problems.push(`${entry.path}: opis ma ${entry.description.length} znaków (50–165)`)
    if (titles.has(`${entry.lang}:${entry.title}`)) problems.push(`${entry.path}: ten sam tytuł co inna podstrona w tym języku: ${entry.title}`)
    titles.add(`${entry.lang}:${entry.title}`)
    if (!existsSync(join('dist', entry.image.path))) problems.push(`${entry.path}: brak obrazka ${entry.image.path}`)
    const head = seo.headHtml(entry, site)
    if (/undefined|null/.test(head.replace(/<script[\s\S]*<\/script>/, ''))) problems.push(`${entry.path}: puste pole w metadanych`)
    const html = template.replace(marker, head).replace('<html lang="pl">', `<html lang="${entry.lang}">`)
    const file = join('dist', entry.path, 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }
  if (problems.length) throw new Error(`Metadane do poprawy w src/seo.ts:\n- ${problems.join('\n- ')}`)

  await writeFile('dist/404.html', template.replace(marker, seo.notFoundHeadHtml()))
  await writeFile('dist/sitemap.xml', seo.sitemapXml(site))
  console.log(`SEO: ${titles.size} podstron z metadanymi, 404.html, sitemap.xml`)
} finally {
  await rm(outDir, { recursive: true, force: true })
}
