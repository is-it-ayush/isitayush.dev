import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, parseISO } from 'date-fns';
import { ImageResponse } from 'next/og.js';

const ROOT = process.cwd();
const OUT_DIR = join(ROOT, 'public', 'og');
const ENTRIES_PATH = join(ROOT, '.velite', 'entries.json');

/**
 * Render a 1200x630 OpenGraph card matching the site's Swiss-Indian editorial palette.
 * @param {string} title
 * @param {string} subtitle
 * @param {boolean} isDefault
 */
async function renderCard(title, subtitle, isDefault = false) {
  const element = {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        height: '100%',
        backgroundColor: '#F8F8F6',
        color: '#0D0D0D',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              width: '18px',
              height: '100%',
              backgroundColor: '#C41920',
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
              height: '100%',
              padding: '54px 68px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    borderBottom: '1px solid rgba(13,13,13,0.22)',
                    paddingBottom: '20px',
                    fontSize: '20px',
                    letterSpacing: '0.12em',
                    color: '#595956',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#C41920',
                              },
                            },
                          },
                          'ISITAYUSH.DEV',
                        ],
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex' },
                        children: 'CIRCUITS · HARDWARE · SYSTEMS',
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    maxWidth: '100%',
                    fontSize: isDefault ? '156px' : '74px',
                    fontWeight: 700,
                    lineHeight: isDefault ? 0.95 : 1.12,
                    color: isDefault ? '#C41920' : '#0D0D0D',
                    overflowWrap: 'break-word',
                  },
                  children: title,
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    borderTop: '1px solid #0D0D0D',
                    paddingTop: '20px',
                    fontSize: '24px',
                    color: '#595956',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', color: '#0D0D0D' },
                        children: subtitle,
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: '20px',
                          color: '#C41920',
                        },
                        children: 'ayush gupta',
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };

  const response = new ImageResponse(element, { width: 1200, height: 630 });
  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  const defaultPng = await renderCard(
    'ayush.',
    'systems, infra, software & hardware',
    true,
  );
  writeFileSync(join(OUT_DIR, 'default.png'), defaultPng);

  /** @type {Array<{ locale?: string; title: string; publishedAt?: string; _raw: { flattenedPath: string } }>} */
  const allEntries = JSON.parse(readFileSync(ENTRIES_PATH, 'utf8'));
  const entries = allEntries.filter((e) => (e.locale ?? 'en') === 'en');

  for (const entry of entries) {
    const slug = entry._raw.flattenedPath.toLowerCase().replace(/\s+/g, '-');
    const subtitle = entry.publishedAt
      ? format(parseISO(entry.publishedAt), 'LLLL d, yyyy')
      : 'isitayush.dev';
    const png = await renderCard(entry.title, subtitle, false);
    writeFileSync(join(OUT_DIR, `${slug}.png`), png);
  }

  console.log(`OG/Success: Generated ${entries.length + 1} OG images.`);
}

main().catch((err) => {
  console.error('OG/Error: Failed to generate OG images:', err);
  process.exit(1);
});
