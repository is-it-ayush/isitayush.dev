import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { Globe } from 'lucide-react';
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
    if (next === locale) return;
    setLocaleCookie(next);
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
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-light opacity-80 transition-opacity hover:opacity-100"
      >
        <Globe size={14} aria-hidden="true" />
        <span>{locale === 'en' ? 'en' : LOCALE_META[locale].label}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className="absolute right-0 top-7 z-50 min-w-[160px] rounded-md border border-black/10 bg-[#E8E8E8] p-1 shadow-lg dark:border-white/10 dark:bg-black"
        >
          {LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const active = loc === locale;
            return (
              <li key={loc} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => handleSelect(loc)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded px-2.5 py-1.5 text-left text-sm transition-colors ${
                    active
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'font-light hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  <span>{meta.label}</span>
                  <span
                    className={`text-xs uppercase ${active ? 'opacity-80' : 'opacity-45'}`}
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
