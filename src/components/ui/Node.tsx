import { stack } from '@src/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import { Github } from '@src/components/ui/BrandIcons';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import type { Project, ProjectDomain } from '@src/pages/projects';
import { formatDate, localizeDigits, useI18n } from '@src/i18n';
import type { Technologies } from '@src/lib/utils';

const DOMAIN_BADGE: Record<ProjectDomain, string> = {
  hardware: 'hardware',
  systems: 'systems',
  web: 'web',
};

export const Node = ({
  node,
  index,
  activeTech,
  onSelectTech,
  children,
}: {
  node: Project;
  index?: number;
  activeTech?: keyof Technologies | null;
  onSelectTech?: (tech: keyof Technologies) => void;
  children?: ReactNode;
}) => {
  const { locale, t } = useI18n();
  const numLabel =
    index !== undefined
      ? localizeDigits(String(index + 1).padStart(2, '0'), locale)
      : null;
  const visibleTech = node.technologies.filter((tech) => tech in stack);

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
          <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
            <h2 className="font-sans text-lg font-semibold tracking-normal text-[var(--fg)] sm:text-xl">
              {node.name}
            </h2>
            <span className="shrink-0 font-sans text-xs tabular-nums tracking-normal text-[var(--muted)]">
              {DOMAIN_BADGE[node.domain]} ·{' '}
              {formatDate(node.timeline.from, locale, 'short') +
                (node.timeline.to
                  ? ' — ' + formatDate(node.timeline.to, locale, 'short')
                  : '')}
            </span>
          </div>
          <p className="font-sans text-sm font-light leading-relaxed tracking-normal text-[var(--muted)]">
            {t.projects.descriptions[node.key]}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            {visibleTech.map((tech, i) => {
              const isSelected = activeTech === tech;
              return (
                <Fragment key={tech}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectTech?.(tech)}
                    className={`inline-flex min-h-[24px] cursor-pointer items-center border-b pb-0.5 font-mono text-[11px] tracking-[0.02em] transition-colors ${
                      isSelected
                        ? 'border-[var(--spot-text)] text-[var(--spot-text)]'
                        : 'border-transparent text-[var(--muted)] hover:border-[var(--strong)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {stack[tech].name}
                  </button>
                  {i < visibleTech.length - 1 && (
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
          <div className="flex flex-wrap items-center gap-5 pt-0.5">
            {node.github && (
              <Link
                href={node.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[24px] items-center gap-1.5 border-b border-transparent pb-0.5 font-sans text-xs tracking-normal text-[var(--fg)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--spot-text)]"
              >
                <Github size={14} aria-hidden="true" />
                <span>{t.projects.source}</span>
              </Link>
            )}
            {node.website && (
              <Link
                href={node.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[24px] items-center gap-1 border-b border-transparent pb-0.5 font-sans text-xs tracking-normal text-[var(--fg)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--spot-text)]"
              >
                <span>{t.projects.visit}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
      {children}
    </>
  );
};
