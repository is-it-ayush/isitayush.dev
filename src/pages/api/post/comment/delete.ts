import { enforcePostAndOrigin } from '@src/lib/apiSecurity';
import type { ApiError } from '@src/pages/api/post/[slug]';
import { getServerAuthSession } from '@src/server/auth';
import { getDb } from '@src/server/db';
import type { NextApiRequest, NextApiResponse } from 'next';
import { CommentDeleteSchema } from '@src/components/fragments/Comment';
import { validateCommentRequest } from '@src/pages/api/post/comment/create';

async function handleRequest(
  req: NextApiRequest,
  res: NextApiResponse<ApiError<boolean>>,
) {
  if (!enforcePostAndOrigin(req, res)) return;

  // validate auth
  const session = await getServerAuthSession({ req: req, res: res });
  if (!session)
    return res
      .status(401)
      .send({ error: "You're not authorized to perform the action." });

  // validate body
  const parsedBodyResult = CommentDeleteSchema.safeParse(req.body);
  if (!parsedBodyResult.success) {
    return res.status(400).send({ error: 'The request body is invalid.' });
  }
  const body = parsedBodyResult.data;

  // validate request
  const db = getDb();
  const isValid = await validateCommentRequest(session, body.id, body.slug, db);
  if (!isValid)
    return res
      .status(403)
      .send({ error: 'The request is forbidden due to unmet precondition.' });

  // enforce ownership and matching post slug
  const existing = await db.comment.findUnique({ where: { id: body.id } });
  if (!existing || existing.postId !== body.slug) {
    return res.status(404).send({ error: 'Comment not found.' });
  }
  if (existing.userId !== session.user.id) {
    return res
      .status(403)
      .send({ error: "You're not authorized to delete this comment." });
  }

  // delete comment
  await db.comment.delete({ where: { id: body.id } });

  return res.status(200).send({ data: true });
}

export default handleRequest;
