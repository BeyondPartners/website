const CANDI_LANDING_URL = process.env.CANDI_LANDING_URL || 'https://candi-landing-kohl.vercel.app'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Landing de Candi (dépôt candi-landing-page, basePath /candi), relayée sous /candi. /candi/cga n'est pas relayé.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/candi', destination: `${CANDI_LANDING_URL}/candi` },
        { source: '/candi/_next/:path*', destination: `${CANDI_LANDING_URL}/candi/_next/:path*` },
        { source: '/candi/images/:path*', destination: `${CANDI_LANDING_URL}/candi/images/:path*` },
        { source: '/candi/icon.svg', destination: `${CANDI_LANDING_URL}/candi/icon.svg` },
      ],
    }
  },
  async redirects() {
    return [{ source: '/:locale(fr|en)/candi', destination: '/candi', permanent: false }]
  },
  // Markdown lu via fs au runtime : sans ça, les fichiers ne sont pas embarqués dans la fonction Vercel.
  outputFileTracingIncludes: {
    '/[locale]/mentions-legales': ['./content/mentions-legales/**/*'],
    '/[locale]/candi/cga': ['./content/candi-cga/**/*'],
  },
}

module.exports = nextConfig
