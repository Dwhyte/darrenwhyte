import type { Company } from '~~/content/work'
import { site } from '~~/content/site'
export function usePortfolioSeo(company?: Company) {
  const base = 'https://darrenwhyte.com'
  const title = company
    ? company.co + ' · ' + company.outcome + ' · Darren Whyte'
    : 'Darren Whyte · Product engineer, embedded with customers'
  const description =
    company?.goal ??
    'Darren Whyte is a product engineer in Fort Lauderdale who builds software customers love using. AI agent tools at Sema4.ai, the PartnrUp interface and more.'
  const url = base + (company ? '/work/' + company.id : '/')
  const image = base + '/og/' + (company?.id ?? 'home') + '.png'
  useHead({ title, titleTemplate: '%s', link: [{ rel: 'canonical', href: url }] })
  useSeoMeta({
    description,
    ogType: company ? 'website' : 'profile',
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogSiteName: 'Darren Whyte',
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterImage: image,
  })
  const person = { '@id': base + '/#darren' }
  useSchemaOrg([
    definePerson({
      ...person,
      name: 'Darren J Whyte',
      url: base,
      jobTitle: 'Product engineer',
      sameAs: [site.linkedin, site.github],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Fort Lauderdale',
        addressRegion: 'FL',
        addressCountry: 'US',
      },
      knowsAbout: [
        'Product engineering',
        'AI agent tools',
        'TypeScript',
        'React',
        'Vue 3',
        'Customer adoption',
      ],
    }),
    defineWebSite({ name: 'Darren Whyte', url: base }),
    company
      ? defineArticle({ headline: title, description, url, author: person, image })
      : defineWebPage({ '@type': 'ProfilePage', name: title, url, mainEntity: person }),
  ])
}
