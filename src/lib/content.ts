import { entries } from '../../.velite';

export type { Entry } from '../../.velite';

// Canonical English entries (used for sitemap, RSS, and fallback).
export const allEntries = entries.filter((e) => e.locale === 'en');

export function getEntriesForLocale(locale: string) {
  return allEntries.map(
    (enEntry) =>
      entries.find((e) => e.locale === locale && e.slugId === enEntry.slugId) ??
      enEntry,
  );
}

export function getEntryBySlug(slug: string, locale: string) {
  return (
    entries.find((e) => e.locale === locale && e.slugId === slug) ??
    allEntries.find((e) => e.slugId === slug)
  );
}
