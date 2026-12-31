import { getSiteUrl } from '@/lib/site-url'

export default function sitemap() {
  const base = getSiteUrl()
  const now = new Date()
  return [
    {
      url: `${base}/fr`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { fr: `${base}/fr`, en: `${base}/en` } },
    },
    {
      url: `${base}/en`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { fr: `${base}/fr`, en: `${base}/en` } },
    },
    { url: `${base}/candi`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/fr/formation-ia`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/fr/mentions-legales`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/fr/candi/cga`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
