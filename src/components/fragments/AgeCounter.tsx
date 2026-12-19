import { useEffect, useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@src/components/ui/Tooltip';
import { useI18n } from '@src/i18n';

const MS_PER_YEAR = 31556952000;

export const AgeCounter = () => {
  const [age, setAge] = useState<string | null>(null);
  const { t } = useI18n();

  useEffect(() => {
    const myBday = process.env.NEXT_PUBLIC_BIRTHDAY;
    if (!myBday) {
      console.error(
        'Blocks/Error: The environment variable NEXT_PUBLIC_BIRTHDAY is not set.',
      );
      return;
    }

    const birthMs = Date.parse(myBday);
    if (Number.isNaN(birthMs)) {
      console.error('Blocks/Error: NEXT_PUBLIC_BIRTHDAY is not a valid date.');
      return;
    }

    let frameId = 0;
    const tick = () => {
      const years = (Date.now() - birthMs) / MS_PER_YEAR;
      setAge(years.toFixed(9));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const [years, fraction] = (age ?? '00.000000000').split('.');

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <p className="inline-flex w-fit cursor-default items-center gap-2 text-black/75 transition-opacity hover:text-black dark:text-white/75 dark:hover:text-white">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-current opacity-40"
            />
            <span
              className={`font-mono text-sm tabular-nums tracking-tight ${age ? '' : 'opacity-0'}`}
            >
              {years}
              <span className="opacity-55">.{fraction}</span>
            </span>
          </p>
        </TooltipTrigger>
        <TooltipContent>{t.home.ageTooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
