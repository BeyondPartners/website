import FadeUpAnimation from '@/components/animations/FadeUpAnimation'
import Footer from '@/components/footer/Footer'
import Faq from '@/components/home-claude/Faq'
import PrimaryNavbar from '@/components/navbar/PrimaryNavbar'
import { getDictionary } from '@/lib/i18n/get-dictionary'
import { isValidLocale } from '@/lib/i18n/config'
import { getSiteUrl } from '@/lib/site-url'
import Image from 'next/image'
import Link from 'next/link'

// Même lien Calendly (audit de 20 min) que la page d'accueil et le bouton « Nous contacter ».
const BOOKING_URL = getDictionary('fr').common.bookingCalendlyUrl

const TASKS = [
  {
    domain: 'Trouver des clients',
    examples: 'Relance des prospects, posts pour les réseaux sociaux, réponses aux demandes entrantes',
  },
  {
    domain: 'Suivre vos clients',
    examples: 'Confirmation et rappel des rendez-vous, relance des clients qui ne sont pas revenus, demande d’avis',
  },
  {
    domain: 'Devis et factures',
    examples: 'Devis rédigé à partir de vos notes, facture préparée à partir du devis',
  },
  {
    domain: 'Administratif',
    examples: 'Tri des mails, classement des documents, éléments pour le comptable',
  },
]

const STEPS = [
  {
    title: 'Audit gratuit de 20 min',
    desc: 'On repère ensemble les tâches qui vous prennent le plus de temps, et je construis votre programme à partir de là. Sans engagement.',
  },
  {
    title: 'Comprendre',
    tag: '4 à 6 h',
    desc: 'Ce que les agents IA savent faire, ce qu’ils ne savent pas faire, et comment les appliquer à votre activité.',
  },
  {
    title: 'Construire',
    tag: '8 à 10 h',
    desc: 'Vous créez vos propres automatisations, avec mon appui, sur vos vraies tâches.',
  },
  {
    title: 'Et après : vous êtes autonome',
    desc: 'Vous savez faire évoluer vos automatisations et en créer de nouvelles.',
  },
]

const PRACTICAL = [
  { label: 'Durée', value: '14 h, ajustables selon vos besoins' },
  { label: 'Séances', value: 'Environ 2 h, au rythme que vous choisissez' },
  { label: 'Format', value: '100 % à distance' },
  { label: 'Programme', value: 'Entièrement personnalisé' },
]

const FAQ = {
  h2Lead: 'Questions ',
  h2Accent: 'fréquentes',
  sub: 'Une autre question ? Posez-la-moi pendant l’audit gratuit.',
  items: [
    {
      q: 'Faut-il savoir coder ?',
      a: 'Non. Vous apprenez à utiliser des outils comme Claude ou ChatGPT, sans écrire une ligne de code.',
    },
    {
      q: 'Je n’y connais rien en IA, c’est pour moi ?',
      a: 'Oui, les premières heures servent justement à poser les bases.',
    },
    {
      q: 'Comment savoir si je suis éligible au financement ?',
      a: 'On le vérifie ensemble pendant l’audit.',
    },
    {
      q: 'Quels outils utilise-t-on ?',
      a: 'Principalement Claude et ChatGPT, selon vos besoins et ce que vous utilisez déjà.',
    },
  ],
}

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M3 9L7 13L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const BookingButton = () => (
  <div className="flex flex-col items-center gap-3">
    <p className="text-paragraph text-sm">Audit gratuit de 20 min, sans engagement</p>
    <Link href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn">
      Prendre rendez-vous
    </Link>
  </div>
)

const SEO_TITLE = 'Formation IA financée pour artisans et micro-entrepreneurs'
const SEO_DESCRIPTION =
  'Formation sur mesure de 14 h, à distance et sans coder, pour automatiser vos tâches répétitives avec les agents IA. 100 % financée (FAFCEA, AGEFICE, FIF-PL).'

export async function generateMetadata({ params }) {
  const { locale: raw } = await params
  const base = getSiteUrl()
  const url = `${base}/fr/formation-ia`
  return {
    title: { absolute: SEO_TITLE },
    description: SEO_DESCRIPTION,
    alternates: { canonical: url },
    // La page n'existe qu'en français : la version /en ne doit pas être indexée.
    robots: raw === 'fr' ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      url,
      siteName: 'BeyondPartners',
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
      images: [{ url: `${base}/images/justin_warambourg_headshot_may26.png`, alt: 'Justin, formateur IA' }],
    },
    twitter: { card: 'summary', title: SEO_TITLE, description: SEO_DESCRIPTION },
  }
}

function jsonLd(base) {
  const url = `${base}/fr/formation-ia`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Formation aux agents IA pour automatiser vos tâches répétitives',
      description: SEO_DESCRIPTION,
      url,
      inLanguage: 'fr',
      provider: { '@type': 'Organization', name: 'BeyondPartners', sameAs: base },
      audience: { '@type': 'Audience', audienceType: 'Artisans, micro-entrepreneurs et TPE' },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: 'PT14H',
        instructor: { '@type': 'Person', name: 'Justin Warambourg' },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]
}

export default async function FormationIa({ params }) {
  const { locale: raw } = await params
  const locale = isValidLocale(raw) ? raw : 'fr'
  const dict = getDictionary(locale)

  return (
    <div className="light-surface min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(getSiteUrl())).replace(/</g, '\\u003c') }}
      />
      <PrimaryNavbar locale={locale} dict={dict} />
      <main>
        {/* 1. En-tête */}
        <section className="relative overflow-hidden bg-white pt-32 pb-16 md:pt-[180px] md:pb-24">
          <div className="bg-accent/10 absolute -top-40 left-1/2 -z-10 hidden h-[600px] w-[1100px] -translate-x-1/2 rounded-full blur-[120px] md:block" />
          <div className="container">
            <FadeUpAnimation className="mx-auto max-w-[960px] space-y-6 text-center md:space-y-8">
              <h1 className="text-[32px]! leading-[1.15]! tracking-tight sm:text-[36px]! md:text-[40px]! xl:text-[52px]!">
                <span className="text-dark">Votre formation sur mesure pour automatiser vos </span>
                <span className="text-accent">tâches répétitives</span>
                <span className="text-dark"> avec vos agents IA</span>
              </h1>
              <p className="text-paragraph mx-auto max-w-[760px] text-[15px] leading-relaxed md:text-lg">
                Artisans et micro-entrepreneurs : je vous propose une formation de{' '}
                <span className="whitespace-nowrap">14 h</span>, à distance et sans coder,{' '}
                <span className="bg-accent/15 text-accent rounded-full px-2.5 py-0.5 font-semibold whitespace-nowrap">
                  100 % financée
                </span>
                .
              </p>
              <BookingButton />
            </FadeUpAnimation>
          </div>
        </section>

        {/* 2. Pour qui */}
        <section className="bg-[#ffefea] py-16 md:py-24">
          <div className="container">
            <FadeUpAnimation className="mx-auto max-w-[820px] text-center">
              <p className="text-accent mb-5 text-base font-bold tracking-wider uppercase md:text-lg">
                Devis, relances, mails, rendez-vous
              </p>
              <h2 className="mb-6 max-md:text-[28px]">
                Ces tâches comptent, mais elles vous prennent un temps considérable chaque semaine.
              </h2>
              <p className="text-paragraph mx-auto max-w-[620px] text-lg leading-relaxed">
                Les agents IA peuvent en prendre une partie en charge. Je vous apprends à les mettre en place vous-même.
              </p>
            </FadeUpAnimation>
          </div>
        </section>

        {/* 3. Ce que vous apprendrez à automatiser */}
        <section className="bg-white py-16 md:py-24">
          <div className="container">
            <FadeUpAnimation className="mx-auto mb-10 max-w-[640px] text-center md:mb-14">
              <h2 className="max-md:text-[28px]">
                Ce que vous apprendrez à <span className="text-accent">automatiser</span>
              </h2>
            </FadeUpAnimation>
            <FadeUpAnimation className="mx-auto max-w-[900px]">
              <div className="rounded-medium shadow-box overflow-hidden border border-gray-200 bg-white">
                <div className="bg-gray hidden grid-cols-[1fr_2fr] gap-8 px-10 py-4 md:grid">
                  <p className="text-paragraph-light text-xs font-medium tracking-wider uppercase">Domaine</p>
                  <p className="text-paragraph-light text-xs font-medium tracking-wider uppercase">
                    Exemples d’automatisations
                  </p>
                </div>
                <ul className="divide-y divide-gray-100">
                  {TASKS.map((t) => (
                    <li
                      key={t.domain}
                      className="grid gap-2 px-6 py-6 md:grid-cols-[1fr_2fr] md:gap-8 md:px-10 md:py-7">
                      <p className="font-jakarta text-paragraph leading-snug font-bold">{t.domain}</p>
                      <p className="text-paragraph leading-relaxed">{t.examples}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-paragraph mt-8 flex items-center justify-center gap-2 text-center font-medium">
                <span className="text-accent">
                  <CheckIcon />
                </span>
                L’IA travaille pour vous, il ne vous reste plus qu’à relire.
              </p>
            </FadeUpAnimation>
          </div>
        </section>

        {/* 4. Comment ça se passe */}
        <section className="bg-gray py-16 md:py-24">
          <div className="container">
            <FadeUpAnimation className="mx-auto mb-10 max-w-[640px] text-center md:mb-14">
              <h2 className="max-md:text-[28px]">
                Comment ça se <span className="text-accent">passe</span>
              </h2>
            </FadeUpAnimation>
            <ol className="mx-auto max-w-[900px] space-y-4">
              {STEPS.map((s, i) => (
                <FadeUpAnimation key={s.title}>
                  <li className="rounded-medium flex items-start gap-5 bg-white p-6 md:gap-8 md:px-10 md:py-8">
                    <span className="text-accent font-jakarta w-8 shrink-0 text-center text-[32px] leading-none font-bold tabular-nums md:text-[40px]">
                      {i + 1}
                    </span>
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <p className="font-jakarta text-paragraph text-[1.05rem] leading-snug font-bold">{s.title}</p>
                        {s.tag && (
                          <span className="bg-secondary/10 text-secondary inline-flex rounded-full px-3 py-1 text-xs font-medium">
                            {s.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-paragraph leading-relaxed">{s.desc}</p>
                    </div>
                  </li>
                </FadeUpAnimation>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Financement + 6. En pratique */}
        <section className="bg-white pt-16 md:pt-24">
          <div className="container">
            <div className="mx-auto grid max-w-[900px] gap-6 md:grid-cols-2 md:gap-8">
              <FadeUpAnimation className="rounded-medium flex flex-col bg-[#ffefea] p-8 md:p-10">
                <h2 className="mb-6 text-[28px]! leading-tight! md:text-[34px]!">
                  <span className="text-accent">0 €</span> de votre poche
                </h2>
                <p className="font-jakarta text-paragraph mb-4 text-lg leading-snug font-bold">
                  Prise en charge à 100 % par votre fonds de formation
                </p>
                <ul className="mb-8 flex flex-wrap gap-2">
                  {['FAFCEA', 'AGEFICE', 'FIF-PL', '…'].map((f) => (
                    <li key={f} className="text-paragraph rounded-full bg-white px-3.5 py-1.5 text-sm font-medium">
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="text-paragraph mt-auto flex items-start gap-3 border-t border-[#e8c4b8]/60 pt-6 leading-relaxed">
                  <span className="text-accent mt-1 shrink-0">
                    <CheckIcon />
                  </span>
                  <span>
                    <span className="font-semibold">Aucun dossier à remplir :</span> je le monte pour vous.
                  </span>
                </p>
              </FadeUpAnimation>
              <FadeUpAnimation className="rounded-medium shadow-box border border-[#f1f1f1] bg-white p-8 md:p-10">
                <h2 className="mb-6 text-[28px]! leading-tight! md:text-[34px]!">En pratique</h2>
                <ul className="space-y-4">
                  {PRACTICAL.map((p) => (
                    <li key={p.label} className="flex items-start gap-3">
                      <span className="text-accent mt-1 shrink-0">
                        <CheckIcon />
                      </span>
                      <p className="leading-relaxed">
                        <span className="text-paragraph font-semibold">{p.label} : </span>
                        <span className="text-paragraph">{p.value}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </FadeUpAnimation>
            </div>
            <div className="mt-10 md:mt-14">
              <BookingButton />
            </div>
          </div>
        </section>

        {/* 7. Le formateur */}
        <section className="bg-white pt-16 md:pt-24">
          <div className="container">
            <FadeUpAnimation className="rounded-medium shadow-box mx-auto flex max-w-[760px] items-center gap-8 border border-[#f1f1f1] bg-white p-8 max-sm:flex-col max-sm:text-center md:gap-10 md:p-10">
              <Image
                src="/images/justin_warambourg_headshot_may26.png"
                alt="Justin Warambourg"
                width={176}
                height={176}
                className="h-36 w-36 shrink-0 rounded-full object-cover md:h-44 md:w-44"
              />
              <div>
                <p className="text-paragraph-light mb-2 text-xs font-medium tracking-wider uppercase">
                  Votre formateur
                </p>
                <p className="font-jakarta text-paragraph mb-3 text-2xl font-bold">Justin</p>
                <p className="text-paragraph leading-relaxed">
                  J’ai plus de 50 heures de formation à mon actif, et j’ai déjà aidé de nombreux artisans,
                  auto-entrepreneurs et TPE à utiliser les agents IA pour gagner du temps au quotidien.
                </p>
              </div>
            </FadeUpAnimation>
          </div>
        </section>

        {/* 8. FAQ */}
        <Faq anchorId="faq" dict={{ faq: FAQ }} />

        {/* 9. Appel à l'action final */}
        <section className="bg-[#ffefea] py-16 md:py-24">
          <div className="container">
            <FadeUpAnimation className="mx-auto max-w-[760px] space-y-8 text-center">
              <h2 className="max-md:text-[28px]">
                Quelles tâches pourriez-vous ne plus faire à la main ? Parlons-en 20 minutes.
              </h2>
              <BookingButton />
            </FadeUpAnimation>
          </div>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  )
}
