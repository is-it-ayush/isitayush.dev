import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { LOCALE_META, LOCALES, useI18n, type Locale } from '@src/i18n';

const SHORT_LOCALE_LABEL: Record<Locale, string> = {
  en: 'en',
  hi: 'हि',
  bn: 'বা',
  mr: 'मरा',
  te: 'తె',
  ta: 'த',
  gu: 'ગુ',
  kn: 'ಕ',
  ml: 'മ',
  pa: 'ਪੰ',
};

function setLocaleCookie(next: Locale) {
  document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`;
}

interface LocaleSwitcherProps {
  variant?: 'drawer' | 'inline' | 'rail';
  onSelect?: () => void;
}

export const LocaleSwitcher = ({
  variant = 'rail',
  onSelect,
}: LocaleSwitcherProps) => {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant === 'drawer') return;

    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, variant]);

  const handleSelect = async (next: Locale) => {
    setOpen(false);
    setLocaleCookie(next);
    onSelect?.();
    if (next === locale) return;
    await router.push(router.asPath, router.asPath, { locale: next });
  };

  if (variant === 'drawer') {
    return (
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]">
          {t.nav.language}
        </span>
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className="grid grid-cols-2 gap-1"
        >
          {LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const active = loc === locale;
            return (
              <li key={loc} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => handleSelect(loc)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 border px-2.5 py-1.5 text-left font-sans text-xs tracking-normal transition-colors ${
                    active
                      ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]'
                      : 'border-[var(--line)] text-[var(--fg)] hover:border-[var(--fg)]'
                  }`}
                >
                  <span className="truncate">{meta.label}</span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      active ? 'opacity-75' : 'opacity-45'
                    }`}
                  >
                    {loc}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        aria-label={
          variant === 'rail'
            ? `${SHORT_LOCALE_LABEL[locale]} — ${t.nav.switchLanguage}`
            : `${locale === 'en' ? 'en.' : `${LOCALE_META[locale].label}.`} — ${t.nav.switchLanguage}`
        }
        aria-expanded={open}
        aria-haspopup="listbox"
        title={LOCALE_META[locale].label}
        onClick={() => setOpen((prev) => !prev)}
        className={
          variant === 'rail'
            ? 'flex h-7 w-7 cursor-pointer items-center justify-center border border-transparent font-sans text-xs tracking-normal text-[var(--muted)] transition-colors hover:border-[var(--line)] hover:text-[var(--fg)]'
            : 'cursor-pointer border-b border-transparent pb-0.5 font-sans text-xs tracking-normal text-[var(--muted)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--fg)]'
        }
      >
        {variant === 'rail'
          ? SHORT_LOCALE_LABEL[locale]
          : locale === 'en'
            ? 'en.'
            : `${LOCALE_META[locale].label}.`}
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className={
            variant === 'rail'
              ? 'absolute bottom-0 right-10 z-50 grid w-60 max-w-[calc(100vw-60px)] grid-cols-2 gap-1 rounded-none border border-[var(--strong)] bg-[var(--bg)] p-1.5'
              : 'absolute right-0 top-7 z-50 grid w-60 max-w-[calc(100vw-24px)] grid-cols-2 gap-1 rounded-none border border-[var(--line)] bg-[var(--bg)] p-1.5'
          }
        >
          {LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const active = loc === locale;
            return (
              <li key={loc} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => handleSelect(loc)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-none px-2.5 py-1.5 text-left font-sans text-xs tracking-normal transition-colors ${
                    active
                      ? 'bg-[var(--fg)] text-[var(--bg)]'
                      : 'text-[var(--fg)] hover:bg-[var(--line)]'
                  }`}
                >
                  <span className="truncate">{meta.label}</span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      active ? 'opacity-75' : 'opacity-40'
                    }`}
                  >
                    {loc}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
