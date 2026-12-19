import { useRouter } from 'next/router';
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  resolveLocale,
  type Locale,
} from './config';
import type { Messages } from './types';
import en from './messages/en';
import hi from './messages/hi';
import bn from './messages/bn';
import mr from './messages/mr';
import te from './messages/te';
import ta from './messages/ta';
import gu from './messages/gu';
import kn from './messages/kn';
import ml from './messages/ml';
import pa from './messages/pa';

const MESSAGES: Record<Locale, Messages> = {
  en,
  hi,
  bn,
  mr,
  te,
  ta,
  gu,
  kn,
  ml,
  pa,
};

export function getMessages(locale?: string): Messages {
  return MESSAGES[resolveLocale(locale)] ?? MESSAGES[DEFAULT_LOCALE];
}

export function useI18n() {
  const router = useRouter();
  const locale = resolveLocale(router.locale);
  const meta = LOCALE_META[locale];
  return {
    locale,
    t: MESSAGES[locale],
    meta,
    intlLocale: meta.intlLocale,
  };
}

export * from './config';
export type { Messages, ProjectKey } from './types';
