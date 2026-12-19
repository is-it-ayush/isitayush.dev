import { Poppins } from 'next/font/google';
import seo from '../../next-seo.config';
import { ThemeButton } from '@src/components/fragments/ThemeButton';
import '@src/styles/globals.css';
import { AnimatePresence } from 'framer-motion';
import { DefaultSeo } from '@src/components/Seo';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SessionProvider } from 'next-auth/react';
import { AuthButtons } from '@src/components/fragments/AuthButtons';
import { LocaleSwitcher } from '@src/components/fragments/LocaleSwitcher';
import { useI18n } from '@src/i18n';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@src/components/ui/Toaster';
import { ApplicationStateProvider } from '@src/lib/useApplicationState';
import { toast } from '@src/lib/useToast';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});
const font = Poppins({
  subsets: ['latin', 'devanagari'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
});

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const previousRoute = usePreviousRoute();
  const { t, meta } = useI18n();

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
      <SessionProvider session={pageProps.session}>
        <ApplicationStateProvider>
          <Head>
            <link
              rel="apple-touch-icon"
              sizes="57x57"
              href="/apple-icon-57x57.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="60x60"
              href="/apple-icon-60x60.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="72x72"
              href="/apple-icon-72x72.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="76x76"
              href="/apple-icon-76x76.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="114x114"
              href="/apple-icon-114x114.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="120x120"
              href="/apple-icon-120x120.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="144x144"
              href="/apple-icon-144x144.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="152x152"
              href="/apple-icon-152x152.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href="/apple-icon-180x180.png"
            />
            <link
              rel="icon"
              type="image/png"
              sizes="192x192"
              href="/android-icon-192x192.png"
            />
            <link
              rel="icon"
              type="image/png"
              sizes="32x32"
              href="/favicon-32x32.png"
            />
            <link
              rel="icon"
              type="image/png"
              sizes="96x96"
              href="/favicon-96x96.png"
            />
            <link
              rel="icon"
              type="image/png"
              sizes="16x16"
              href="/favicon-16x16.png"
            />
            <link rel="manifest" href="/manifest.json" />
            <link
              rel="alternate"
              type="application/rss+xml"
              title="Entries | Ayush Gupta"
              href="/feed.xml"
            />
            <link rel="pgpkey" href="/gpg" />
            <meta name="msapplication-TileColor" content="#ffffff" />
            <meta
              name="msapplication-TileImage"
              content="/ms-icon-144x144.png"
            />
            <meta name="theme-color" content="#000000" />
          </Head>
          <DefaultSeo
            {...seo}
            description={t.seo.defaultDescription}
            openGraph={{
              ...seo.openGraph,
              locale: meta.ogLocale,
            }}
          />
          <main
            className={`relative flex min-h-screen ${font.className} w-full justify-center p-10 bg-[#E8E8E8] dark:bg-black dark:text-white`}
          >
            <div className="fixed left-[50%] top-5 z-5 flex w-[90%] translate-x-[-50%] flex-row items-center justify-between bg-[#E8E8E8]/20 drop-shadow-lg backdrop-blur-[5px] dark:bg-black/5">
              <div className="flex flex-row space-x-2">
                <div className="border-2 border-black dark:border-white"></div>
                <Link href="/" className="text-sm font-light">
                  ayush.
                </Link>
              </div>
              {router.pathname !== '/' && previousRoute && (
                <button
                  className="hidden lg:flex flex-row"
                  onClick={() => {
                    router.back();
                  }}
                >
                  <span className="text-sm font-light">{t.nav.back}</span>
                </button>
              )}
              <div className="flex flex-row items-center gap-4">
                <LocaleSwitcher />
                <AuthButtons />
                <ThemeButton />
              </div>
            </div>
            <AnimatePresence>
              <Component {...pageProps} />
            </AnimatePresence>
            <div className="fixed left-[50%] bottom-5 z-5 flex w-[90%] translate-x-[-50%] flex-row items-center justify-between bg-[#E8E8E8]/20 drop-shadow-lg backdrop-blur-[5px] dark:bg-black/5">
              <div className="flex flex-row w-full justify-between">
                <div className="flex flex-row gap-2">
                  <div className="border-2 border-black dark:border-white"></div>
                  <Link
                    href="/projects"
                    className="underline text-sm font-light"
                  >
                    {t.nav.projects}
                  </Link>
                  <Link href="/blog" className="underline text-sm font-light">
                    {t.nav.blog}
                  </Link>
                </div>
                <div className="flex flex-row gap-2 w-fit">
                  <span className="text-sm font-light">09DWLPG6152H1Z9</span>
                  <span className="text-sm font-semibold hidden md:flex">
                    {t.nav.taxId}
                  </span>
                </div>
              </div>
            </div>
          </main>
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
