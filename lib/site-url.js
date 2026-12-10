// Domaine public du site. Sert aux URL canoniques, au sitemap et aux métadonnées.
export const PRODUCTION_SITE_URL = 'https://www.beyond-partners.ai'

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }
  // En production, VERCEL_URL est l'URL propre au déploiement (xxx.vercel.app) :
  // l'utiliser comme canonique ferait indexer cette URL au lieu du vrai domaine.
  if (process.env.VERCEL_ENV === 'production') {
    return PRODUCTION_SITE_URL
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, '')}`
  }
  return 'http://localhost:3000'
}
