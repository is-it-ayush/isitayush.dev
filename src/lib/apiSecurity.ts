import { allEntries } from '@src/lib/content';
import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * Checks that a mutation endpoint received a POST from the same host
 * and marks the response uncacheable.
 */
export function enforcePostAndOrigin(
  req: NextApiRequest,
  res: NextApiResponse,
): boolean {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).send({ error: 'Method not allowed.' });
    return false;
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        res.status(403).send({ error: 'Cross-origin request rejected.' });
        return false;
      }
    } catch {
      res.status(403).send({ error: 'Invalid Origin header.' });
      return false;
    }
  }

  return true;
}

/**
 * Allows only relative same-origin redirect paths (blocks protocol-relative // and backslashes).
 */
export function sanitizeCallbackUrl(raw: unknown): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value !== 'string') return '/';
  const trimmed = value.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\')
  ) {
    return '/';
  }
  return trimmed;
}

const KNOWN_SLUGS = new Set(allEntries.map((entry) => entry.slugId));

export function isKnownPostSlug(slug: string): boolean {
  return KNOWN_SLUGS.has(slug);
}
