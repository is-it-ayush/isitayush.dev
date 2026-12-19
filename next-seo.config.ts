import type { SeoProps } from '@src/components/Seo';

const rawHost = (process.env.NEXT_PUBLIC_URL || 'isitayush.dev')
  .replace(/^https?:\/\//, '')
  .replace(/\/+$/, '');

export const url =
  process.env.NODE_ENV === 'production'
    ? `https://${rawHost}`
    : 'http://localhost:3000';

const seo: SeoProps = {
  titleTemplate: '%s | Ayush Gupta',
  defaultTitle: 'Ayush Gupta',
  description:
    'Ayush Gupta — building across systems, infra, software & hardware. Blogs & projects.',
  additionalMetaTags: [
    {
      name: 'keywords',
      content:
        'ayush, ayush gupta, isitayush, systems, infra, hardware, software, blogs, projects, isitayush.dev',
    },
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: url,
    siteName: 'Ayush Gupta',
    images: [
      {
        url: `${url}/og/default.png`,
        width: 1200,
        height: 630,
        alt: 'Ayush Gupta — systems, infra, software & hardware',
      },
    ],
  },
  twitter: {
    handle: '@is_it_ayush',
    site: '@is_it_ayush',
    cardType: 'summary_large_image',
  },
};

export default seo;
