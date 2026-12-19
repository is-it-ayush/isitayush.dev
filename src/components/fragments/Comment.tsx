import { useState, type ComponentPropsWithoutRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@src/components/ui/Avatar';
import type { ApiError, Comment as TComment } from '@src/pages/api/post/[slug]';
import { useSession } from 'next-auth/react';
import {
  FormField,
  FormMessage,
  FormItem,
  FormControl,
  Form,
} from '@src/components/ui/Form';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@src/lib/useToast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { showAdminButton, postData } from '@src/lib/utils';
import { Reply } from './Reply';
import { Button } from '@src/components/ui/Button';
import { format, formatDistanceToNow } from 'date-fns';
import { useI18n } from '@src/i18n';

interface CommentProps extends ComponentPropsWithoutRef<'li'> {
  comment: TComment;
  slug: string;
}

// update comment schema; requires a form to be built.
export const CommentUpdateSchema = z.object({
  id: z.string().min(1, 'Id should be atleast 1 character long.'),
  text: z.string().min(2, 'Comment should be atleast 2 characters long.'),
  slug: z.string().min(1, 'Slug should be atleast 1 character long.'),
});
type CommentUpdateSchema = z.infer<typeof CommentUpdateSchema>;

// delete comment schema
export const CommentDeleteSchema = z.object({
  id: z.string().min(1, 'Id should be atleast 1 character long.'),
  slug: z.string().min(1, 'Slug should be atleast 1 character long.'),
});
type CommentDeleteSchema = z.infer<typeof CommentDeleteSchema>;

export const ReplyCreateSchema = z.object({
  text: z.string().min(2, 'Comment should be atleast 2 characters long.'),
  commentId: z
    .string()
    .min(1, 'Comment id should be atleast 1 character long.'),
});
type ReplyCreateSchema = z.infer<typeof ReplyCreateSchema>;

// user blacklist | reply visibility | comment visibility
export const GenericIDSchema = z.object({
  id: z.string().min(1, 'Id should be atleast 1 character long.'),
});
export type GenericIDSchema = z.infer<typeof GenericIDSchema>;

export const Comment = ({ comment, slug, ...rest }: CommentProps) => {
  const session = useSession();
  const { toast } = useToast();
  const { t } = useI18n();
  const queryClient = useQueryClient();

  const postCommentUpdateMutation = useMutation({
    mutationFn: (data: CommentUpdateSchema): Promise<ApiError<boolean>> =>
      postData(`/api/post/comment/update`, data),
  });
  const postCommentDeleteMutation = useMutation({
    mutationFn: (data: CommentDeleteSchema): Promise<ApiError<boolean>> =>
      postData(`/api/post/comment/delete`, data),
  });
  const postReplyCreateMutation = useMutation({
    mutationFn: (data: ReplyCreateSchema): Promise<ApiError<boolean>> =>
      postData(`/api/post/comment/reply/create`, data),
  });
  const postUserBlacklistMutation = useMutation({
    mutationFn: (data: GenericIDSchema): Promise<ApiError<boolean>> =>
      postData(`/api/user/blacklist/update`, data),
  });
  const postCommentVisibilityMutation = useMutation({
    mutationFn: (data: GenericIDSchema): Promise<ApiError<boolean>> =>
      postData(`/api/post/comment/visibility/update`, data),
  });

  // update comment & delete comment
  const [isCommentEditing, setIsEditing] = useState(false);
  const commentUpdateForm = useForm<CommentUpdateSchema>({
    resolver: zodResolver(CommentUpdateSchema),
  });
  async function onUpdateComment(values: CommentUpdateSchema) {
    const res = await postCommentUpdateMutation.mutateAsync(values);
    if ('error' in res) {
      toast({
        title: t.blog.toastError,
        description: res.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: t.blog.toastSuccess,
        description: t.blog.commentUpdated,
      });
      setIsEditing(false);
    }
    queryClient.invalidateQueries({ queryKey: [`/api/post/${slug}`] });
  }
  async function onDeleteComment(id: string) {
    const res = await postCommentDeleteMutation.mutateAsync({ id, slug });
    if ('error' in res) {
      toast({
        title: t.blog.toastError,
        description: res.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: t.blog.toastSuccess,
        description: t.blog.commentDeleted,
      });
    }
    queryClient.invalidateQueries({ queryKey: [`/api/post/${slug}`] });
  }

  // create reply & update reply
  const [isReplying, setIsReplying] = useState(false);
  const replyCreateForm = useForm<ReplyCreateSchema>({
    resolver: zodResolver(ReplyCreateSchema),
  });
  async function onCreateReply(values: ReplyCreateSchema) {
    const res = await postReplyCreateMutation.mutateAsync(values);
    if ('error' in res) {
      toast({
        title: t.blog.toastError,
        description: res.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: t.blog.toastSuccess,
        description: t.blog.replyPosted,
      });
      setIsReplying(false);
    }
    queryClient.invalidateQueries({ queryKey: [`/api/post/${slug}`] });
  }

  // blacklist user in case of spam / abuse.
  async function onToggleUserBlacklist(id: string) {
    const res = await postUserBlacklistMutation.mutateAsync({ id });
    if ('error' in res) {
      toast({ title: 'Error', description: res.error, variant: 'destructive' });
    } else {
      toast({
        title: 'Success',
        description: 'User blacklisted successfully.',
      });
    }
    queryClient.invalidateQueries({ queryKey: [`/api/post/${slug}`] });
  }
  async function onCommentVisibilityFlip(id: string) {
    const res = await postCommentVisibilityMutation.mutateAsync({ id });
    if ('error' in res) {
      toast({ title: 'Error', description: res.error, variant: 'destructive' });
    } else {
      toast({
        title: 'Success',
        description: 'Comment visibility toggled successfully.',
      });
    }
    queryClient.invalidateQueries({ queryKey: [`/api/post/${slug}`] });
  }

  return (
    <li
      data-health={comment.user.blacklisted ?? false} // not blacklisted by default
      data-vis={comment.visible ?? true} // visible by default
      title={format(comment.createdAt, 'Pp')}
      className="flex flex-row gap-4 p-0 w-full items-start border-2 border-transparent border-dashed	data-[health=true]:border-2 data-[health=true]:border-red-500 data-[vis=false]:border-yellow-500"
      {...rest}
    >
      <Avatar>
        {comment.user.image ? (
          <AvatarImage
            src={comment.user.image}
            alt={`${comment.user.username}'s photo`}
          />
        ) : null}
        <AvatarFallback>{comment.user.username}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col w-full gap-4">
        <div className="flex flex-col w-full gap-4">
          <div className="flex flex-row gap-4 justify-between items-center">
            <div className="flex flex-row gap-2 items-center">
              <span>@{comment.user.username}</span>
              <span className="hidden lg:block text-xs text-black/70 dark:text-white/70 font-thin">
                {formatDistanceToNow(comment.createdAt, {
                  addSuffix: true,
                })}
              </span>
            </div>
            {/* comment actions */}
            {session.status !== 'unauthenticated' ? (
              <div className="flex flex-row gap-2">
                {
                  // reply post
                  isReplying ? (
                    <Button
                      tooltip={t.blog.postReplyTooltip}
                      onClick={() => {
                        onCreateReply(replyCreateForm.getValues());
                      }}
                      className="font-light"
                    >
                      {t.blog.post}
                    </Button>
                  ) : null
                }
                {
                  // can't reply while editing.
                  !isCommentEditing ? (
                    <Button
                      tooltip={
                        isReplying
                          ? t.blog.cancelReplyTooltip
                          : t.blog.replyTooltip
                      }
                      className="font-light"
                      onClick={() => {
                        replyCreateForm.setValue('text', '');
                        replyCreateForm.setValue('commentId', comment.id);
                        setIsReplying(!isReplying);
                      }}
                    >
                      {isReplying ? t.blog.cancel : t.blog.reply}
                    </Button>
                  ) : null
                }
                {session.data?.user.id === comment.user.id ? (
                  <div className="flex flex-row gap-2">
                    {
                      // edit save
                      isCommentEditing ? (
                        <Button
                          tooltip={t.blog.saveCommentTooltip}
                          onClick={() => {
                            onUpdateComment(commentUpdateForm.getValues());
                          }}
                          className="font-light"
                        >
                          {t.blog.save}
                        </Button>
                      ) : null
                    }
                    {
                      // can't edit a comment while replying.
                      !isReplying ? (
                        <Button
                          tooltip={
                            isCommentEditing
                              ? t.blog.cancelEditTooltip
                              : t.blog.editCommentTooltip
                          }
                          onClick={() => {
                            setIsEditing(!isCommentEditing);
                            commentUpdateForm.setValue('id', comment.id);
                            commentUpdateForm.setValue('text', comment.text);
                            commentUpdateForm.setValue('slug', slug);
                          }}
                          className="font-light"
                        >
                          {isCommentEditing ? t.blog.cancel : t.blog.edit}
                        </Button>
                      ) : null
                    }
                    {
                      //  can't delete a comment while editing or replying.
                      isCommentEditing || isReplying ? null : (
                        <Button
                          tooltip={t.blog.deleteCommentTooltip}
                          onClick={() => onDeleteComment(comment.id)}
                          className="font-light"
                        >
                          {t.blog.delete}
                        </Button>
                      )
                    }
                  </div>
                ) : null}
                {showAdminButton(session.data, comment.user.id) ? (
                  <div className="flex flex-row gap-2">
                    <Button
                      tooltip={
                        comment.user.blacklisted
                          ? 'unblacklist user.'
                          : 'blacklist user.'
                      }
                      onClick={() => onToggleUserBlacklist(comment.user.id)}
                      className="font-light"
                    >
                      {comment.user.blacklisted ? 'ub.' : 'b.'}
                    </Button>
                    <Button
                      tooltip={
                        comment.visible ? 'hide comment.' : 'show comment.'
                      }
                      onClick={() => onCommentVisibilityFlip(comment.id)}
                      className="font-light"
                    >
                      {comment.visible ? 'h.' : 's.'}
                    </Button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          {/* editing form */}
          {!isCommentEditing ? (
            <p className="font-light break-all">{comment.text}</p>
          ) : (
            <Form {...commentUpdateForm}>
              <form
                onSubmit={commentUpdateForm.handleSubmit(onUpdateComment)}
                className="w-full"
              >
                <FormField
                  control={commentUpdateForm.control}
                  name="text"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <textarea
                          aria-label={t.blog.editPlaceholder}
                          className="w-full rounded-none border-b border-[var(--line)] bg-transparent p-2 font-sans text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--fg)]"
                          placeholder={t.blog.editPlaceholder}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          )}
        </div>
        {/* replying form */}
        {session.status !== 'unauthenticated' && isReplying ? (
          <Form {...replyCreateForm}>
            <form
              onSubmit={replyCreateForm.handleSubmit(onCreateReply)}
              className="w-full"
            >
              <FormField
                control={replyCreateForm.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <textarea
                        aria-label={t.blog.replyPlaceholder}
                        className="w-full rounded-none border-b border-[var(--line)] bg-transparent p-2 font-sans text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--fg)]"
                        placeholder={t.blog.replyPlaceholder}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        ) : null}
        {/* replies */}
        <div className="flex flex-col gap-4">
          {
            // show replies if there are any
            comment.replies.length > 0
              ? comment.replies
                  .sort((a, b) => {
                    if (a.createdAt < b.createdAt) return -1;
                    if (a.createdAt > b.createdAt) return 1;
                    return 0;
                  })
                  .map((reply) => (
                    <Reply
                      key={reply.id}
                      reply={reply}
                      commentId={comment.id}
                      slug={slug}
                    />
                  ))
              : null
          }
        </div>
      </div>
    </li>
  );
};
