import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@src/i18n/config';
import {
  detectLocaleFromAcceptLanguage,
  detectLocaleFromRegion,
  isBotUserAgent,
} from '@src/i18n/geo';

function getGeo(request: NextRequest): {
  country: string | null;
  region: string | null;
} {
  let country =
    request.headers.get('cf-ipcountry') ??
    request.headers.get('x-vercel-ip-country') ??
    request.headers.get('cloudfront-viewer-country') ??
    request.headers.get('x-country-code');

  let region =
    request.headers.get('cf-region-code') ??
    request.headers.get('x-vercel-ip-country-region') ??
    request.headers.get('cloudfront-viewer-country-region') ??
    request.headers.get('x-region-code');

  // Read edge runtime geo context when proxy headers aren't forwarded (zero SDK imports).
  if (!country || !region) {
    const cfCtx = (globalThis as Record<symbol, unknown>)[
      Symbol.for('__cloudflare-context__')
    ] as { cf?: { country?: string; regionCode?: string } } | undefined;
    if (!country && typeof cfCtx?.cf?.country === 'string') {
      country = cfCtx.cf.country;
    }
    if (!region && typeof cfCtx?.cf?.regionCode === 'string') {
      region = cfCtx.cf.regionCode;
    }
  }

  return { country, region };
}

function isValidLocale(value?: string): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase();
  if (host === 'www.isitayush.dev') {
    const target = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      'https://isitayush.dev',
    );
    return NextResponse.redirect(target, 301);
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.next();
  }

  const { pathname, locale } = request.nextUrl;
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/auth') ||
    pathname === '/gpg' ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  if (isBotUserAgent(request.headers.get('user-agent'))) {
    return NextResponse.next();
  }

  // Respect explicit locale prefix in the URL (e.g. /hi/..., /ta/...).
  if (locale !== DEFAULT_LOCALE) {
    return NextResponse.next();
  }

  // Explicit choice saved by LocaleSwitcher always wins over region detection.
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (isValidLocale(cookieLocale)) {
    if (cookieLocale === DEFAULT_LOCALE) {
      return NextResponse.next();
    }
    const targetUrl = request.nextUrl.clone();
    targetUrl.locale = cookieLocale;
    return NextResponse.redirect(targetUrl);
  }

  const { country, region } = getGeo(request);
  const detected =
    detectLocaleFromRegion(country, region) ??
    detectLocaleFromAcceptLanguage(request.headers.get('accept-language')) ??
    DEFAULT_LOCALE;

  if (detected !== DEFAULT_LOCALE) {
    const targetUrl = request.nextUrl.clone();
    targetUrl.locale = detected;
    return NextResponse.redirect(targetUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/((?!api|_next|auth|gpg|.*\\..*).*)'],
};
