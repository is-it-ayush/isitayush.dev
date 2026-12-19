import { allEntries, getEntryBySlug } from '@src/lib/content';
import { Avatar, AvatarFallback, AvatarImage } from '@src/components/ui/Avatar';
import { url } from '../../../next-seo.config';
import { SplitParagraphIntoLines } from '@src/components/blogs/SplitParagraphIntoLines';
import { Image } from '@src/components/ui/Image';
import { Page } from '@src/components/ui/Page';
import { Tag } from '@src/components/ui/Tag';
import {
  formatDate,
  getAlternateLinks,
  localizedUrl,
  useI18n,
} from '@src/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import type { GetStaticPathsContext, GetStaticPropsContext } from 'next';
import { useSession } from 'next-auth/react';
import { MDXContent } from '@src/components/ui/MDXContent';
import { NextSeo } from '@src/components/Seo';
import type { InferGetStaticPropsType } from 'next/types';
import readingTime from 'reading-time';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useHotkeys } from 'react-hotkeys-hook';
import { useEffect, useState, type ComponentPropsWithoutRef } from 'react';
import { useRouter } from 'next/router';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@src/components/ui/Form';
import { useToast } from '@src/lib/useToast';
import type { ApiError, PostResponse } from '@src/pages/api/post/[slug]';
import { getData, postData } from '@src/lib/utils';
import { Comment } from '@src/components/fragments/Comment';
import { Button } from '@src/components/ui/Button';
import { ArrowDown01, ArrowUp10 } from 'lucide-react';

// view animation
const slugViewAnim = {
  initial: {
    opacity: 0,
    y: -10,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  transition: {
    duration: 0.2,
  },
};

const commentListAnimation = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// mdx component used as a part of the blog.
const mdxcomponents = {
  Image,
  SplitParagraphIntoLines,
  a: ({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) => {
    if (href.startsWith('/blog/')) {
      return <Link href={href} {...props} />;
    }
    return <a href={href} {...props} />;
  },
};

export const CreateCommentSchema = z.object({
  comment: z.string().min(2, 'Comment should be atleast 2 characters long.'),
  slug: z.string().min(1, 'Slug should be atleast 1 character long.'),
});
type CreateCommentSchema = z.infer<typeof CreateCommentSchema>;

export default function Entry({
  data,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const session = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const { locale, t, meta } = useI18n();
  const slug = data?.entry?.slugId ?? '';
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // GET | post query | /api/post/<slug> | { views: number, comments: Comment[] }
  const postsQuery = useQuery<ApiError<PostResponse>>({
    queryKey: [`/api/post/${slug}`],
    queryFn: () => getData(`/api/post/${slug}`),
    enabled: !!slug,
  });
  // POST | comment mutation | /api/post/comment/create | { comment: string, slug: string }
  const postCommentMutation = useMutation({
    mutationFn: (data: CreateCommentSchema): Promise<ApiError<boolean>> =>
      postData(`/api/post/comment/create`, data),
  });

  // create comment form
  const commentCreateForm = useForm<CreateCommentSchema>({
    resolver: zodResolver(CreateCommentSchema),
  });

  // handle slug
  useEffect(() => {
    if (!data.entry) {
      router.replace(
        `/500?error=${encodeURIComponent(
          'It seems like there was an error while getting the post entry.',
        )}`,
      );
      return;
    }
    commentCreateForm.setValue('slug', data.entry.slugId);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync when entry changes.
  }, [data.entry?.slugId]);
  async function onCreateComment(values: CreateCommentSchema) {
    const res = await postCommentMutation.mutateAsync(values);
    if ('error' in res) {
      toast({
        title: t.blog.toastError,
        description: res.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: t.blog.toastSuccess,
        description: t.blog.commentCreated,
      });
    }
    commentCreateForm.setValue('comment', '');
    postsQuery.refetch();
  }

  // ctrl + enter should submit comment.
  useHotkeys(
    'ctrl+enter',
    async () => {
      await commentCreateForm.handleSubmit(onCreateComment)();
    },
    {
      enableOnFormTags: true,
    },
  );

  const slugPath = data?.entry?.slugId;
  const canonicalUrl = slugPath
    ? localizedUrl(url, `/blog/${slugPath}`, locale)
    : undefined;
  const alternates = slugPath
    ? getAlternateLinks(url, `/blog/${slugPath}`)
    : undefined;
  const ogImageUrl = slugPath ? `${url}/og/${slugPath}.png` : undefined;
  const minutes = data?.entry?.body.raw
    ? Math.max(1, Math.round(readingTime(data.entry.body.raw).minutes))
    : 0;

  return (
    <Page>
      <article className="flex flex-col min-w-[300px] mt-10 lg:max-w-[500px] gap-6">
        <NextSeo
          title={data?.entry?.title}
          description={data?.entry?.summary}
          canonical={canonicalUrl}
          alternates={alternates}
          jsonLd={
            data?.entry
              ? {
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
                }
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
        <h1 className="my-4 text-4xl font-medium">{data?.entry?.title}</h1>
        <div className="flex flex-col gap-2">
          {data?.entry?.tags && (
            <div className="flex flex-row gap-2">
              {data?.entry?.tags.map((tag, i) => (
                <Tag key={i}>{tag}</Tag>
              ))}
            </div>
          )}
          {data?.entry?.publishedAt && (
            <span className="text-sm font-light">
              {formatDate(data.entry.publishedAt, locale)}
            </span>
          )}
          <div className="flex flex-row gap-2 items-center justify-between">
            <AnimatePresence mode="popLayout">
              {postsQuery.isLoading ? (
                <motion.div
                  key="loading_views"
                  initial={slugViewAnim.initial}
                  animate={slugViewAnim.animate}
                  exit={slugViewAnim.initial}
                  transition={slugViewAnim.transition}
                  className="animate-pulse rounded-[20px] h-[20px] w-[50px] bg-gray-200 dark:bg-white/10"
                ></motion.div>
              ) : (
                postsQuery.data?.data?.views && (
                  <motion.div
                    key="views"
                    initial={slugViewAnim.initial}
                    animate={slugViewAnim.animate}
                    exit={slugViewAnim.initial}
                    transition={slugViewAnim.transition}
                  >
                    <span className="text-sm font-light my-0">
                      {Intl.NumberFormat(meta.intlLocale).format(
                        postsQuery.data.data.views,
                      )}{' '}
                      {t.blog.views}
                    </span>
                  </motion.div>
                )
              )}
              {data?.entry?.body.code && (
                <motion.div
                  key="reading_time"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                >
                  <span className="font-light text-sm my-0">
                    {t.blog.minRead.replace('{minutes}', String(minutes))}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {/* hotpatch production: debug more, this should work without w-[90vw] */}
        <div className="flex flex-col w-[90vw] md:w-auto gap-0 prose">
          <MDXContent
            code={data?.entry?.body.code ?? ''}
            components={mdxcomponents}
          />
        </div>
        <span className="flex h-1 w-full rounded-lg bg-white dark:bg-white/5" />
        <div className="flex flex-col gap-6">
          <div className="flex flex-row justify-between">
            <span className="text-4xl font-semibold">
              {postsQuery.data?.data?.comments.length} {t.blog.commentsHeading}
            </span>
            <Button
              tooltip={
                sortOrder === 'asc' ? t.blog.sortOldest : t.blog.sortNewest
              }
              className="font-light p-2"
              onClick={() => {
                setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
              }}
            >
              {sortOrder === 'asc' ? (
                <ArrowDown01 className="w-4 h-4" />
              ) : (
                <ArrowUp10 className="w-4 h-4" />
              )}
            </Button>
          </div>
          <div className="flex flex-row gap-2">
            {session.status !== 'unauthenticated' ? (
              <Form {...commentCreateForm}>
                <form
                  onSubmit={commentCreateForm.handleSubmit(onCreateComment)}
                  className="w-full"
                >
                  <div className="flex flex-row gap-4 items-center w-full">
                    <Avatar>
                      {session.data?.user.image ? (
                        <AvatarImage
                          src={session.data?.user.image}
                          alt={`${session.data?.user.username}'s photo`}
                        />
                      ) : null}
                      <AvatarFallback>
                        {session.data?.user.username}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-3 w-full text-sm">
                      <div className="flex flex-row gap-4 justify-between items-center">
                        <span className="">@{session.data?.user.username}</span>
                        <div className="flex flex-row gap-2">
                          <Button
                            type="submit"
                            className="font-light"
                            tooltip={t.blog.postCommentTooltip}
                          >
                            {t.blog.commentButton}
                          </Button>
                        </div>
                      </div>
                      <FormField
                        control={commentCreateForm.control}
                        name="comment"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <textarea
                                className="w-full bg-[#e8e8e8] dark:bg-black/95 border-b-2 border-white dark:border-white/5 p-2 text-black dark:text-white"
                                placeholder={t.blog.commentPlaceholder}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </form>
              </Form>
            ) : (
              <span className="text-sm font-light">
                <Link
                  href={`/auth/signin?callbackUrl=${encodeURIComponent(
                    router.asPath,
                  )}`}
                >
                  {t.blog.signInLink}
                </Link>{' '}
                {t.blog.toComment}
              </span>
            )}
          </div>
          <motion.ul
            variants={commentListAnimation}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4 w-full text-sm list-none p-0 m-0"
          >
            {postsQuery.data?.data?.comments
              ?.sort((a, b) => {
                // sort by descending order of createdAt: latest last
                switch (sortOrder) {
                  case 'asc':
                    return a.createdAt > b.createdAt ? 1 : -1;
                  case 'desc':
                    return a.createdAt < b.createdAt ? 1 : -1;
                  default:
                    return 0;
                }
              })
              .map((comment, _) => (
                <Comment key={comment.id} comment={comment} slug={slug} />
              ))}
          </motion.ul>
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
  const entry = params?.slug
    ? getEntryBySlug(params.slug, locale ?? 'en')
    : undefined;

  return {
    props: {
      data: {
        entry,
      },
    },
  };
}
