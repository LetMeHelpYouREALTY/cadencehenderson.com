/**
 * Shared sitemap data for XML sitemap (route handler) and optional reuse.
 * Single source of truth for URLs included in sitemap.xml.
 */

import {
  ALL_CADENCE_COMMUNITIES,
  CADENCE_BUILDER_HUBS,
} from './cadence-nv-catalog'
import { CADENCE_NEWS_FALLBACK } from './cadence-news-fallback'

export const SITEMAP_BASE_URL = 'https://www.cadencehenderson.com'

const BUILDERS = [
  'beazer-homes',
  'century-communities',
  'dr-horton',
  'lennar',
  'richmond-american',
  'storybook-homes',
  'taylor-morrison',
  'woodside-homes',
] as const

const LIFESTYLE_PAGES = [
  '/lifestyle/events',
  '/lifestyle/parks-trails',
  '/lifestyle/parks-trails/pocket-parks',
  '/lifestyle/schools',
  '/lifestyle/shopping',
  '/lifestyle/shopping/restaurants',
  '/lifestyle/shopping/entertainment',
  '/lifestyle/shopping/activities',
  '/lifestyle/amenities',
  '/lifestyle/community',
  '/lifestyle/animal-hospital',
] as const

const RESOURCE_PAGES = [
  '/find-your-home',
  '/incentives',
  '/apartments',
  '/ascend',
  '/avela-luxury-apartments',
  '/elysian',
  '/american-homes-4-rent',
  '/media',
  '/realtors/life-at-cadence',
  '/realtors/realtor-toolkit',
  '/disclaimer',
] as const

const COMMUNITY_DIRECTORY_PAGES = [
  '/communities',
  ...CADENCE_BUILDER_HUBS.map((hub) => `/communities/${hub.slug}`),
  ...ALL_CADENCE_COMMUNITIES.map((community) => community.cadencePath),
]

export type SitemapEntry = {
  url: string
  /** Only set when the page has its own stored date; omitted otherwise. */
  lastModified?: Date
  changeFrequency: 'daily' | 'weekly' | 'monthly'
  priority: number
}

/**
 * Paths that permanently redirect elsewhere. Do not list these in sitemap.xml
 * (Search Console "Page with redirect").
 */
const REDIRECTED_PATH =
  /^\/(black-friday|lifestyle\/shopping-entertainment(\/.*)?|cadence-animal-hospital)$/

export function getSitemapEntries(): SitemapEntry[] {
  const base = SITEMAP_BASE_URL
  const RENTAL_COMMUNITIES = ['american-homes', 'element-12', 'adler'] as const

  const mainPages: SitemapEntry[] = [
    { url: base, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/new-homes`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/rentals`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/lifestyle`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/news`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/realtors`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/maps`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/residents`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/gallery`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/faqs`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/past-homesales`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/sell-in-cadence`, changeFrequency: 'weekly', priority: 0.85 },
  ]

  const rentalPages: SitemapEntry[] = RENTAL_COMMUNITIES.map((slug) => ({
    url: `${base}/rentals/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const lifestyle: SitemapEntry[] = LIFESTYLE_PAGES.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const builderPages: SitemapEntry[] = BUILDERS.map((slug) => ({
    url: `${base}/new-homes/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const resourcePages: SitemapEntry[] = RESOURCE_PAGES.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const uniqueCommunityPaths = [...new Set(COMMUNITY_DIRECTORY_PAGES)]
  const communityPages: SitemapEntry[] = uniqueCommunityPaths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const newsArticlePages: SitemapEntry[] = CADENCE_NEWS_FALLBACK.map(
    (article) => ({
      url: `${base}/news/${article.slug}`,
      lastModified: new Date(article.dateIso),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })
  )

  return [
    ...mainPages,
    ...rentalPages,
    ...lifestyle,
    ...builderPages,
    ...resourcePages,
    ...communityPages,
    ...newsArticlePages,
  ].filter((e) => !REDIRECTED_PATH.test(e.url.slice(base.length)))
}
