import { useEffect, useRef, useState } from 'react';
import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next';
import Link from 'next/link';
import { compareDesc } from 'date-fns';
import { generateRobotsTxt, generateSitemap, k } from '@src/lib/utils';
import { allEntries, getEntriesForLocale } from '@src/lib/content';
import { BenchCanvas } from '@src/components/bench/BenchCanvas';
import { AgeCounter } from '@src/components/fragments/AgeCounter';
import { JuneSheet } from '@src/components/fragments/JuneSheet';
import { NextSeo } from '@src/components/Seo';
import { toast } from '@src/lib/useToast';
import { useApplicationState } from '@src/lib/useApplicationState';
import { type Pigment } from '@src/lib/pigments';
import { SIG_A, SIG_C, d } from '@src/lib/signals';
import {
  formatCompactDate,
  getAlternateLinks,
  localizeDigits,
  localizedUrl,
  useI18n,
  type Locale,
} from '@src/i18n';
import { url } from '../../next-seo.config';

const T5 = [
  73, 67, 77, 70, 92, 78, 16, 69, 93, 73, 95, 77, 67, 95, 73, 64, 73, 73, 0,
];
const T6 = [
  88, 78, 95, 66, 64, 78, 94, 73, 78, 12, 94, 91, 93, 87, 79, 11, 73, 67, 73,
  78, 87, 79, 79, 2,
];

const gpgCommand = `curl -fsSL ${url}/gpg | gpg --import`;

const CAT_WORD_BY_LOCALE: Record<Locale, string> = {
  en: 'cats',
  hi: 'बिल्लियाँ',
  bn: 'বিড়াল',
  mr: 'मांजरी',
  te: 'పిల్లులు',
  ta: 'பூனைகள்',
  gu: 'બિલાડીઓ',
  kn: 'ಬೆಕ್ಕುಗಳು',
  ml: 'പൂച്ചകൾ',
  pa: 'ਬਿੱਲੀਆਂ',
};

function renderBioWithJune(
  bio: string,
  locale: Locale,
  onOpenJune: () => void,
) {
  const word = CAT_WORD_BY_LOCALE[locale];
  const idx = word ? bio.indexOf(word) : -1;
  if (idx === -1) return bio;
  return (
    <>
      {bio.slice(0, idx)}
      <button
        type="button"
        onClick={onOpenJune}
        title="meet june."
        className="cursor-pointer border-b border-[var(--strong)] font-inherit text-inherit transition-colors hover:border-[var(--spot-text)] hover:text-[var(--spot-text)]"
      >
        {word}
      </button>
      {bio.slice(idx + word.length)}
    </>
  );
}

export default function Landing({
  recentEntries,
  totalEntries,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { locale, t, meta } = useI18n();
  const [appState, setAppState] = useApplicationState();
  const [juneOpen, setJuneOpen] = useState(false);
  const tapRef = useRef({ count: 0, lastAt: 0 });
  const canonicalUrl = localizedUrl(url, '/', locale);
  const countStr = localizeDigits(
    String(totalEntries).padStart(2, '0'),
    locale,
  );

  const onBadgeTap = () => {
    const now = Date.now();
    const state = tapRef.current;
    if (now - state.lastAt > 650) {
      state.count = 1;
    } else {
      state.count += 1;
    }
    state.lastAt = now;
    if (state.count >= 3) {
      state.count = 0;
      window.dispatchEvent(new CustomEvent(SIG_C));
      toast({
        title: d(T5),
        description: d(T6),
      });
    }
  };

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

  const handleModePigment = (next: Pigment) => {
    if (!appState.manualPigment) {
      setAppState({ pigment: next });
    }
  };

  const linkClass =
    'cursor-pointer border-b border-transparent pb-0.5 font-mono text-xs tracking-[0.03em] text-[var(--muted)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--fg)]';

  return (
    <main
      id="main-content"
      className="grid min-h-[100dvh] w-full flex-1 grid-cols-1 overflow-x-clip lg:h-[100dvh] lg:min-h-[600px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
    >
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

      {/* Left: Interactive 10-bench canvas + bio + uniform link row */}
      <section className="flex min-h-0 min-w-0 flex-col justify-between border-b border-[var(--line)] lg:border-b-0 lg:border-r">
        <BenchCanvas
          nativeName={t.home.nativeName}
          pigment={appState.pigment}
          onSelectModePigment={handleModePigment}
        />
        <div className="flex shrink-0 flex-col gap-3 border-t border-[var(--line)] px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
          <p className="max-w-[48ch] font-sans text-sm leading-7 tracking-normal text-[var(--fg)]">
            {renderBioWithJune(t.home.bio, locale, () => setJuneOpen(true))}
          </p>
          <nav
            aria-label="Primary links"
            className="flex flex-wrap items-baseline gap-x-4 gap-y-2"
          >
            <Link href="/blog" className={linkClass}>
              /blog
            </Link>
            <Link href="/projects" className={linkClass}>
              /projects
            </Link>
            <a
              href="https://github.com/is-it-ayush"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.github}
              className={linkClass}
            >
              github
            </a>
            <a
              href="https://x.com/is_it_ayush"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.x}
              className={linkClass}
            >
              x
            </a>
            <a
              href="https://www.linkedin.com/in/isitayush/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.social.linkedin}
              className={linkClass}
            >
              linkedin
            </a>
            <a
              href="https://cal.com/isitayush/quick-chat"
              target="_blank"
              rel="noopener noreferrer"
              title={t.home.social.meeting}
              aria-label={`cal — ${t.home.social.meeting}`}
              className={linkClass}
            >
              cal
            </a>
            <a
              href="mailto:work@isitayush.dev"
              aria-label={t.home.social.email}
              className={linkClass}
            >
              email
            </a>
            <button
              type="button"
              onClick={copyGpgCommand}
              title={t.home.copyGpgTooltip}
              className={linkClass}
            >
              gpg
            </button>
          </nav>
        </div>
      </section>

      {/* Right: Unbroken spot pigment datasheet panel */}
      <section className="flex min-h-0 min-w-0 flex-col justify-between bg-[var(--spot)] px-4 pb-16 pt-5 text-[var(--spot-ink)] transition-colors duration-200 sm:px-6 lg:px-7 lg:py-5">
        <div>
          <ul className="list-none border-t border-[var(--spot-line)] p-0">
            {recentEntries.map((entry, idx) => (
              <li
                key={entry.slugId}
                className="border-b border-[var(--spot-line)]"
              >
                <Link
                  href={entry.slug}
                  className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-2.5 gap-y-0.5 py-2.5 transition-opacity hover:opacity-75 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:gap-x-3 sm:py-3"
                >
                  <span className="font-sans text-xs font-semibold tabular-nums tracking-normal opacity-95">
                    {localizeDigits(String(idx + 1).padStart(2, '0'), locale)}
                  </span>
                  <span className="min-w-0 font-sans text-sm leading-snug tracking-normal">
                    {entry.title}
                  </span>
                  <span className="col-start-2 whitespace-nowrap font-sans text-xs tabular-nums tracking-normal opacity-90 sm:col-start-3">
                    {formatCompactDate(entry.publishedAt, locale)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/blog"
            className="mt-3 inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-sans text-xs tracking-normal opacity-95 transition-opacity hover:border-current hover:opacity-100"
          >
            {t.home.allPosts.replace('{count}', countStr)}
          </Link>
        </div>

        {/* Intentional negative-space void */}
        <div className="flex min-h-[72px] flex-1 flex-col items-center justify-center gap-3 py-4 lg:py-3">
          <button
            type="button"
            onClick={onBadgeTap}
            aria-label={`${countStr} published entries`}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--spot-ink)] font-sans text-base font-semibold tabular-nums tracking-normal transition-transform active:scale-95 sm:h-[52px] sm:w-[52px] sm:text-lg"
          >
            {countStr}
          </button>
          <div
            className="text-center font-sans text-sm tracking-[0.08em] opacity-95 sm:text-base sm:tracking-[0.14em]"
            aria-hidden="true"
          >
            अ · অ · அ · అ · અ · ಅ · അ · ਅ
          </div>
        </div>

        {/* Open hairline title strip */}
        <div className="flex shrink-0 flex-col border-t border-[var(--spot-ink)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--spot-line)] pb-2 pt-2.5">
            <span className="font-sans text-[13px] font-semibold tracking-normal">
              {t.home.domains}
            </span>
            <span className="font-mono text-[10px] tracking-[0.06em] opacity-90">
              ISITAYUSH.DEV
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5">
            <div className="flex flex-col gap-0.5">
              <strong className="font-sans text-xs font-semibold tracking-normal">
                {t.nav.taxId}
              </strong>
              <span className="font-mono text-[11px] tracking-[0.04em]">
                09DWLPG6152H1Z9
              </span>
            </div>
            <div className="shrink-0 text-right">
              <AgeCounter
                precision="full"
                className="block font-mono text-base font-bold leading-none tabular-nums sm:text-xl"
              />
              <span className="mt-1 block font-mono text-[9px] tracking-[0.1em] opacity-90">
                AGE / YRS
              </span>
            </div>
          </div>
        </div>
      </section>
      <JuneSheet
        open={juneOpen}
        onClose={() => setJuneOpen(false)}
        onViewOnBench={() => {
          window.dispatchEvent(new CustomEvent(SIG_A));
        }}
      />
    </main>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const activeLocale = locale ?? 'en';
  if (activeLocale === 'en') {
    await generateSitemap(allEntries);
    await generateRobotsTxt();
  }

  const sorted = getEntriesForLocale(activeLocale).sort(
    (a, b) =>
      compareDesc(new Date(a.publishedAt), new Date(b.publishedAt)) ||
      a.slugId.localeCompare(b.slugId),
  );

  const recentEntries = sorted.slice(0, 3).map((entry) => ({
    slug: entry.slug,
    slugId: entry.slugId,
    title: entry.title,
    publishedAt: entry.publishedAt,
  }));

  return {
    props: {
      recentEntries,
      totalEntries: sorted.length,
    },
  };
}
