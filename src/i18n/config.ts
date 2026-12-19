export const LOCALES = [
  'en',
  'hi',
  'bn',
  'mr',
  'te',
  'ta',
  'gu',
  'kn',
  'ml',
  'pa',
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<
  Locale,
  { label: string; englishName: string; ogLocale: string; intlLocale: string }
> = {
  en: {
    label: 'English',
    englishName: 'English',
    ogLocale: 'en_IN',
    intlLocale: 'en-IN',
  },
  hi: {
    label: 'हिन्दी',
    englishName: 'Hindi',
    ogLocale: 'hi_IN',
    intlLocale: 'hi-IN',
  },
  bn: {
    label: 'বাংলা',
    englishName: 'Bengali',
    ogLocale: 'bn_IN',
    intlLocale: 'bn-IN',
  },
  mr: {
    label: 'मराठी',
    englishName: 'Marathi',
    ogLocale: 'mr_IN',
    intlLocale: 'mr-IN',
  },
  te: {
    label: 'తెలుగు',
    englishName: 'Telugu',
    ogLocale: 'te_IN',
    intlLocale: 'te-IN',
  },
  ta: {
    label: 'தமிழ்',
    englishName: 'Tamil',
    ogLocale: 'ta_IN',
    intlLocale: 'ta-IN',
  },
  gu: {
    label: 'ગુજરાતી',
    englishName: 'Gujarati',
    ogLocale: 'gu_IN',
    intlLocale: 'gu-IN',
  },
  kn: {
    label: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    ogLocale: 'kn_IN',
    intlLocale: 'kn-IN',
  },
  ml: {
    label: 'മലയാളം',
    englishName: 'Malayalam',
    ogLocale: 'ml_IN',
    intlLocale: 'ml-IN',
  },
  pa: {
    label: 'ਪੰਜਾਬੀ',
    englishName: 'Punjabi',
    ogLocale: 'pa_IN',
    intlLocale: 'pa-IN',
  },
};

export function resolveLocale(locale?: string): Locale {
  if (locale && (LOCALES as readonly string[]).includes(locale)) {
    return locale as Locale;
  }
  return DEFAULT_LOCALE;
}

export function localizedUrl(
  baseUrl: string,
  path: string,
  locale: Locale,
): string {
  const normalizedBase = baseUrl.replace(/\/$/, '');
  const normalizedPath =
    path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return `${normalizedBase}${normalizedPath}`;
  }
  return `${normalizedBase}/${locale}${normalizedPath}`;
}

export function getAlternateLinks(
  baseUrl: string,
  path: string,
): { hrefLang: string; href: string }[] {
  return [
    ...LOCALES.map((loc) => ({
      hrefLang: loc,
      href: localizedUrl(baseUrl, path, loc),
    })),
    {
      hrefLang: 'x-default',
      href: localizedUrl(baseUrl, path, DEFAULT_LOCALE),
    },
  ];
}

export function formatDate(
  isoDate: string,
  locale: Locale,
  style: 'long' | 'short' = 'long',
): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(LOCALE_META[locale].intlLocale, {
    year: 'numeric',
    month: style === 'short' ? 'short' : 'long',
    ...(style === 'short' ? {} : { day: 'numeric' }),
    timeZone: 'UTC',
  }).format(date);
}
