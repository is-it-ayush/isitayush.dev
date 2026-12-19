import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { toast } from '@src/lib/useToast';
import { JuneSheet } from '@src/components/fragments/JuneSheet';
import { useApplicationState } from '@src/lib/useApplicationState';
import { SIG_A, SIG_D, d, fnv1a } from '@src/lib/signals';

const H1 = 2185322597;
const H2 = 689258020;
const H3 = 2593167204;

const T1 = [64, 94, 66, 72, 14, 88, 95, 65, 78, 12, 88, 94, 1];
const T2 = [
  24, 29, 12, 101, 84, 15, 64, 95, 89, 94, 13, 93, 70, 87, 68, 74, 64, 13, 66,
  64, 83, 65, 78, 72, 3,
];
const T3 = [
  90, 78, 94, 64, 71, 92, 67, 67, 68, 66, 13, 74, 74, 94, 67, 78, 72, 3,
];
const T4 = [
  64, 94, 66, 72, 14, 70, 67, 10, 88, 64, 72, 75, 95, 89, 68, 76, 12, 66, 64,
  15, 68, 66, 78, 12, 70, 75, 86, 82, 69, 74, 94, 73, 0,
];
const C1 = [24, 29, 2, 29, 14, 103, 74];

function isField(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function ViewportProbe() {
  const router = useRouter();
  const [appState] = useApplicationState();
  const [gridOn, setGridOn] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [viewport, setViewport] = useState({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    console.log(
      `%c${d(C1)}`,
      'color:#888;font-family:monospace;font-size:10px;',
    );
  }, []);

  useEffect(() => {
    const syncViewport = () => {
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
        dpr: Math.round((window.devicePixelRatio || 1) * 100) / 100,
      });
    };

    const onToggle = () => {
      setGridOn((prev) => {
        const next = !prev;
        document.documentElement.dataset.grid = next ? '1' : '0';
        if (next) syncViewport();
        return next;
      });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGridOn(false);
        document.documentElement.dataset.grid = '0';
      }
    };

    window.addEventListener(SIG_D, onToggle);
    window.addEventListener('resize', syncViewport);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(SIG_D, onToggle);
      window.removeEventListener('resize', syncViewport);
      document.removeEventListener('keydown', onKeyDown);
      delete document.documentElement.dataset.grid;
    };
  }, []);

  useEffect(() => {
    let charBuf = '';
    const keyBuf: string[] = [];

    const fireA = () => {
      toast({
        title: d(T1),
        description: d(T2),
      });
      if (router.pathname === '/') {
        window.dispatchEvent(new CustomEvent(SIG_A));
      } else {
        setSheetOpen(true);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isField(e.target)) return;
      const lower = e.key.toLowerCase();

      keyBuf.push(lower);
      if (keyBuf.length > 10) keyBuf.shift();
      if (keyBuf.length === 10 && fnv1a(keyBuf.join('|')) === H3) {
        keyBuf.length = 0;
        fireA();
        return;
      }

      if (lower.length === 1 && /[a-z]/.test(lower)) {
        charBuf = (charBuf + lower).slice(-4);
        const h = fnv1a(charBuf);
        if (h === H1) {
          charBuf = '';
          fireA();
        } else if (h === H2) {
          charBuf = '';
          toast({
            title: d(T3),
            description: d(T4),
          });
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [router.pathname]);

  const activeTheme = appState.theme ?? 'system';

  return (
    <>
      {gridOn && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        >
          <span className="fixed left-3 top-3 h-4 w-4 border-l border-t border-[var(--spot-text)]" />
          <span className="fixed right-3 top-3 h-4 w-4 border-r border-t border-[var(--spot-text)] lg:right-[52px]" />
          <span className="fixed bottom-3 right-3 h-4 w-4 border-b border-r border-[var(--spot-text)] lg:right-[52px]" />
          <span className="fixed bottom-3 left-3 border border-[var(--spot-text)] bg-[var(--bg)]/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[var(--fg)]">
            {viewport.w}×{viewport.h}px · DPR {viewport.dpr} ·{' '}
            {activeTheme.toUpperCase()} · {appState.pigment.toUpperCase()}
          </span>
        </div>
      )}
      <JuneSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onViewOnBench={() => {
          if (router.pathname === '/') {
            window.dispatchEvent(new CustomEvent(SIG_A));
          } else {
            router.push('/').then(() => {
              window.setTimeout(() => {
                window.dispatchEvent(new CustomEvent(SIG_A));
              }, 120);
            });
          }
        }}
      />
    </>
  );
}
