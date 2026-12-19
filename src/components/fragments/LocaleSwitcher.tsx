import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { LOCALE_META, LOCALES, useI18n, type Locale } from '@src/i18n';

function setLocaleCookie(next: Locale) {
  document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`;
}

export const LocaleSwitcher = () => {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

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
  }, [open]);

  const handleSelect = async (next: Locale) => {
    setOpen(false);
    setLocaleCookie(next);
    if (next === locale) return;
    await router.push(router.asPath, router.asPath, { locale: next });
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        aria-label={t.nav.switchLanguage}
        aria-expanded={open}
        aria-haspopup="listbox"
        title={t.nav.switchLanguage}
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer text-sm font-light underline-offset-4 hover:underline"
      >
        {locale === 'en' ? 'en.' : `${LOCALE_META[locale].label}.`}
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className="absolute right-0 top-7 z-50 grid w-64 grid-cols-2 gap-1 rounded-md border border-black/15 bg-[#E8E8E8]/95 p-1.5 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-black/95"
        >
          {LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const active = loc === locale;
            return (
              <li key={loc} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => handleSelect(loc)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-sm transition-colors ${
                    active
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'font-light hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">{meta.label}</span>
                  <span
                    className={`text-[10px] uppercase tracking-wider ${active ? 'opacity-75' : 'opacity-40'}`}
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
