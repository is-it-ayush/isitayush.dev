import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { useMutation } from '@tanstack/react-query';
import { useHotkeys } from 'react-hotkeys-hook';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ArrowDown01, ArrowUp10 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@src/components/ui/Avatar';
import { Button } from '@src/components/ui/Button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@src/components/ui/Form';
import { Comment } from '@src/components/fragments/Comment';
import { useToast } from '@src/lib/useToast';
import { postData } from '@src/lib/utils';
import { useI18n } from '@src/i18n';
import type { ApiError, Comment as TComment } from '@src/pages/api/post/[slug]';

export const CreateCommentSchema = z.object({
  comment: z.string().min(2, 'Comment should be atleast 2 characters long.'),
  slug: z.string().min(1, 'Slug should be atleast 1 character long.'),
});
type CreateCommentSchema = z.infer<typeof CreateCommentSchema>;

interface PostCommentsProps {
  slug: string;
  comments: TComment[];
  onRefetch: () => void;
}

export default function PostComments({
  slug,
  comments,
  onRefetch,
}: PostCommentsProps) {
  const session = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useI18n();
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const postCommentMutation = useMutation({
    mutationFn: (data: CreateCommentSchema): Promise<ApiError<boolean>> =>
      postData(`/api/post/comment/create`, data),
  });

  const commentCreateForm = useForm<CreateCommentSchema>({
    resolver: zodResolver(CreateCommentSchema),
    defaultValues: {
      comment: '',
      slug,
    },
  });

  async function onCreateComment(values: CreateCommentSchema) {
    const res = await postCommentMutation.mutateAsync({ ...values, slug });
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
    onRefetch();
  }

  useHotkeys(
    'ctrl+enter',
    async () => {
      await commentCreateForm.handleSubmit(onCreateComment)();
    },
    {
      enableOnFormTags: true,
    },
  );

  const sortedComments = [...comments].sort((a, b) => {
    switch (sortOrder) {
      case 'asc':
        return a.createdAt > b.createdAt ? 1 : -1;
      case 'desc':
        return a.createdAt < b.createdAt ? 1 : -1;
      default:
        return 0;
    }
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-row items-center justify-between">
        <span className="font-sans text-2xl font-semibold tracking-normal text-[var(--fg)]">
          {comments.length} {t.blog.commentsHeading}
        </span>
        <Button
          tooltip={sortOrder === 'asc' ? t.blog.sortOldest : t.blog.sortNewest}
          className="p-2 font-light"
          onClick={() => {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
          }}
        >
          {sortOrder === 'asc' ? (
            <ArrowDown01 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowUp10 className="h-4 w-4" aria-hidden="true" />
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
              <div className="flex w-full flex-row items-center gap-4">
                <Avatar>
                  {session.data?.user.image ? (
                    <AvatarImage
                      src={session.data?.user.image}
                      alt={`${session.data?.user.username}'s photo`}
                    />
                  ) : null}
                  <AvatarFallback>{session.data?.user.username}</AvatarFallback>
                </Avatar>
                <div className="flex w-full flex-col gap-3 text-sm">
                  <div className="flex flex-row items-center justify-between gap-4">
                    <span>@{session.data?.user.username}</span>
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
                            aria-label={t.blog.commentPlaceholder}
                            className="w-full rounded-none border-b border-[var(--line)] bg-transparent p-2 font-sans text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--fg)]"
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
      <ul className="m-0 flex w-full list-none flex-col gap-4 p-0 text-sm">
        {sortedComments.map((comment) => (
          <Comment key={comment.id} comment={comment} slug={slug} />
        ))}
      </ul>
    </div>
  );
}
