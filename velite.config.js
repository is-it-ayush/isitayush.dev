import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { defineCollection, defineConfig, s } from 'velite';

/**
 * Promotes heading levels when a post jumps from page h1 directly to h3 (no h2),
 * keeping semantic heading order valid across all localized posts.
 */
function rehypeNormalizeHeadings() {
  return (/** @type {any} */ tree) => {
    /** @type {any[]} */
    const headings = [];
    const walk = (/** @type {any} */ node) => {
      if (!node) return;
      if (node.type === 'element' && /^h[2-6]$/.test(node.tagName)) {
        headings.push(node);
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    };
    walk(tree);
    if (headings.length === 0) return;
    const minLevel = Math.min(
      ...headings.map((h) => Number(h.tagName.slice(1))),
    );
    const shift = minLevel - 2;
    if (shift <= 0) return;
    for (const h of headings) {
      const next = Math.max(2, Number(h.tagName.slice(1)) - shift);
      h.tagName = `h${next}`;
    }
  };
}

const entries = defineCollection({
  name: 'Entry',
  pattern: '**/*.mdx',
  schema: s
    .object({
      title: s.string().describe('The title of the post'),
      publishedAt: s.isodate().describe('The date the post was published'),
      summary: s.string().describe('A short summary of the post'),
      image: s.string().optional().describe('The main image of the post'),
      tags: s.array(s.string()).optional().describe('The tags of the post'),
      path: s.path(),
      raw: s.raw(),
      code: s.mdx(),
    })
    .transform(({ path, raw, code, ...entry }) => {
      const slashIdx = path.indexOf('/');
      const locale = slashIdx === -1 ? 'en' : path.slice(0, slashIdx);
      const stem = slashIdx === -1 ? path : path.slice(slashIdx + 1);
      const slugId = stem.toLowerCase().replace(/\s+/g, '-');
      return {
        ...entry,
        locale,
        slugId,
        slug: `/blog/${slugId}`,
        body: { raw, code },
        _raw: { flattenedPath: stem },
      };
    }),
});

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    clean: true,
  },
  collections: { entries },
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeNormalizeHeadings,
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            dark: 'vitesse-dark',
            light: 'github-light-high-contrast',
          },
          onVisitLine(/** @type {any} */ node) {
            // Prevent lines from collapsing in `display: grid` mode, and allow empty
            // lines to be copy/pasted
            if (node.children.length === 0) {
              node.children = [{ type: 'text', value: ' ' }];
            }
          },
          onVisitHighlightedLine(/** @type {any} */ node) {
            node.properties.className.push('line--highlighted');
          },
          onVisitHighlightedWord(/** @type {any} */ node) {
            node.properties.className = ['word--highlighted'];
          },
        },
      ],
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ['anchor'],
            ariaHidden: 'true',
            tabIndex: -1,
          },
        },
      ],
    ],
  },
});
