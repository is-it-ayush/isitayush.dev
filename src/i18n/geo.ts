import { LOCALES, type Locale } from './config';

const INDIAN_REGION_LOCALE: Record<string, Locale> = {
  // Hindi
  UP: 'hi',
  BR: 'hi',
  MP: 'hi',
  RJ: 'hi',
  HR: 'hi',
  DL: 'hi',
  UK: 'hi',
  UT: 'hi',
  HP: 'hi',
  JH: 'hi',
  CG: 'hi',
  CT: 'hi',
  CH: 'hi',
  // Bengali
  WB: 'bn',
  TR: 'bn',
  // Marathi
  MH: 'mr',
  // Telugu
  AP: 'te',
  TG: 'te',
  TS: 'te',
  // Tamil
  TN: 'ta',
  PY: 'ta',
  // Gujarati
  GJ: 'gu',
  DN: 'gu',
  DD: 'gu',
  DH: 'gu',
  // Kannada
  KA: 'kn',
  // Malayalam
  KL: 'ml',
  LD: 'ml',
  // Punjabi
  PB: 'pa',
};

const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|facebookexternalhit|facebot|twitterbot|linkedinbot|whatsapp|telegram|discord|slack|skypeuripreview|applebot|pinterest|mastodon|misskey|bluesky|cardyb|signal|vkshare|embedly|reddit|iframely|opengraph|metatags|meta-externalagent|bingpreview|googleother|duckduckgo|yandex|baidu|curl|wget|httpie|postman|undici|axios|python-requests|go-http-client|node-fetch/i;

export function detectLocaleFromRegion(
  country?: string | null,
  region?: string | null,
): Locale | null {
  const c = country?.trim().toUpperCase();
  const r = region?.trim().toUpperCase();

  if (c === 'BD') return 'bn';
  if (c === 'IN' && r) {
    return INDIAN_REGION_LOCALE[r] ?? null;
  }
  return null;
}

export function detectLocaleFromAcceptLanguage(
  header?: string | null,
): Locale | null {
  if (!header) return null;

  const candidates = header
    .split(',')
    .map((part) => {
      const [rawTag, qPart] = part.trim().split(';');
      const tag = rawTag?.trim().toLowerCase().split('-')[0] ?? '';
      const qMatch = qPart?.match(/q=([0-9.]+)/);
      const q = qMatch ? Number.parseFloat(qMatch[1]) : 1;
      return { tag, q: Number.isFinite(q) ? q : 0 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag, q } of candidates) {
    if (q <= 0) continue;
    if ((LOCALES as readonly string[]).includes(tag)) {
      return tag as Locale;
    }
  }
  return null;
}

export function isBotUserAgent(ua?: string | null): boolean {
  if (!ua) return false;
  return BOT_UA_PATTERN.test(ua);
}
