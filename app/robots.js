import { getSiteUrl } from '@/lib/site-url'

export default function robots() {
  const base = getSiteUrl()
  const isProduction = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'
  return {
    // Les déploiements de prévisualisation Vercel ne doivent pas être indexés.
    rules: isProduction ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
    sitemap: `${base}/sitemap.xml`,
  }
}
