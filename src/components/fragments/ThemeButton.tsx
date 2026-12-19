import { useEffect } from 'react';
import { Button } from '@src/components/ui/Button';
import type { Theme } from '@src/lib/useApplicationState';
import { useApplicationState } from '@src/lib/useApplicationState';
import { useI18n } from '@src/i18n';

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem('theme');
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

function applyThemeToDocument(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');
  root.style.colorScheme = theme;
}

export const ThemeButton = () => {
  const [appState, setAppState] = useApplicationState();
  const { t } = useI18n();

  useEffect(() => {
    const syncTheme = (theme: Theme) => {
      applyThemeToDocument(theme);
      setAppState({ theme });
    };

    // Keep system-default native by only reading localStorage here (never writing it on mount).
    syncTheme(getStoredTheme() ?? getSystemTheme());

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        syncTheme(event.matches ? 'dark' : 'light');
      }
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === 'theme') {
        const stored =
          event.newValue === 'dark' || event.newValue === 'light'
            ? event.newValue
            : null;
        syncTheme(stored ?? getSystemTheme());
      }
    };

    media.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      media.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleTheme() {
    const current: Theme =
      appState.theme ??
      (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    const next: Theme = current === 'dark' ? 'light' : 'dark';

    applyThemeToDocument(next);
    setAppState({ theme: next });

    try {
      // Returning to the OS theme clears the override so system changes apply again.
      if (next === getSystemTheme()) {
        localStorage.removeItem('theme');
      } else {
        localStorage.setItem('theme', next);
      }
    } catch {
      // ignore storage errors
    }
  }

  return (
    <Button
      tooltip={
        appState.theme
          ? appState.theme === 'dark'
            ? t.theme.switchToLight
            : t.theme.switchToDark
          : t.theme.toggle
      }
      onClick={toggleTheme}
    >
      <span className="text-sm font-light dark:hidden">{t.theme.dark}</span>
      <span className="hidden text-sm font-light dark:inline">
        {t.theme.light}
      </span>
    </Button>
  );
};
