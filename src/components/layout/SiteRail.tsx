import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowLeft, X } from 'lucide-react';
import { LocaleSwitcher } from '@src/components/fragments/LocaleSwitcher';
import { ThemeButton } from '@src/components/fragments/ThemeButton';
import { AuthButtons } from '@src/components/fragments/AuthButtons';
import { useApplicationState } from '@src/lib/useApplicationState';
import { PIGMENTS, SWATCH_HEX, type Pigment } from '@src/lib/pigments';
import { useI18n } from '@src/i18n';
import { SIG_D } from '@src/lib/signals';

export function SiteRail() {
  const { t } = useI18n();
  const [appState, setAppState] = useApplicationState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [gridOn, setGridOn] = useState(false);

  useEffect(() => {
    const syncGrid = () => {
      setGridOn(document.documentElement.dataset.grid === '1');
    };
    const observer = new MutationObserver(syncGrid);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-grid'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleChipClick = (p: Pigment) => {
    setAppState({ pigment: p, manualPigment: true });
  };

  return (
    <>
      {/* Desktop persistent far-right 44px rail */}
      <aside
        aria-label="Site controls"
        className="fixed bottom-0 right-0 top-0 z-30 hidden w-[44px] select-none flex-col items-center justify-between border-l border-[var(--line)] bg-[var(--bg)] py-4 text-[var(--fg)] lg:flex"
      >
        <div className="flex flex-col items-center gap-4">
          <Link
            href="/"
            title="ayush."
            aria-label="ayush."
            className="flex h-6 w-6 items-center justify-center transition-opacity hover:opacity-75"
          >
            <span
              className="block h-2.5 w-2.5 bg-[var(--spot)] transition-colors duration-200"
              aria-hidden="true"
            />
          </Link>
          <span
            className="vertical-rl whitespace-nowrap font-sans text-[12px] font-medium leading-tight tracking-normal opacity-80"
            aria-hidden="true"
          >
            {t.home.ribbon}
          </span>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <LocaleSwitcher variant="rail" />
          <ThemeButton variant="rail" />
          <AuthButtons variant="rail" />
          <span className="my-0.5 h-px w-4 bg-[var(--line)]" />
          <div
            className="flex flex-col gap-0.5"
            role="group"
            aria-label="Pigment registration marks"
          >
            {PIGMENTS.map((p) => {
              const active = appState.pigment === p;
              return (
                <button
                  key={p}
                  type="button"
                  title={p}
                  aria-label={`${p} pigment`}
                  aria-pressed={active}
                  onClick={() => handleChipClick(p)}
                  className="group flex h-6 w-6 cursor-pointer items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 w-2.5 border border-black/30 transition-transform group-hover:scale-115 dark:border-white/30 ${
                      active
                        ? 'outline outline-1 outline-offset-2 outline-[var(--fg)]'
                        : ''
                    }`}
                    style={{ backgroundColor: SWATCH_HEX[p] }}
                  />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-label="Registration mark"
            aria-pressed={gridOn}
            onClick={() => {
              window.dispatchEvent(new CustomEvent(SIG_D));
            }}
            className={`mt-1 flex h-6 w-6 cursor-pointer items-center justify-center transition-colors ${
              gridOn
                ? 'text-[var(--spot-text)]'
                : 'text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              aria-hidden="true"
            >
              <line x1="10" y1="2" x2="10" y2="18" />
              <line x1="2" y1="10" x2="18" y2="10" />
            </svg>
          </button>
        </div>
      </aside>

      {/* Mobile floating menu trigger */}
      <button
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        className="fixed bottom-4 right-4 z-40 inline-flex cursor-pointer items-center gap-2 border border-[var(--strong)] bg-[var(--bg)]/95 px-3 py-2 font-mono text-[11px] tracking-[0.04em] text-[var(--fg)] backdrop-blur-sm transition-colors hover:border-[var(--fg)] lg:hidden"
      >
        <span
          className="inline-block h-1.5 w-1.5 bg-[var(--spot)] transition-colors duration-200"
          aria-hidden="true"
        />
        <span>menu.</span>
      </button>

      {/* Mobile bottom sheet drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end bg-black/55 backdrop-blur-xs lg:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85dvh] w-full flex-col gap-5 overflow-y-auto border-t border-[var(--strong)] bg-[var(--bg)] p-5 text-[var(--fg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg)]"
              >
                <span className="inline-block h-2 w-2 bg-[var(--spot)]" />
                <span>ayush.</span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[var(--line)] text-[var(--muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
              >
                <X size={14} />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-wrap gap-5 font-mono text-xs"
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="border-b border-transparent pb-0.5 text-[var(--fg)] hover:border-[var(--spot-text)]"
              >
                /
              </Link>
              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                className="border-b border-transparent pb-0.5 text-[var(--fg)] hover:border-[var(--spot-text)]"
              >
                {t.nav.blog}
              </Link>
              <Link
                href="/projects"
                onClick={() => setMenuOpen(false)}
                className="border-b border-transparent pb-0.5 text-[var(--fg)] hover:border-[var(--spot-text)]"
              >
                {t.nav.projects}
              </Link>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--line)] py-3">
              <div className="flex items-center gap-5">
                <ThemeButton variant="text" />
                <AuthButtons
                  variant="text"
                  onAction={() => setMenuOpen(false)}
                />
              </div>
              <div
                className="flex items-center gap-2"
                role="group"
                aria-label="Pigment registration marks"
              >
                {PIGMENTS.map((p) => {
                  const active = appState.pigment === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      title={p}
                      aria-label={`${p} pigment`}
                      aria-pressed={active}
                      onClick={() => handleChipClick(p)}
                      className={`h-3 w-3 cursor-pointer border border-black/30 dark:border-white/30 ${
                        active
                          ? 'outline outline-1 outline-offset-2 outline-[var(--fg)]'
                          : ''
                      }`}
                      style={{ backgroundColor: SWATCH_HEX[p] }}
                    />
                  );
                })}
              </div>
            </div>

            <LocaleSwitcher
              variant="drawer"
              onSelect={() => setMenuOpen(false)}
            />

            <div className="flex items-center justify-between gap-2 pt-1 text-[var(--muted)]">
              <span className="font-sans text-xs tracking-normal">
                {t.home.ribbon}
              </span>
              <span className="font-mono text-[10px] tracking-[0.04em]">
                09DWLPG6152H1Z9
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function FloatingBreadcrumb({
  previousRoute,
}: {
  previousRoute: string | null;
}) {
  const router = useRouter();
  const { t } = useI18n();

  if (router.pathname === '/') return null;

  const isBlog = router.pathname.startsWith('/blog');
  const isBlogPost = router.pathname === '/blog/[slug]';
  const isProjects = router.pathname.startsWith('/projects');
  const isSignin = router.pathname === '/auth/signin';
  const is404 = router.pathname === '/404';
  const is500 = router.pathname === '/500';
  const slug =
    typeof router.query.slug === 'string' ? router.query.slug : undefined;

  return (
    <nav
      aria-label="Breadcrumb"
      className="fixed left-3.5 top-3.5 z-30 inline-flex max-w-[calc(100vw-28px)] items-center gap-1.5 border border-[var(--line)] bg-[var(--bg)]/90 px-2.5 py-1.5 font-mono text-[11px] backdrop-blur-sm sm:left-4 sm:top-4 lg:max-w-[calc(100vw-80px)]"
    >
      {previousRoute && (
        <>
          <button
            type="button"
            onClick={() => router.back()}
            aria-label={t.nav.back}
            title={t.nav.back}
            className="inline-flex cursor-pointer items-center text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft size={12} />
          </button>
          <span className="text-[var(--line)]">|</span>
        </>
      )}
      <Link
        href="/"
        className="inline-flex shrink-0 items-center gap-1.5 text-[var(--fg)] transition-opacity hover:opacity-75"
      >
        <span
          className="inline-block h-1.5 w-1.5 bg-[var(--spot)] transition-colors duration-200"
          aria-hidden="true"
        />
        <span>ayush.</span>
      </Link>
      {isBlog && (
        <>
          <span className="text-[var(--line)]">/</span>
          <Link
            href="/blog"
            className={`shrink-0 transition-colors hover:text-[var(--fg)] ${
              isBlogPost ? 'text-[var(--muted)]' : 'text-[var(--fg)]'
            }`}
          >
            blog
          </Link>
        </>
      )}
      {isBlogPost && slug && (
        <>
          <span className="text-[var(--line)]">/</span>
          <span className="max-w-[140px] truncate text-[var(--muted)] sm:max-w-[260px]">
            {slug}
          </span>
        </>
      )}
      {isProjects && (
        <>
          <span className="text-[var(--line)]">/</span>
          <span className="text-[var(--fg)]">projects</span>
        </>
      )}
      {isSignin && (
        <>
          <span className="text-[var(--line)]">/</span>
          <span className="text-[var(--fg)]">signin</span>
        </>
      )}
      {is404 && (
        <>
          <span className="text-[var(--line)]">/</span>
          <span className="text-[var(--fg)]">404</span>
        </>
      )}
      {is500 && (
        <>
          <span className="text-[var(--line)]">/</span>
          <span className="text-[var(--fg)]">500</span>
        </>
      )}
    </nav>
  );
}
