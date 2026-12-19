import { useEffect, useState } from 'react';

const FALLBACK_BIRTH_MS = Date.parse('2004-04-25T03:15:00.000Z');
const MS_PER_YEAR = 31556952000;

function getBirthMs(): number {
  const raw = process.env.NEXT_PUBLIC_BIRTHDAY;
  if (raw) {
    const parsed = Date.parse(raw);
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }
  return FALLBACK_BIRTH_MS;
}

interface AgeCounterProps {
  precision?: 'full' | 'short';
  className?: string;
}

export const AgeCounter = ({
  precision = 'full',
  className,
}: AgeCounterProps) => {
  const [age, setAge] = useState<number | null>(null);

  useEffect(() => {
    const birthMs = getBirthMs();
    let rafId = 0;

    const tick = () => {
      setAge((Date.now() - birthMs) / MS_PER_YEAR);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const display =
    age === null
      ? precision === 'short'
        ? '--.--'
        : '--.---------'
      : precision === 'short'
        ? age.toFixed(2)
        : age.toFixed(9);

  return (
    <span className={className ?? 'font-mono tabular-nums'}>{display}</span>
  );
};
