import { useMemo, useState } from 'react';
import { Node } from '@src/components/ui/Node';
import { Page } from '@src/components/ui/Page';
import { Separator } from '@src/components/ui/Separator';
import type { InferGetStaticPropsType } from 'next';
import { NextSeo } from '@src/components/Seo';
import {
  getAlternateLinks,
  localizeDigits,
  localizedUrl,
  useI18n,
  type ProjectKey,
} from '@src/i18n';
import { url } from '../../../next-seo.config';
import { stack, type Technologies } from '@src/lib/utils';

export type ProjectDomain = 'hardware' | 'systems' | 'web';

export type Project = {
  key: ProjectKey;
  name: string;
  domain: ProjectDomain;
  timeline: {
    from: string;
    to?: string;
  };
  technologies: (keyof Technologies)[];
  github?: string;
  website?: string;
};

const DOMAIN_TABS: { id: ProjectDomain | 'all'; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'hardware', label: 'hardware' },
  { id: 'systems', label: 'systems' },
  { id: 'web', label: 'web' },
];

export default function ProjectsPage({
  data,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { locale, t, meta } = useI18n();
  const [domain, setDomain] = useState<ProjectDomain | 'all'>('all');
  const [activeTech, setActiveTech] = useState<keyof Technologies | null>(null);
  const canonicalUrl = localizedUrl(url, '/projects', locale);
  const homeUrl = localizedUrl(url, '/', locale);

  const domainCounts = useMemo(() => {
    const counts: Record<ProjectDomain | 'all', number> = {
      all: data.length,
      hardware: 0,
      systems: 0,
      web: 0,
    };
    for (const p of data) counts[p.domain] += 1;
    return counts;
  }, [data]);

  const domainFiltered = useMemo(
    () => (domain === 'all' ? data : data.filter((p) => p.domain === domain)),
    [data, domain],
  );

  const visibleProjects = useMemo(
    () =>
      activeTech
        ? domainFiltered.filter((p) => p.technologies.includes(activeTech))
        : domainFiltered,
    [domainFiltered, activeTech],
  );

  const countStr = localizeDigits(
    String(visibleProjects.length).padStart(2, '0'),
    locale,
  );

  const handleToggleTech = (tech: keyof Technologies) => {
    setActiveTech((prev) => (prev === tech ? null : tech));
  };

  return (
    <Page className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 pb-12 pt-16 sm:px-6">
      <NextSeo
        title={t.seo.projectsTitle}
        description={t.seo.projectsDescription}
        canonical={canonicalUrl}
        alternates={getAlternateLinks(url, '/projects')}
        openGraph={{ url: canonicalUrl, locale: meta.ogLocale }}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Ayush Gupta',
              item: homeUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: t.seo.projectsTitle,
              item: canonicalUrl,
            },
          ],
        }}
      />
      <header className="flex items-end justify-between gap-4 border-b border-[var(--strong)] pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-sans text-3xl font-bold tracking-normal text-[var(--fg)]">
            {t.seo.projectsTitle}
          </h1>
          <p className="font-sans text-xs tracking-normal text-[var(--muted)]">
            {t.seo.projectsDescription}
          </p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--spot-text)] font-sans text-sm font-semibold tabular-nums tracking-normal text-[var(--spot-text)]">
          {countStr}
        </div>
      </header>

      {/* Open hairline domain tabs */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-[var(--line)] pb-2.5">
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="flex flex-wrap items-baseline gap-5"
        >
          {DOMAIN_TABS.map((tab) => {
            const active = domain === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setDomain(tab.id);
                  setActiveTech(null);
                }}
                className={`inline-flex min-h-[28px] cursor-pointer items-baseline gap-1.5 border-b-2 pb-1 font-sans text-xs tracking-normal transition-colors ${
                  active
                    ? 'border-[var(--spot-text)] font-medium text-[var(--fg)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[10px] tabular-nums">
                  {localizeDigits(
                    String(domainCounts[tab.id]).padStart(2, '0'),
                    locale,
                  )}
                </span>
              </button>
            );
          })}
        </div>
        {activeTech && (
          <button
            type="button"
            onClick={() => setActiveTech(null)}
            className="inline-flex min-h-[24px] cursor-pointer items-center border-b border-[var(--spot-text)] pb-0.5 font-mono text-[11px] text-[var(--spot-text)] transition-opacity hover:opacity-75"
          >
            stack: {stack[activeTech].name} ×
          </button>
        )}
      </div>

      <div className="flex flex-col">
        {visibleProjects.map((project, i) => (
          <Node
            key={project.key}
            node={project}
            index={i}
            activeTech={activeTech}
            onSelectTech={handleToggleTech}
          >
            {i !== visibleProjects.length - 1 && <Separator />}
          </Node>
        ))}
      </div>
    </Page>
  );
}

export const getStaticProps = async () => {
  const project_data: Project[] = [
    {
      key: 'aThing',
      name: 'a thing.',
      domain: 'web',
      timeline: {
        from: new Date(Date.UTC(2022, 10, 10)).toISOString(),
        to: new Date(Date.UTC(2022, 11, 4)).toISOString(),
      },
      technologies: ['trpc', 'nextjs', 'tailwind', 'typescript', 'react'],
      github: 'https://github.com/is-it-ayush/athing/',
    },
    {
      key: 'dimensionalRift',
      name: 'dimensional rift.',
      domain: 'web',
      timeline: {
        from: new Date(Date.UTC(2022, 3)).toISOString(),
      },
      technologies: ['threejs', 'javascript'],
      github: 'https://github.com/is-it-ayush/dimensional_rift',
    },
    {
      key: 'wethics',
      name: 'wethics.',
      domain: 'web',
      timeline: {
        from: new Date(Date.UTC(2021, 4, 11)).toISOString(),
      },
      technologies: ['django', 'python'],
      github: 'https://github.com/is-it-ayush/wethics',
    },
    {
      key: 'isitayushDev',
      name: 'isitayush.dev',
      domain: 'web',
      timeline: {
        from: new Date(Date.UTC(2023, 1, 5)).toISOString(),
      },
      technologies: [
        'typescript',
        'radix',
        'shadcn',
        'nextjs',
        'tailwind',
        'react',
      ],
      github: 'https://github.com/is-it-ayush/isitayush.dev',
      website: url,
    },
    {
      key: 'gameOfLife',
      name: 'game of life.',
      domain: 'web',
      timeline: {
        from: new Date(Date.UTC(2023, 3, 2)).toISOString(),
      },
      technologies: ['p5', 'typescript'],
      github: 'https://github.com/is-it-ayush/cellular-automata',
    },
    {
      key: 'fa',
      name: 'fa.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2023, 12)).toISOString(),
      },
      technologies: ['rust'],
      github: 'https://github.com/is-it-ayush/fa',
      website: 'https://github.com/is-it-ayush/fa/releases/',
    },
    {
      key: 'padkosh',
      name: 'padkosh.',
      domain: 'systems',
      timeline: {
        from: new Date(Date.UTC(2026, 11, 13)).toISOString(),
      },
      technologies: ['typescript', 'nextjs', 'tailwind', 'cloudflare'],
      github: 'https://github.com/is-it-ayush/padkosh',
    },
    {
      key: 'protocolVisualizer',
      name: 'protocol visualizer.',
      domain: 'systems',
      timeline: {
        from: new Date(Date.UTC(2026, 9, 3)).toISOString(),
      },
      technologies: ['typescript', 'react', 'tailwind'],
      github: 'https://github.com/is-it-ayush/protocol_visualizer',
    },
    {
      key: 'duoAgenticWorkflow',
      name: 'duo-agentic-workflow.',
      domain: 'systems',
      timeline: {
        from: new Date(Date.UTC(2026, 9, 1)).toISOString(),
      },
      technologies: ['python', 'mcp'],
      github: 'https://github.com/is-it-ayush/duo-agentic-workflow',
    },
    {
      key: 'gati',
      name: 'gati.',
      domain: 'systems',
      timeline: {
        from: new Date(Date.UTC(2025, 3, 25)).toISOString(),
      },
      technologies: ['typescript', 'react'],
      github: 'https://github.com/is-it-ayush/gati',
    },
    {
      key: 'avrSandbox',
      name: 'avr-sandbox.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2024, 11, 31)).toISOString(),
      },
      technologies: ['c', 'avr'],
      github: 'https://github.com/is-it-ayush/avr-sandbox',
    },
    {
      key: 'tensor',
      name: 'tensor.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2024, 9, 21)).toISOString(),
      },
      technologies: ['c', 'simd'],
      github: 'https://github.com/is-it-ayush/tensor',
    },
    {
      key: 'hotpocket',
      name: 'hotpocket.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2024, 4, 23)).toISOString(),
      },
      technologies: ['rust'],
      github: 'https://github.com/is-it-ayush/hotpocket',
    },
    {
      key: 'rustFr',
      name: 'rust-fr.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2024, 1, 11)).toISOString(),
      },
      technologies: ['rust'],
      github: 'https://github.com/is-it-ayush/rust-fr',
      website: 'https://crates.io/crates/rust-fr',
    },
    {
      key: 'j1407b',
      name: 'j1407b.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2024, 1, 3)).toISOString(),
      },
      technologies: ['rust', 'linux'],
      github: 'https://github.com/is-it-ayush/j1407b',
    },
    {
      key: 'toyos',
      name: 'toyos.',
      domain: 'hardware',
      timeline: {
        from: new Date(Date.UTC(2023, 8, 8)).toISOString(),
      },
      technologies: ['rust'],
      github: 'https://github.com/is-it-ayush/toyos',
    },
    {
      key: 'ginti',
      name: 'ginti.',
      domain: 'web',
      timeline: {
        from: new Date(Date.UTC(2024, 3)).toISOString(),
      },
      technologies: ['nextjs', 'tailwind', 'typescript'],
      github: 'https://github.com/is-it-ayush/ginti',
    },
  ];

  // sort in reverse chronology.
  project_data.sort((a, b) => {
    if (a.timeline.to && b.timeline.to) {
      return Date.parse(b.timeline.to) - Date.parse(a.timeline.to);
    } else if (a.timeline.to) {
      return Date.parse(b.timeline.from) - Date.parse(a.timeline.to);
    } else if (b.timeline.to) {
      return Date.parse(b.timeline.to) - Date.parse(a.timeline.from);
    } else {
      return Date.parse(b.timeline.from) - Date.parse(a.timeline.from);
    }
  });

  return {
    props: {
      data: project_data,
    },
  };
};
