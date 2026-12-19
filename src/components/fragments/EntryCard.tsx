import { formatCompactDate, localizeDigits, useI18n } from '@src/i18n';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import Highlighter from 'react-highlight-words';

export type BlogIndexEntry = {
  slugId: string;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  tags: string[];
  readingMinutes: number;
};

export function EntryCard({
  entry,
  search,
  index,
  activeTag,
  onSelectTag,
  children,
}: {
  entry: BlogIndexEntry;
  search: string;
  index?: number;
  activeTag?: string | null;
  onSelectTag?: (tag: string) => void;
  children?: ReactNode;
}) {
  const { locale, t } = useI18n();
  const searchTerms = search.toLowerCase().split(' ');
  const numLabel =
    index !== undefined
      ? localizeDigits(String(index + 1).padStart(2, '0'), locale)
      : null;

  return (
    <>
      <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 py-5 sm:grid-cols-[2.25rem_minmax(0,1fr)] sm:gap-x-4">
        {numLabel ? (
          <span className="pt-1 font-sans text-xs font-semibold tabular-nums tracking-normal text-[var(--spot-text)]">
            {numLabel}
          </span>
        ) : (
          <span />
        )}
        <div className="flex min-w-0 flex-col gap-2">
          {/* Keep clickable tags outside <Link> to avoid nested interactive elements */}
          <Link href={entry.slug} className="group flex flex-col gap-1.5">
            <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
              <span className="font-sans text-base font-medium leading-snug tracking-normal text-[var(--fg)] transition-colors group-hover:text-[var(--spot-text)]">
                <Highlighter
                  highlightClassName="bg-[var(--spot)] text-[var(--spot-ink)]"
                  searchWords={searchTerms}
                  autoEscape={true}
                  textToHighlight={entry.title}
                />
              </span>
              <span className="shrink-0 whitespace-nowrap font-sans text-xs tabular-nums tracking-normal text-[var(--muted)]">
                {formatCompactDate(entry.publishedAt, locale)}
              </span>
            </div>
            <p className="font-sans text-sm font-light leading-relaxed tracking-normal text-[var(--muted)]">
              {entry.summary.length > 140
                ? entry.summary.slice(0, 140) + '...'
                : entry.summary}
            </p>
          </Link>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            {entry.readingMinutes > 0 && (
              <span className="font-sans text-xs tabular-nums tracking-normal text-[var(--muted)]">
                {t.blog.minRead.replace(
                  '{minutes}',
                  localizeDigits(entry.readingMinutes, locale),
                )}
              </span>
            )}
            {entry.readingMinutes > 0 && entry.tags.length > 0 && (
              <span
                className="select-none text-xs text-[var(--line)]"
                aria-hidden="true"
              >
                —
              </span>
            )}
            {entry.tags.map((tag, i) => {
              const isSelected = activeTag === tag;
              return (
                <Fragment key={tag}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectTag?.(tag)}
                    className={`inline-flex min-h-[24px] cursor-pointer items-center border-b pb-0.5 font-mono text-[11px] tracking-[0.02em] transition-colors ${
                      isSelected
                        ? 'border-[var(--spot-text)] text-[var(--spot-text)]'
                        : 'border-transparent text-[var(--muted)] hover:border-[var(--strong)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Highlighter
                      highlightClassName="bg-[var(--spot)] text-[var(--spot-ink)]"
                      searchWords={searchTerms}
                      autoEscape={true}
                      textToHighlight={tag}
                    />
                  </button>
                  {i < entry.tags.length - 1 && (
                    <span
                      className="select-none text-xs text-[var(--line)]"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
      {children}
    </>
  );
}
