import { enforcePostAndOrigin } from '@src/lib/apiSecurity';
import type { ApiError } from '@src/pages/api/post/[slug]';
import { getServerAuthSession } from '@src/server/auth';
import { getDb } from '@src/server/db';
import type { NextApiRequest, NextApiResponse } from 'next';
import { validateReplyRequest } from './create';
import { ReplyUpdateSchema } from '@src/components/fragments/Reply';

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
  const parsedBodyResult = ReplyUpdateSchema.safeParse(req.body);
  if (!parsedBodyResult.success) {
    return res.status(400).send({ error: 'The request body is invalid.' });
  }
  const body = parsedBodyResult.data;
  const trimmed = body.text.trim();
  if (trimmed.length < 2 || trimmed.length > 4000) {
    return res
      .status(400)
      .send({ error: 'Reply must be between 2 and 4000 characters.' });
  }

  // validate request
  const db = getDb();
  const isValid = await validateReplyRequest(
    session,
    trimmed,
    body.commentId,
    db,
  );
  if (!isValid)
    return res
      .status(403)
      .send({ error: 'The request is forbidden due to unmet precondition.' });

  // enforce ownership and matching comment id
  const existing = await db.reply.findUnique({ where: { id: body.id } });
  if (!existing || existing.commentId !== body.commentId) {
    return res.status(404).send({ error: 'Reply not found.' });
  }
  if (existing.userId !== session.user.id) {
    return res
      .status(403)
      .send({ error: "You're not authorized to update this reply." });
  }

  // update reply
  await db.reply.update({
    where: { id: body.id },
    data: { text: trimmed },
  });

  return res.status(200).send({ data: true });
}

export default handleRequest;
