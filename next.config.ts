import type { NextConfig } from 'next'

const CLOUDFLARE_IMAGES_HASH =
  process.env.CLOUDFLARE_IMAGES_ACCOUNT_HASH || 'byE6BTe9lNqo21V57n4aPQ'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagedelivery.net',
        pathname: `/${CLOUDFLARE_IMAGES_HASH}/**`,
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cadencenv.com',
        pathname: '/wp-content/**',
      },
    ],
  },
  async redirects() {
    // Keep visitors on-site. Do not redirect /rentals or builder hubs to RealScout —
    // those pages live in this app (Search Console "Page with redirect" + traffic retention).
    return [
      { source: '/black-friday', destination: '/incentives', permanent: true },
      {
        source: '/lifestyle/shopping-entertainment',
        destination: '/lifestyle/shopping',
        permanent: true,
      },
      {
        source: '/lifestyle/shopping-entertainment/:slug',
        destination: '/lifestyle/shopping/:slug',
        permanent: true,
      },
      {
        source: '/cadence-animal-hospital',
        destination: '/lifestyle/animal-hospital',
        permanent: true,
      },
      // Soft 404 cleanup for tooling paths Google may discover
      { source: '/admin', destination: '/', permanent: false },
      { source: '/admin/:path*', destination: '/', permanent: false },
    ]
  },
  async rewrites() {
    return [
      { source: '/beazer', destination: '/communities/beazer' },
      {
        source: '/beazer/:community',
        destination: '/communities/beazer/:community',
      },
      {
        source: '/century-communities',
        destination: '/communities/century-communities',
      },
      {
        source: '/century-communities/:community',
        destination: '/communities/century-communities/:community',
      },
      { source: '/dr-horton', destination: '/communities/dr-horton' },
      {
        source: '/dr-horton/:community',
        destination: '/communities/dr-horton/:community',
      },
      { source: '/lennar', destination: '/communities/lennar' },
      {
        source: '/lennar/:community',
        destination: '/communities/lennar/:community',
      },
      {
        source: '/richmond-american-homes',
        destination: '/communities/richmond-american-homes',
      },
      {
        source: '/richmond-american-homes/:community',
        destination: '/communities/richmond-american-homes/:community',
      },
      {
        source: '/storybook-homes',
        destination: '/communities/storybook-homes',
      },
      {
        source: '/storybook-homes/:community',
        destination: '/communities/storybook-homes/:community',
      },
      { source: '/taylorm', destination: '/communities/taylorm' },
      {
        source: '/taylorm/:community',
        destination: '/communities/taylorm/:community',
      },
      { source: '/woodside-homes', destination: '/communities/woodside-homes' },
      {
        source: '/woodside-homes/:community',
        destination: '/communities/woodside-homes/:community',
      },
      { source: '/harmony-homes', destination: '/communities/harmony-homes' },
      {
        source: '/harmony-homes/:community',
        destination: '/communities/harmony-homes/:community',
      },
      { source: '/toll-brothers', destination: '/communities/toll-brothers' },
      {
        source: '/toll-brothers/:community',
        destination: '/communities/toll-brothers/:community',
      },
      {
        source: '/american-homes-4-rent/:community',
        destination: '/communities/american-homes-4-rent/:community',
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "script-src https://widgetbe.com https://*.widgetbe.com 'self' 'unsafe-inline' 'unsafe-eval' https://em.realscout.com https://www.realscout.com https://calendly.com https://assets.calendly.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://connect.facebook.net https://js.stripe.com",
              "connect-src https://widgetbe.com https://*.widgetbe.com 'self' https: https://em.realscout.com https://www.realscout.com https://calendly.com https://assets.calendly.com https://www.google-analytics.com https://www.google.com https://googleads.g.doubleclick.net https://www.facebook.com https://connect.facebook.net",
              "frame-src https://widgetbe.com https://*.widgetbe.com 'self' https: https://calendly.com https://js.stripe.com",
              "style-src 'self' 'unsafe-inline' https://assets.calendly.com",
              "img-src https://widgetbe.com https://*.widgetbe.com 'self' data: blob: https:",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

export default nextConfig
