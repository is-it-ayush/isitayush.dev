import { Noto_Sans_Devanagari, Poppins, Space_Mono } from 'next/font/google';
import seo from '../../next-seo.config';
import { FloatingBreadcrumb, SiteRail } from '@src/components/layout/SiteRail';
import '@src/styles/globals.css';
import { DefaultSeo } from '@src/components/Seo';
import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SessionProvider } from 'next-auth/react';
import { LOCALE_META, LOCALES, useI18n } from '@src/i18n';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@src/components/ui/Toaster';
import { ViewportProbe } from '@src/components/layout/ViewportProbe';
import { ApplicationStateProvider } from '@src/lib/useApplicationState';
import { toast } from '@src/lib/useToast';

const ReactQueryDevtools =
  process.env.NODE_ENV === 'development'
    ? dynamic(
        () =>
          import('@tanstack/react-query-devtools').then(
            (mod) => mod.ReactQueryDevtools,
          ),
        { ssr: false },
      )
    : () => null;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const previousRoute = usePreviousRoute();
  const { locale, t, meta } = useI18n();
  const alternateLocales = LOCALES.filter((loc) => loc !== locale).map(
    (loc) => LOCALE_META[loc].ogLocale,
  );

  // Sync <html lang> immediately on client-side locale switches so screen readers
  // and Devanagari font/numeral rules apply without a full page reload.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // show success toast on sign in.
  useEffect(() => {
    if (router.query.s && router.query.p) {
      toast({
        title: t.auth.signInSuccessTitle,
        description: t.auth.signInSuccessDesc.replace(
          '{provider}',
          String(router.query.p),
        ),
      });
      const pathQuery = Object.entries(router.query).reduce(
        (acc, [key, value]) => {
          if (key !== 's' && key !== 'p') {
            acc += `${key}=${value}&`;
          }
          return acc;
        },
        '',
      );
      router.replace({
        query: pathQuery,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only run on mount
  }, [router.isReady]);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider session={pageProps.session} refetchOnWindowFocus={false}>
        <ApplicationStateProvider>
          <Head>
            <link rel="icon" href="/favicon.ico" sizes="any" />
            <link
              rel="icon"
              type="image/png"
              sizes="32x32"
              href="/favicon-32x32.png"
            />
            <link
              rel="icon"
              type="image/png"
              sizes="16x16"
              href="/favicon-16x16.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href="/apple-touch-icon.png"
            />
            <link
              rel="alternate"
              type="application/rss+xml"
              title="Entries | Ayush Gupta"
              href="/feed.xml"
            />
            <link rel="pgpkey" href="/gpg" />
            <meta
              name="theme-color"
              content="#080808"
              media="(prefers-color-scheme: dark)"
            />
            <meta
              name="theme-color"
              content="#f8f8f6"
              media="(prefers-color-scheme: light)"
            />
          </Head>
          <DefaultSeo
            {...seo}
            description={t.seo.defaultDescription}
            openGraph={{
              ...seo.openGraph,
              locale: meta.ogLocale,
              alternateLocales,
            }}
          />
          <div
            className={`${poppins.variable} ${notoDevanagari.variable} ${spaceMono.variable} font-sans flex min-h-screen w-full flex-col overflow-x-clip bg-[var(--bg)] text-[var(--fg)]`}
          >
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:border focus:border-[var(--strong)] focus:bg-[var(--bg)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--fg)]"
            >
              Skip to content
            </a>
            <SiteRail />
            <FloatingBreadcrumb previousRoute={previousRoute} />
            <ViewportProbe />
            <div className="flex min-h-screen w-full flex-1 flex-col lg:pr-[44px]">
              <Component key={router.asPath} {...pageProps} />
              {router.pathname !== '/' && (
                <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] px-4 pb-16 pt-4 text-xs text-[var(--muted)] sm:px-6 lg:pb-4">
                  <div className="flex items-center gap-4 font-mono">
                    <Link
                      href="/blog"
                      className="border-b border-transparent pb-0.5 transition-colors hover:border-[var(--spot-text)] hover:text-[var(--fg)]"
                    >
                      {t.nav.blog}
                    </Link>
                    <Link
                      href="/projects"
                      className="border-b border-transparent pb-0.5 transition-colors hover:border-[var(--spot-text)] hover:text-[var(--fg)]"
                    >
                      {t.nav.projects}
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="hidden font-sans text-xs tracking-normal md:inline">
                      {t.nav.taxId}
                    </span>
                    <span className="hidden text-[var(--line)] md:inline">
                      ·
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.04em]">
                      09DWLPG6152H1Z9
                    </span>
                  </div>
                </footer>
              )}
            </div>
          </div>
        </ApplicationStateProvider>
      </SessionProvider>
      <ReactQueryDevtools position="bottom" buttonPosition="bottom-left" />
      <Toaster />
    </QueryClientProvider>
  );
}

// https://github.com/vercel/next.js/discussions/36723#discussioncomment-2698954
export const usePreviousRoute = () => {
  const router = useRouter();

  const [previousRoute, setPreviousRoute] = useState<string | null>(null);

  useEffect(() => {
    const onRouteChangeStart = () => setPreviousRoute(router.asPath);
    router.events?.on('routeChangeStart', onRouteChangeStart);
    return () => router.events?.off('routeChangeStart', onRouteChangeStart);
  }, [router]);

  return previousRoute;
};
