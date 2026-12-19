[license]: ./LICENSE.md
[.env.example]: .env.example
[changelog]: ./CHANGELOG.md

### isitayush.dev

this is the source for my personal website, [isitayush.dev](https://isitayush.dev) built with:

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cloudflare Workers](https://workers.cloudflare.com/) (via [OpenNext](https://opennext.js.org/cloudflare)) / Docker
- [Velite](https://velite.js.org/)
- [Radix UI](https://www.radix-ui.com/)
- [Shadcn UI](https://ui.shadcn.com/)
- [Umami](https://umami.is/)
- [Prisma](https://www.prisma.io/)
- [Tanstack Query](https://tanstack.com/query/latest)

### changelog.

checkout [changelog].

### development.

this will clone, install, cd & start the dev server in one line. :3

```
git clone https://github.com/is-it-ayush/isitayush.dev.git &&
cd isitayush.dev &&
pnpm install &&
pnpm dev
```

### heartbeat.

### 04/24

yeah did some updates for future blogs. checkout the [changelog] for more info.

##### 11/23

akshually 🤓, drizzle was harder than i thought (tried it 3 months ago). switched back to prisma.
(i have sql skill issue)

#### 04/23

at first i thought kysely must have something to sync my schema to the db until I realized it's not a ORM but a querying library.
to workaround this I had to fallback to prisma. I'm not really happy with the prisma & kysely setup here because they're
dependent on each other. i'll switch this to [Drizzle](https://drizzle.team/) in the future but for
now it works & Its okay.

### database.

make sure you're running a postgres database, grab it's connection string (looks like postgres://user:password@server:port/db)
and add it to the `.env` file under `DATABASE_URL` variable. then run `pnpm db:push`, then `pnpm db:gen`

### deployment.

no cloudflare SDK imports or bindings live in `src/` or `next.config.js`, so the app stays portable.

- **cloudflare workers:** connect the repo in the Cloudflare dashboard (build: `pnpm exec opennextjs-cloudflare build`, deploy: `pnpm exec opennextjs-cloudflare deploy`), or run `pnpm preview` / `pnpm deploy` locally.
- **docker / standalone:** `output: 'standalone'` and `Dockerfile` still work unchanged.
- **env:** set `DATABASE_URL` (postgres/cockroachdb), the variables in [.env.example], and `NEXTAUTH_URL` explicitly to your production URL (with matching GitHub/Twitter OAuth callback URLs).

### license.

MIT License. you can checkout out the [LICENSE] file for details but in short, you can do whatever you want with this project. <3
