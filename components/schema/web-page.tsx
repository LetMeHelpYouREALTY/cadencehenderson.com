import { CONTACT_INFO } from '@/components/cadence/contact-info'

/**
 * WebPage JSON-LD for homepage. Supports indexing and E-E-A-T (author, publisher).
 * Use on the root page only.
 */
export function WebPageSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://www.cadencehenderson.com/#webpage',
    url: 'https://www.cadencehenderson.com',
    name: "New Home Buyer's Agent Cadence Henderson NV 89011 | Dr. Jan Duffy — Buyer Representation",
    description:
      "New homes Cadence Henderson NV 89011. Buyer representation across Cadence builders. Cadence Henderson buyer's agent. Dr. Jan Duffy, Berkshire Hathaway HomeServices.",
    isPartOf: {
      '@type': 'WebSite',
      '@id': 'https://www.cadencehenderson.com/#website',
      name: CONTACT_INFO.siteName,
      url: 'https://www.cadencehenderson.com',
    },
    about: {
      '@type': 'Place',
      name: 'Cadence',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Henderson',
        addressRegion: 'NV',
        addressCountry: 'US',
      },
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: 'https://www.cadencehenderson.com/og-image.jpg',
    },
    datePublished: '2024-01-01',
    inLanguage: 'en-US',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
