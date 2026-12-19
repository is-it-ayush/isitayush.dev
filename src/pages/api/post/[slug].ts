import { isKnownPostSlug } from '@src/lib/apiSecurity';
import { getADMAcc, getClientInfo } from '@src/lib/utils';
import { getServerAuthSession } from '@src/server/auth';
import { getDb } from '@src/server/db';
import type { NextApiRequest, NextApiResponse } from 'next';

type Views = number;
export type Comment = {
  id: string;
  user: {
    id: string;
    username: string | null;
    name: string | null;
    image: string | null;
    blacklisted: boolean | null;
  };
  post: {
    slug: string;
  };
  visible: boolean | null;
  text: string;
  createdAt: Date;
  replies: {
    id: string;
    user: {
      id: string;
      username: string | null;
      name: string | null;
      image: string | null;
      blacklisted: boolean | null;
    };
    text: string;
    createdAt: Date;
    visible: boolean | null;
  }[];
};
export type PostResponse = { views: Views; comments: Comment[] };
export type ApiError<T> = { error?: string; data?: T };

async function handleRequest(
  req: NextApiRequest,
  res: NextApiResponse<ApiError<PostResponse>>,
) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).send({ error: 'Method not allowed.' });
  }

  // get slug from query & reject unknown slugs to avoid DB pollution
  const slug = req.query.slug?.toString();
  if (!slug || !isKnownPostSlug(slug)) {
    return res.status(404).send({ error: 'Post not found.' });
  }

  // get request ip
  const userInfo = getClientInfo(req);
  if (!userInfo.ip)
    return res.status(400).send({ error: 'No IP address found in request.' });

  const session = await getServerAuthSession({ req: req, res: res });
  const adm = getADMAcc();
  const isAdmin = Boolean(session && adm.includes(session.user.id));
  const db = getDb();

  const post = await db.post.findUnique({
    where: { slug: slug },
    select: {
      comments: {
        where: isAdmin ? {} : { user: { blacklisted: false }, visible: true },
        select: {
          post: {
            select: {
              slug: true,
            },
          },
          id: true,
          user: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
              ...(isAdmin ? { blacklisted: true } : {}),
            },
          },
          text: true,
          createdAt: true,
          ...(isAdmin ? { visible: true } : {}),
          replies: {
            where: isAdmin
              ? {}
              : { user: { blacklisted: false }, visible: true },
            select: {
              id: true,
              ...(isAdmin ? { visible: true } : {}),
              user: {
                select: {
                  id: true,
                  username: true,
                  name: true,
                  image: true,
                  ...(isAdmin ? { blacklisted: true } : {}),
                },
              },
              text: true,
              createdAt: true,
            },
          },
        },
      },
      _count: {
        select: {
          views: true,
        },
      },
    },
  });

  let views = post?._count.views ?? 0;
  if (post) {
    const existingView = await db.view.findFirst({
      where: {
        postId: slug,
        ip: userInfo.ip,
      },
      select: { id: true },
    });
    if (!existingView) {
      await db.view.create({
        data: {
          postId: slug,
          ip: userInfo.ip,
        },
      });
      views += 1;
    }
  } else {
    await db.post.create({
      data: {
        slug: slug,
        views: {
          create: {
            ip: userInfo.ip,
          },
        },
      },
    });
    views = 1;
  }

  return res
    .status(200)
    .send({ data: { views: views, comments: post?.comments || [] } });
}

export default handleRequest;
