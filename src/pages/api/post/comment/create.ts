import { enforcePostAndOrigin, isKnownPostSlug } from '@src/lib/apiSecurity';
import { getServerAuthSession } from '@src/server/auth';
import { type DbClient, getDb } from '@src/server/db';
import type { NextApiRequest, NextApiResponse } from 'next';
import type { Session } from 'next-auth';
import type { ApiError } from '@src/pages/api/post/[slug]';
import { z } from 'zod';

const CreateCommentBodySchema = z.object({
  comment: z.string().min(1, 'Comment should be at least 1 character long.'),
  slug: z.string().min(1, 'Slug should be at least 1 character long.'),
});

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
  const parsedBodyResult = CreateCommentBodySchema.safeParse(req.body);
  if (!parsedBodyResult.success) {
    return res.status(400).send({ error: 'The request body is invalid.' });
  }
  const body = parsedBodyResult.data;
  const trimmed = body.comment.trim();
  if (trimmed.length < 2 || trimmed.length > 4000) {
    return res
      .status(400)
      .send({ error: 'Comment must be between 2 and 4000 characters.' });
  }

  // validate request
  const db = getDb();
  const isValid = await validateCommentRequest(session, trimmed, body.slug, db);
  if (!isValid)
    return res
      .status(403)
      .send({ error: 'The request is forbidden due to unmet precondition.' });

  // create comment
  const createRes = await db.comment.create({
    data: {
      text: trimmed,
      userId: session.user.id,
      postId: body.slug,
    },
  });
  if (!createRes)
    return res
      .status(500)
      .send({ error: 'An error occurred while creating the comment.' });

  return res.status(200).send({ data: true });
}

// preconditions
export async function validateCommentRequest(
  session: Session,
  comment: string,
  slug: string,
  db: DbClient = getDb(),
): Promise<boolean> {
  if (!isKnownPostSlug(slug)) return false;
  if (comment.length > 4000) return false; // comment too long
  if (comment.length < 1) return false; // comment too short
  const post = await db.post.findUnique({ where: { slug: slug } }); // post exists
  if (!post) return false;
  const user = await db.user.findUnique({ where: { id: session.user.id } }); // user exists and isn't blacklisted
  if (!user || user.blacklisted) return false;
  return true;
}

export default handleRequest;
