// Vite uses "/" locally and the repository path on GitHub Pages.
export const basePath = import.meta.env.BASE_URL

export function localUrl(url: string) {
  if (!url.startsWith('/') || url.startsWith('//') || (basePath !== '/' && url.startsWith(basePath))) return url
  return basePath + url.slice(1)
}

const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://triathlon-lipiany.pl').replace(/\/$/, '')
export function absoluteUrl(pathname: string) { return siteUrl + '/' + pathname.replace(/^\//, '') }
