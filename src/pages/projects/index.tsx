import { Node } from '@src/components/ui/Node';
import { Page } from '@src/components/ui/Page';
import { Separator } from '@src/components/ui/Separator';
import type { InferGetStaticPropsType } from 'next';
import { NextSeo } from '@src/components/Seo';
import {
  getAlternateLinks,
  localizedUrl,
  useI18n,
  type ProjectKey,
} from '@src/i18n';
import { url } from '../../../next-seo.config';
import type { Technologies } from '@src/lib/utils';

export type Project = {
  key: ProjectKey;
  name: string;
  timeline: {
    from: string;
    to?: string;
  };
  technologies: (keyof Technologies)[];
  github?: string;
  website?: string;
};

export default function ProjectsPage({
  data,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { locale, t, meta } = useI18n();
  const canonicalUrl = localizedUrl(url, '/projects', locale);

  return (
    <Page className="flex flex-col gap-10 max-w-[400px] mt-10">
      <NextSeo
        title={t.seo.projectsTitle}
        description={t.seo.projectsDescription}
        canonical={canonicalUrl}
        alternates={getAlternateLinks(url, '/projects')}
        openGraph={{ url: canonicalUrl, locale: meta.ogLocale }}
      />
      <h1 className="sr-only">{t.seo.projectsTitle}</h1>
      {data.map((project, i) => {
        return (
          <Node key={project.key} node={project}>
            {i !== data.length - 1 && <Separator />}
          </Node>
        );
      })}
    </Page>
  );
}

export const getStaticProps = async () => {
  const project_data: Project[] = [
    {
      key: 'aThing',
      name: 'a thing.',
      timeline: {
        from: new Date(Date.UTC(2022, 10, 10)).toISOString(),
        to: new Date(Date.UTC(2022, 11, 4)).toISOString(),
      },
      technologies: ['trpc', 'nextjs', 'tailwind', 'typescript', 'react'],
      github: 'https://github.com/is-it-ayush/athing/',
      website: 'https://athing.isitayush.dev/',
    },
    {
      key: 'dimensionalRift',
      name: 'dimensional rift.',
      timeline: {
        from: new Date(Date.UTC(2022, 3)).toISOString(),
      },
      technologies: ['threejs', 'javascript'],
      github: 'https://github.com/is-it-ayush/dimensional_rift',
      website: 'https://dimensional-rift.vercel.app',
    },
    {
      key: 'wethics',
      name: 'wethics.',
      timeline: {
        from: new Date(Date.UTC(2021, 4, 11)).toISOString(),
      },
      technologies: ['django', 'python'],
      github: 'https://github.com/is-it-ayush/wethics',
      website: 'https://wethics.isitayush.dev/',
    },
    {
      key: 'isitayushDev',
      name: 'isitayush.dev',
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
      timeline: {
        from: new Date(Date.UTC(2023, 3, 2)).toISOString(),
      },
      technologies: ['p5', 'typescript'],
      github: 'https://github.com/is-it-ayush/cellular-automata',
      website: 'https://gameoflife.isitayush.dev/',
    },
    {
      key: 'fa',
      name: 'fa.',
      timeline: {
        from: new Date(Date.UTC(2023, 12)).toISOString(),
      },
      technologies: ['rust'],
      github: 'https://github.com/is-it-ayush/fa',
      website: 'https://github.com/is-it-ayush/fa/releases/',
    },
    {
      key: 'ginti',
      name: 'ginti.',
      timeline: {
        from: new Date(Date.UTC(2024, 3)).toISOString(),
      },
      technologies: ['nextjs', 'tailwind', 'typescript'],
      github: 'https://github.com/is-it-ayush/ginti',
      website: 'https://ginti.isitayush.dev/',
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
