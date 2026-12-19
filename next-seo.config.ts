import type { SeoProps } from '@src/components/Seo';

export const url =
  process.env.NODE_ENV === 'production'
    ? `https://${process.env.NEXT_PUBLIC_URL || 'www.isitayush.dev'}`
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
        alt: "This is me. I mean it's not me but I could'nt find a better logo.",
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
