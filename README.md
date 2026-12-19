[license]: ./LICENSE.md
[.env.example]: .env.example
[changelog]: ./CHANGELOG.md

### isitayush.dev

my personal website, [isitayush.dev](https://isitayush.dev), built with:

- [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Shadcn UI](https://ui.shadcn.com/)
- [Velite](https://velite.js.org/), [Prisma](https://www.prisma.io/), [Tanstack Query](https://tanstack.com/query/latest)
- [Cloudflare Workers](https://workers.cloudflare.com/) (via [OpenNext](https://opennext.js.org/cloudflare)) / Docker

see [changelog] for updates.

### development.

```sh
git clone https://github.com/is-it-ayush/isitayush.dev.git && cd isitayush.dev && pnpm install && pnpm dev
```

### database.

put your postgres/cockroachdb connection string in `.env` as `DATABASE_URL`, then run `pnpm db:push && pnpm db:gen`.

### deployment.

- **cloudflare workers:** auto-deploys on merge to `master` via Cloudflare Dashboard Git integration (build: `pnpm exec opennextjs-cloudflare build`, deploy: `pnpm exec opennextjs-cloudflare deploy`, preview: `pnpm exec opennextjs-cloudflare upload`), or locally with `pnpm preview` / `pnpm deploy`.
- **docker:** `output: 'standalone'` and `Dockerfile` work unchanged; no Cloudflare SDK imports live in `src/` or `next.config.js`.
- **env:** see [.env.example]. set `NEXTAUTH_URL` explicitly in production and match your GitHub/Twitter OAuth callback URLs.

### license.

MIT — see [LICENSE].
