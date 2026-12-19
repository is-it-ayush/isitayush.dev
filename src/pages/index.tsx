import { useEffect } from 'react';
import type { GetStaticPropsContext } from 'next';
import { generateRobotsTxt, generateSitemap, k } from '@src/lib/utils';
import { allEntries } from '@src/lib/content';
import { Page } from '@src/components/ui/Page';
import { Button } from '@src/components/ui/Button';
import { NextSeo } from '@src/components/Seo';
import { toast } from '@src/lib/useToast';
import Link from 'next/link';
import { CalendarClock, KeyRound, Mail } from 'lucide-react';
import { Github, Linkedin, XLogo } from '@src/components/ui/BrandIcons';
import { AgeCounter } from '@src/components/fragments/AgeCounter';
import { getAlternateLinks, localizedUrl, useI18n } from '@src/i18n';
import { url } from '../../next-seo.config';

const gpgCommand = `curl -fsSL ${url}/gpg | gpg --import`;

export default function Landing() {
  const { locale, t, meta } = useI18n();
  const canonicalUrl = localizedUrl(url, '/', locale);

  useEffect(() => {
    k();
  }, []);

  const copyGpgCommand = async () => {
    try {
      await navigator.clipboard.writeText(gpgCommand);
      toast({
        title: t.home.gpgCopiedTitle,
        description: gpgCommand,
      });
    } catch {
      toast({
        title: t.home.gpgFallbackTitle,
        description: gpgCommand,
      });
    }
  };

  return (
    <Page className="flex flex-row items-center justify-center gap-8">
      <NextSeo
        description={t.seo.defaultDescription}
        canonical={canonicalUrl}
        alternates={getAlternateLinks(url, '/')}
        openGraph={{ url: canonicalUrl, locale: meta.ogLocale }}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Ayush Gupta',
            alternateName: 'isitayush',
            url: canonicalUrl,
            email: 'mailto:work@isitayush.dev',
            sameAs: [
              'https://github.com/is-it-ayush',
              'https://x.com/is_it_ayush',
              'https://www.linkedin.com/in/isitayush/',
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Ayush Gupta',
            url: canonicalUrl,
            inLanguage: meta.intlLocale,
          },
        ]}
      />
      <h1 className="sr-only">Ayush Gupta</h1>
      <ul className="flex flex-col list-none w-fit text-4xl font-light border-2 border-transparent text-black p-3  dark:text-white">
        <li>a</li>
        <li>y</li>
        <li>u</li>
        <li>s</li>
        <li>h</li>
        <li>.</li>
      </ul>
      <div className="flex flex-col gap-4 max-w-lg">
        <span className="text-sm font-light">{t.home.bio}</span>
        <div className="flex flex-col gap-4 lg:flex-row justify-between font-extralight">
          <AgeCounter />
          <div className="flex flex-row gap-2 lg:justify-end items-center">
            <Link
              href="mailto:work@isitayush.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.email}
            >
              <Mail size={24} />
            </Link>
            <Link
              href="https://github.com/is-it-ayush"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.github}
            >
              <Github size={24} />
            </Link>
            <Link
              href="https://x.com/is_it_ayush"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.x}
            >
              <XLogo size={24} />
            </Link>
            <Link
              href="https://cal.com/isitayush/quick-chat"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.meeting}
            >
              <CalendarClock size={24} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/isitayush/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.linkedin}
            >
              <Linkedin size={24} />
            </Link>
            <Button
              type="button"
              tooltip={t.home.copyGpgTooltip}
              onClick={copyGpgCommand}
              className="cursor-pointer"
            >
              <KeyRound size={24} />
            </Button>
          </div>
        </div>
      </div>
    </Page>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  // pages router workaround to generate a sitemap & robots.txt once
  if ((locale ?? 'en') === 'en') {
    await generateSitemap(allEntries);
    await generateRobotsTxt();
  }

  return {
    props: {},
  };
}
