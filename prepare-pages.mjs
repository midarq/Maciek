import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const base = process.env.VITE_BASE_PATH || '/'
const site = process.env.VITE_SITE_URL?.replace(/\/$/, '')
if (!/^\/(?:[a-zA-Z0-9._-]+\/)*$/.test(base)) throw new Error('VITE_BASE_PATH must start and end with /')
if (!site || !/^https:\/\//.test(site) || new URL(site).pathname.replace(/\/?$/, '/') !== base) {
  throw new Error('Set VITE_SITE_URL to the full HTTPS site URL, including VITE_BASE_PATH')
}

const production = 'https://triathlon-lipiany.pl'
// Podgląd roboczy nie powinien trafiać do wyszukiwarek (oficjalna strona to triathlon-lipiany.pl).
function preview(html) {
  if (!html.includes('<meta name="viewport"')) throw new Error('index.html: missing viewport meta')
  html = html.replaceAll(production, site)
  const robots = '<meta name="robots" content="noindex, nofollow" />'
  return /<meta name="robots" content="[^"]*" \/>/.test(html)
    ? html.replace(/<meta name="robots" content="[^"]*" \/>/, robots)
    : html.replace('<meta name="viewport"', `${robots}\n    <meta name="viewport"`)
}

if (!(await readFile('dist/index.html', 'utf8')).includes(`src="${base}assets/`)) throw new Error('Build base differs from VITE_BASE_PATH; rebuild first')
// Pliki podstron, 404.html i mapę strony tworzy prerender.mjs (npm run build).
const pages = (await readdir('dist', { recursive: true })).map(file => file.replaceAll('\\', '/')).filter(file => file.endsWith('.html') && !file.startsWith('assets/'))
for (const file of pages) await writeFile(join('dist', file), preview(await readFile(join('dist', file), 'utf8')))

// Dawne podstrony WordPressa: GitHub Pages nie ma przekierowań serwera, więc dostają
// plik wejściowy, a aplikacja przekierowuje je na aktualne strony.
const html = await readFile('dist/index.html', 'utf8')
const legacyRedirects = JSON.parse(await readFile('src/legacy-redirects.json', 'utf8'))
const legacyPages = ['dane-konta', 'dojazd', 'kontakt', 'partnerzy', 'regulaminy', 'regulaminy-puchar', 'triathlon-dzieci', 'biegi-dzieci',
  // Strony sprzed przebudowy z grudnia 2026 (harmonogram, zawodnik i kibic, regulaminy w zawodach).
  'program', 'program/triathlon-lipiany', 'program/open-water', 'program/bieg-nad-wadolem', 'dla-zawodnika', 'dla-kibica']
const routes = new Set([...Object.keys(legacyRedirects), ...legacyPages.flatMap(slug => [`/${slug}/`, `/de/${slug}/`])])
let created = 0
for (const route of routes) {
  if (!/^\/(?:[^./][^/]*\/)*$/.test(route) || route.includes('..')) throw new Error(`Invalid route: ${route}`)
  const destination = join('dist', route.slice(1), 'index.html')
  if (existsSync(destination)) continue
  await mkdir(dirname(destination), { recursive: true })
  let pageHtml = html
  if (route.startsWith('/de/')) pageHtml = pageHtml.replace('<html lang="pl">', '<html lang="de">')
  pageHtml = pageHtml.replace(/(<link rel="canonical" href=")[^"]+/, `$1${site}${route}`)
  pageHtml = pageHtml.replace(/(<meta property="og:url" content=")[^"]+/, `$1${site}${route}`)
  await writeFile(destination, pageHtml)
  created++
}
await writeFile('dist/.nojekyll', '')
await writeFile('dist/robots.txt', '# Podglad roboczy (noindex). Oficjalna strona: https://triathlon-lipiany.pl/\nUser-agent: *\nAllow: /\n')
// Pages is static; the app retains its existing email-client fallback. Bez mapy strony: podgląd nie jest do indeksowania.
for (const filename of ['kontakt/wyslij.php', '.htaccess', '_redirects', 'sitemap.xml']) await rm(join('dist', filename), { force: true })
console.log(`GitHub Pages: ${pages.length} pages marked noindex, ${created} legacy entry pages for ${site}/`)
