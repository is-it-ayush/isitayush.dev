import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SIG_B } from '@src/lib/signals';

export const JUNE_PHOTOS = [
  {
    src: '/assets/june/june-1.webp',
    alt: 'June the tabby cat sleeping curled on a black-and-white patterned blanket',
    label: '01',
  },
  {
    src: '/assets/june/june-2.webp',
    alt: 'June the tabby cat napping peacefully on a teal towel',
    label: '02',
  },
] as const;

export const JUNE_PETS_KEY = 'june-pets';

export function readJunePets(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = Number(localStorage.getItem(JUNE_PETS_KEY) ?? '0');
    return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 0;
  } catch {
    return 0;
  }
}

export function writeJunePets(count: number) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(JUNE_PETS_KEY, String(count));
  } catch {
    // ignore storage errors
  }
}

interface JuneSheetProps {
  open: boolean;
  onClose: () => void;
  onViewOnBench?: () => void;
}

export function JuneSheet({ open, onClose, onViewOnBench }: JuneSheetProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [pets, setPets] = useState(() => readJunePets());
  const [justPet, setJustPet] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!justPet) return;
    const timer = window.setTimeout(() => setJustPet(false), 450);
    return () => window.clearTimeout(timer);
  }, [justPet]);

  if (!open) return null;

  const activePhoto = JUNE_PHOTOS[photoIdx] ?? JUNE_PHOTOS[0];

  const handlePet = () => {
    const next = readJunePets() + 1;
    writeJunePets(next);
    setPets(next);
    setJustPet(true);
    window.dispatchEvent(new CustomEvent(SIG_B, { detail: next }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="June the cat"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-lg flex-col border border-[var(--strong)] bg-[var(--bg)] text-[var(--fg)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-sans text-lg font-bold tracking-normal text-[var(--spot-text)]">
              june.
            </h2>
            <span className="font-mono text-[11px] tracking-[0.04em] text-[var(--muted)]">
              ~2 yrs · 26 Hz purr
            </span>
          </div>
          <button
            type="button"
            aria-label="Close June sheet"
            onClick={onClose}
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-[var(--code-bg)] p-3">
          <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              loading="lazy"
              className={`h-full w-full object-cover transition-transform duration-300 ${
                justPet ? 'scale-[1.025]' : 'scale-100'
              }`}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="June photos"
            >
              {JUNE_PHOTOS.map((photo, idx) => {
                const active = idx === photoIdx;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPhotoIdx(idx)}
                    className={`min-h-[26px] min-w-[34px] cursor-pointer border px-2 font-mono text-[11px] transition-colors ${
                      active
                        ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {photo.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
              {justPet ? 'purrr…' : `pets: ${pets}`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-4 py-3">
          <button
            type="button"
            onClick={handlePet}
            className="min-h-[28px] cursor-pointer border border-[var(--strong)] bg-[var(--spot)] px-3 py-1 font-mono text-xs text-[var(--spot-ink)] transition-opacity hover:opacity-90"
          >
            pet june
          </button>
          {onViewOnBench && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewOnBench();
              }}
              className="min-h-[28px] cursor-pointer border-b border-transparent pb-0.5 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--spot-text)]"
            >
              view on bench →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
