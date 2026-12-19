import { allEntries, getEntriesForLocale } from '@src/lib/content';
import { EntryCard, variants } from '@src/components/fragments/EntryCard';
import { Input } from '@src/components/ui/Input';
import { compareDesc } from 'date-fns';
import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Separator } from '@src/components/ui/Separator';
import { generateRSSFeed } from '@src/lib/utils';
import { NextSeo } from '@src/components/Seo';
import { Page } from '@src/components/ui/Page';
import { getAlternateLinks, localizedUrl, useI18n } from '@src/i18n';
import { url } from '../../../next-seo.config';

export default function BlogPage({
  entries,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { locale, t, meta } = useI18n();
  const [search, setSearch] = useState('');
  const canonicalUrl = localizedUrl(url, '/blog', locale);
  const filteredEntries = useMemo(
    () =>
      entries
        .filter((entry) => {
          return (
            entry.title.toLowerCase().includes(search.toLowerCase()) ||
            entry.tags?.some((tag) =>
              search
                .toLowerCase()
                .split(' ')
                .some((s) => tag.toLowerCase().includes(s)),
            )
          );
        })
        .sort((a, b) => {
          return compareDesc(new Date(a.publishedAt), new Date(b.publishedAt));
        }),
    [entries, search],
  );

  return (
    <Page className="flex flex-col gap-5 h-full mt-20">
      <NextSeo
        title={t.seo.blogTitle}
        description={t.seo.blogDescription}
        canonical={canonicalUrl}
        alternates={getAlternateLinks(url, '/blog')}
        openGraph={{ url: canonicalUrl, locale: meta.ogLocale }}
      />
      <h1 className="sr-only">{t.seo.blogTitle}</h1>
      <div className="flex px-4">
        <Input
          placeholder={t.blog.searchPlaceholder}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
          }}
          className="w-full"
        />
      </div>
      <div className="flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {filteredEntries.length !== 0 ? (
            filteredEntries.map((entry, i) => {
              return (
                <EntryCard key={i} entry={entry} search={search}>
                  {i !== filteredEntries.length - 1 && <Separator />}
                </EntryCard>
              );
            })
          ) : (
            <motion.div
              className="flex flex-col justify-center items-center space-y-2 w-full min-w-[300px] lg:min-w-[400px] min-h-[150px]"
              initial={variants.hidden}
              animate={variants.visible}
              exit={variants.hidden}
              transition={variants.tranistion}
            >
              <div className="text-2xl font-semibold">
                {t.blog.noResultsTitle}
              </div>
              <div className="text-gray-500">{t.blog.noResultsSubtitle}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Page>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const activeLocale = locale ?? 'en';
  const entries = getEntriesForLocale(activeLocale)
    .sort((a, b) => {
      return compareDesc(new Date(a.publishedAt), new Date(b.publishedAt));
    })
    .map((entry) => ({
      ...entry,
      body: {
        raw: entry.body.raw,
        code: '',
      },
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
