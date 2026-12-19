import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, parseISO } from 'date-fns';
import { ImageResponse } from 'next/og.js';

const ROOT = process.cwd();
const OUT_DIR = join(ROOT, 'public', 'og');
const ENTRIES_PATH = join(ROOT, '.velite', 'entries.json');

/**
 * Render an OG card matching the original /api/og layout to a PNG buffer.
 * @param {string} title
 * @param {string} subtitle
 */
async function renderCard(title, subtitle) {
  const element = {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        width: '100%',
        height: '100%',
        padding: '40px',
        backgroundColor: '#ffffff',
        color: '#000000',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              maxWidth: '100%',
              padding: '16px 24px',
              backgroundColor: '#000000',
              border: '2px solid #000000',
              color: '#ffffff',
              fontSize: '65px',
              fontWeight: 300,
              lineHeight: 1.2,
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
              alignItems: 'center',
              marginTop: '12px',
              fontSize: '26px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    paddingRight: '10px',
                  },
                  children: subtitle,
                },
              },
              {
                type: 'div',
                props: {
                  style: { display: 'flex' },
                  children: '|',
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    paddingLeft: '10px',
                    color: '#374151',
                  },
                  children: 'isitayush.dev',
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

  const defaultPng = await renderCard('a y u s h.', 'Ayush Gupta');
  writeFileSync(join(OUT_DIR, 'default.png'), defaultPng);

  /** @type {Array<{ locale?: string; title: string; publishedAt?: string; _raw: { flattenedPath: string } }>} */
  const allEntries = JSON.parse(readFileSync(ENTRIES_PATH, 'utf8'));
  const entries = allEntries.filter((e) => (e.locale ?? 'en') === 'en');

  for (const entry of entries) {
    const slug = entry._raw.flattenedPath.toLowerCase().replace(/\s+/g, '-');
    const subtitle = entry.publishedAt
      ? format(parseISO(entry.publishedAt), 'LLLL d, yyyy')
      : 'Sometime ago...';
    const png = await renderCard(entry.title, subtitle);
    writeFileSync(join(OUT_DIR, `${slug}.png`), png);
  }

  console.log(`OG/Success: Generated ${entries.length + 1} OG images.`);
}

main().catch((err) => {
  console.error('OG/Error: Failed to generate OG images:', err);
  process.exit(1);
});
