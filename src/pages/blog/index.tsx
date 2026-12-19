import { allEntries, getEntriesForLocale } from '@src/lib/content';
import {
  EntryCard,
  type BlogIndexEntry,
} from '@src/components/fragments/EntryCard';
import { Input } from '@src/components/ui/Input';
import { compareDesc } from 'date-fns';
import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next';
import { useMemo, useState } from 'react';
import readingTime from 'reading-time';
import { Separator } from '@src/components/ui/Separator';
import { generateRSSFeed } from '@src/lib/utils';
import { NextSeo } from '@src/components/Seo';
import { Page } from '@src/components/ui/Page';
import {
  getAlternateLinks,
  localizeDigits,
  localizedUrl,
  useI18n,
} from '@src/i18n';
import { url } from '../../../next-seo.config';

type BlogTopic = 'infra' | 'notes' | 'security' | 'web';

const TOPIC_TABS: { id: BlogTopic | 'all'; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'infra', label: 'infra' },
  { id: 'security', label: 'security' },
  { id: 'web', label: 'web' },
  { id: 'notes', label: 'notes' },
];

const TOPIC_BY_SLUG: Record<string, BlogTopic> = {
  'pay-less-for-internet-on-private-aws-subnet': 'infra',
  'a-subtle-introduction-to-kubernetes': 'infra',
  'ssh-can-do-what': 'security',
  'ssh-vs-gpg': 'security',
  'gpg-and-singing-commits': 'security',
  'split-paragraph-into-lines-with-canvas': 'web',
  'why-i-steer-away-from-libraries-when-i-can': 'web',
};

function getPostTopic(slugId: string): BlogTopic {
  return TOPIC_BY_SLUG[slugId] ?? 'notes';
}

export default function BlogPage({
  entries,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { locale, t, meta } = useI18n();
  const [topic, setTopic] = useState<BlogTopic | 'all'>('all');
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const canonicalUrl = localizedUrl(url, '/blog', locale);
  const homeUrl = localizedUrl(url, '/', locale);

  const topicCounts = useMemo(() => {
    const counts: Record<BlogTopic | 'all', number> = {
      all: entries.length,
      infra: 0,
      security: 0,
      web: 0,
      notes: 0,
    };
    for (const entry of entries) {
      counts[getPostTopic(entry.slugId)] += 1;
    }
    return counts;
  }, [entries]);

  const filteredEntries = useMemo(
    () =>
      entries
        .filter((entry) => {
          if (topic !== 'all' && getPostTopic(entry.slugId) !== topic) {
            return false;
          }
          if (activeTag && !entry.tags.includes(activeTag)) return false;
          const q = search.trim().toLowerCase();
          if (!q) return true;
          return (
            entry.title.toLowerCase().includes(q) ||
            entry.tags.some((tag) =>
              q.split(' ').some((s) => tag.toLowerCase().includes(s)),
            )
          );
        })
        .sort((a, b) => {
          return compareDesc(new Date(a.publishedAt), new Date(b.publishedAt));
        }),
    [entries, topic, search, activeTag],
  );

  // Group posts by year for clean archival scanning
  const groupedByYear = useMemo(() => {
    const groups: {
      year: string;
      items: { entry: BlogIndexEntry; idx: number }[];
    }[] = [];
    filteredEntries.forEach((entry, idx) => {
      const year = String(new Date(entry.publishedAt).getUTCFullYear());
      const last = groups[groups.length - 1];
      if (last && last.year === year) {
        last.items.push({ entry, idx });
      } else {
        groups.push({ year, items: [{ entry, idx }] });
      }
    });
    return groups;
  }, [filteredEntries]);

  const countStr = localizeDigits(
    String(filteredEntries.length).padStart(2, '0'),
    locale,
  );

  const handleToggleTag = (tag: string) => {
    setActiveTag((prev) => (prev === tag ? null : tag));
  };

  return (
    <Page className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 pb-12 pt-16 sm:px-6">
      <NextSeo
        title={t.seo.blogTitle}
        description={t.seo.blogDescription}
        canonical={canonicalUrl}
        alternates={getAlternateLinks(url, '/blog')}
        openGraph={{ url: canonicalUrl, locale: meta.ogLocale }}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Ayush Gupta',
              item: homeUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: t.seo.blogTitle,
              item: canonicalUrl,
            },
          ],
        }}
      />
      <header className="flex items-end justify-between gap-4 border-b border-[var(--strong)] pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-sans text-3xl font-bold tracking-normal text-[var(--fg)]">
            {t.seo.blogTitle}
          </h1>
          <p className="font-sans text-xs tracking-normal text-[var(--muted)]">
            {t.seo.blogDescription}
          </p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--spot-text)] font-sans text-sm font-semibold tabular-nums tracking-normal text-[var(--spot-text)]">
          {countStr}
        </div>
      </header>

      {/* Open hairline topic tabs + compact search */}
      <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <div
            role="tablist"
            aria-label="Filter posts by topic"
            className="flex flex-wrap items-baseline gap-5"
          >
            {TOPIC_TABS.map((tab) => {
              const active = topic === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTopic(tab.id);
                    setActiveTag(null);
                  }}
                  className={`inline-flex min-h-[28px] cursor-pointer items-baseline gap-1.5 border-b-2 pb-1 font-sans text-xs tracking-normal transition-colors ${
                    active
                      ? 'border-[var(--spot-text)] font-medium text-[var(--fg)]'
                      : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[10px] tabular-nums">
                    {localizeDigits(
                      String(topicCounts[tab.id]).padStart(2, '0'),
                      locale,
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          {activeTag && (
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              className="inline-flex min-h-[24px] cursor-pointer items-center border-b border-[var(--spot-text)] pb-0.5 font-mono text-[11px] text-[var(--spot-text)] transition-opacity hover:opacity-75"
            >
              tag: {activeTag} ×
            </button>
          )}
        </div>
        <Input
          aria-label={t.blog.searchPlaceholder}
          placeholder={t.blog.searchPlaceholder}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
          }}
          className="w-full sm:w-52"
        />
      </div>

      <div className="flex flex-col gap-6">
        {groupedByYear.length !== 0 ? (
          groupedByYear.map((group) => (
            <section
              key={group.year}
              aria-label={group.year}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3 border-b border-[var(--strong)] pb-1.5">
                <h2 className="font-sans text-xs font-semibold tabular-nums tracking-normal text-[var(--muted)]">
                  {localizeDigits(group.year, locale)}
                </h2>
              </div>
              <div className="flex flex-col">
                {group.items.map(({ entry, idx }, i) => (
                  <EntryCard
                    key={entry.slugId}
                    entry={entry}
                    search={search}
                    index={idx}
                    activeTag={activeTag}
                    onSelectTag={handleToggleTag}
                  >
                    {i !== group.items.length - 1 && <Separator />}
                  </EntryCard>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="flex min-h-[160px] w-full flex-col items-center justify-center space-y-2 border-y border-[var(--line)]">
            <div className="font-sans text-lg font-medium tracking-normal text-[var(--fg)]">
              {t.blog.noResultsTitle}
            </div>
            <div className="font-sans text-xs tracking-normal text-[var(--muted)]">
              {t.blog.noResultsSubtitle}
            </div>
          </div>
        )}
      </div>
    </Page>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const activeLocale = locale ?? 'en';
  const entries: BlogIndexEntry[] = getEntriesForLocale(activeLocale)
    .sort((a, b) => {
      return compareDesc(new Date(a.publishedAt), new Date(b.publishedAt));
    })
    .map((entry) => ({
      slugId: entry.slugId,
      slug: entry.slug,
      title: entry.title,
      summary: entry.summary,
      publishedAt: entry.publishedAt,
      tags: entry.tags ?? [],
      readingMinutes: entry.body.raw
        ? Math.max(1, Math.round(readingTime(entry.body.raw).minutes))
        : 0,
    }));
  if (activeLocale === 'en') {
    await generateRSSFeed(
      [...allEntries].sort((a, b) => {
        return compareDesc(new Date(a.publishedAt), new Date(b.publishedAt));
      }),
    );
  }
  return {
    props: {
      entries,
    },
  };
}
