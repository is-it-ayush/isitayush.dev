import {
  allEntries,
  getEntriesForLocale,
  getEntryBySlug,
} from '@src/lib/content';
import { compareDesc } from 'date-fns';
import { CodeBlock } from '@src/components/blogs/CodeBlock';
import { url } from '../../../next-seo.config';
import { SplitParagraphIntoLines } from '@src/components/blogs/SplitParagraphIntoLines';
import { Image } from '@src/components/ui/Image';
import { Page } from '@src/components/ui/Page';
import { Tag } from '@src/components/ui/Tag';
import {
  formatDate,
  getAlternateLinks,
  localizeDigits,
  localizedUrl,
  useI18n,
} from '@src/i18n';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { GetStaticPathsContext, GetStaticPropsContext } from 'next';
import { MDXContent } from '@src/components/ui/MDXContent';
import { NextSeo } from '@src/components/Seo';
import type { InferGetStaticPropsType } from 'next/types';
import readingTime from 'reading-time';
import { useQuery } from '@tanstack/react-query';
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from 'react';
import { useRouter } from 'next/router';
import type { ApiError, PostResponse } from '@src/pages/api/post/[slug]';
import { getData } from '@src/lib/utils';

const PostComments = dynamic(
  () => import('@src/components/fragments/PostComments'),
  { ssr: false },
);

// mdx component used as a part of the blog.
const mdxcomponents = {
  Image,
  SplitParagraphIntoLines,
  pre: CodeBlock,
  img: ({ src = '', alt = '', ...props }: ComponentPropsWithoutRef<'img'>) => (
    <figure className="not-prose my-6 flex flex-col">
      <div className="overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="block h-auto w-full object-contain"
          {...props}
        />
      </div>
      {alt && (
        <figcaption className="mt-2 text-center font-sans text-xs tracking-normal text-[var(--muted)]">
          {alt}
        </figcaption>
      )}
    </figure>
  ),
  a: ({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) => {
    if (href.startsWith('/blog/')) {
      return <Link href={href} {...props} />;
    }
    return <a href={href} {...props} />;
  },
};

export default function Entry({
  data,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const router = useRouter();
  const { locale, t, meta } = useI18n();
  const slug = data?.entry?.slugId ?? '';
  const [progress, setProgress] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const commentsAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = commentsAnchorRef.current;
    if (!el || showComments || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowComments(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [showComments]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(
        total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0,
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [slug]);

  // GET | post query | /api/post/<slug> | { views: number, comments: Comment[] }
  const postsQuery = useQuery<ApiError<PostResponse>>({
    queryKey: [`/api/post/${slug}`],
    queryFn: () => getData(`/api/post/${slug}`),
    enabled: !!slug,
  });

  useEffect(() => {
    if (!data.entry) {
      router.replace('/500?error=PostNotFound');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only check entry presence
  }, [data.entry?.slugId]);

  const slugPath = data?.entry?.slugId;
  const homeUrl = localizedUrl(url, '/', locale);
  const blogUrl = localizedUrl(url, '/blog', locale);
  const canonicalUrl = slugPath
    ? localizedUrl(url, `/blog/${slugPath}`, locale)
    : undefined;
  const alternates = slugPath
    ? getAlternateLinks(url, `/blog/${slugPath}`)
    : undefined;
  const ogImageUrl = slugPath ? `${url}/og/${slugPath}.png` : undefined;
  const minutes = data?.entry?.readingMinutes ?? 0;

  return (
    <Page className="mx-auto w-full max-w-3xl flex-1 px-4 pb-12 pt-16 sm:px-6">
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-40 h-[2px] bg-transparent lg:right-[44px]"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-[var(--spot)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <article className="flex w-full flex-col gap-6">
        <NextSeo
          title={data?.entry?.title}
          description={data?.entry?.summary}
          canonical={canonicalUrl}
          alternates={alternates}
          jsonLd={
            data?.entry
              ? [
                  {
                    '@context': 'https://schema.org',
                    '@type': 'BlogPosting',
                    headline: data.entry.title,
                    description: data.entry.summary,
                    datePublished: data.entry.publishedAt,
                    url: canonicalUrl,
                    image: ogImageUrl,
                    inLanguage: meta.intlLocale,
                    keywords: data.entry.tags?.join(', '),
                    author: {
                      '@type': 'Person',
                      name: 'Ayush Gupta',
                      url,
                    },
                  },
                  {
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
                        item: blogUrl,
                      },
                      {
                        '@type': 'ListItem',
                        position: 3,
                        name: data.entry.title,
                        item: canonicalUrl,
                      },
                    ],
                  },
                ]
              : undefined
          }
          openGraph={{
            title: data?.entry?.title,
            description: data?.entry?.summary,
            url: canonicalUrl,
            locale: meta.ogLocale,
            images: ogImageUrl
              ? [
                  {
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                    alt: data?.entry?.title,
                  },
                ]
              : undefined,
            type: 'article',
            article: {
              publishedTime: data?.entry?.publishedAt,
              tags: data?.entry?.tags,
              authors: [`${url}`],
            },
          }}
        />
        <header className="flex flex-col gap-3 border-b border-[var(--strong)] pb-5">
          <h1 className="min-w-0 break-words font-sans text-2xl font-bold leading-tight tracking-normal text-[var(--fg)] sm:text-4xl">
            {data?.entry?.title}
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-xs tabular-nums tracking-normal text-[var(--muted)]">
            <div className="flex flex-wrap items-center gap-3">
              {data?.entry?.publishedAt && (
                <span>{formatDate(data.entry.publishedAt, locale)}</span>
              )}
              {minutes > 0 && (
                <span>
                  {t.blog.minRead.replace(
                    '{minutes}',
                    localizeDigits(minutes, locale),
                  )}
                </span>
              )}
            </div>
            {postsQuery.isLoading ? (
              <div className="h-4 w-12 animate-pulse bg-[var(--line)]" />
            ) : postsQuery.data?.data?.views ? (
              <span>
                {Intl.NumberFormat(meta.intlLocale).format(
                  postsQuery.data.data.views,
                )}{' '}
                {t.blog.views}
              </span>
            ) : null}
          </div>
          {data?.entry?.tags && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {data?.entry?.tags.map((tag, i) => (
                <Tag key={i}>{tag}</Tag>
              ))}
            </div>
          )}
        </header>
        <div className="prose flex min-w-0 w-full max-w-none flex-col gap-0 break-words">
          <MDXContent
            code={data?.entry?.code ?? ''}
            components={mdxcomponents}
          />
        </div>
        {(data.prevEntry || data.nextEntry) && (
          <nav
            aria-label="Adjacent posts"
            className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2"
          >
            {data.prevEntry ? (
              <Link
                href={data.prevEntry.slug}
                className="flex flex-col gap-1 bg-[var(--bg)] p-4 transition-colors hover:bg-[var(--code-bg)]"
              >
                <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]">
                  ← prev
                </span>
                <span className="font-sans text-sm leading-snug tracking-normal text-[var(--fg)]">
                  {data.prevEntry.title}
                </span>
              </Link>
            ) : (
              <div className="hidden bg-[var(--bg)] sm:block" />
            )}
            {data.nextEntry ? (
              <Link
                href={data.nextEntry.slug}
                className="flex flex-col gap-1 bg-[var(--bg)] p-4 text-left transition-colors hover:bg-[var(--code-bg)] sm:text-right"
              >
                <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]">
                  next →
                </span>
                <span className="font-sans text-sm leading-snug tracking-normal text-[var(--fg)]">
                  {data.nextEntry.title}
                </span>
              </Link>
            ) : (
              <div className="hidden bg-[var(--bg)] sm:block" />
            )}
          </nav>
        )}
        <span className="flex h-px w-full bg-[var(--strong)]" />
        <div ref={commentsAnchorRef} className="min-h-[48px]">
          {showComments ? (
            <PostComments
              slug={slug}
              comments={postsQuery.data?.data?.comments ?? []}
              onRefetch={() => postsQuery.refetch()}
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowComments(true)}
              className="cursor-pointer border-b border-[var(--line)] pb-0.5 font-sans text-xs tracking-normal text-[var(--muted)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--fg)]"
            >
              {t.blog.commentsHeading}
            </button>
          )}
        </div>
      </article>
    </Page>
  );
}

export const getStaticPaths = async ({ locales }: GetStaticPathsContext) => {
  const targetLocales = locales ?? ['en'];
  const paths = targetLocales.flatMap((locale) =>
    allEntries.map((entry) => ({
      params: {
        slug: entry.slugId,
      },
      locale,
    })),
  );

  return {
    paths,
    fallback: false,
  };
};
export async function getStaticProps({
  params,
  locale,
}: GetStaticPropsContext<{ slug: string }>) {
  const activeLocale = locale ?? 'en';
  const rawEntry = params?.slug
    ? getEntryBySlug(params.slug, activeLocale)
    : undefined;

  const entry = rawEntry
    ? {
        slugId: rawEntry.slugId,
        slug: rawEntry.slug,
        title: rawEntry.title,
        summary: rawEntry.summary,
        publishedAt: rawEntry.publishedAt,
        tags: rawEntry.tags ?? [],
        code: rawEntry.body.code,
        readingMinutes: rawEntry.body.raw
          ? Math.max(1, Math.round(readingTime(rawEntry.body.raw).minutes))
          : 0,
      }
    : null;

  const sorted = getEntriesForLocale(activeLocale).sort(
    (a, b) =>
      compareDesc(new Date(a.publishedAt), new Date(b.publishedAt)) ||
      a.slugId.localeCompare(b.slugId),
  );
  const idx = entry ? sorted.findIndex((e) => e.slugId === entry.slugId) : -1;
  const newer = idx > 0 ? sorted[idx - 1] : undefined;
  const older =
    idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : undefined;

  return {
    props: {
      data: {
        entry,
        prevEntry: older ? { slug: older.slug, title: older.title } : null,
        nextEntry: newer ? { slug: newer.slug, title: newer.title } : null,
      },
    },
  };
}
