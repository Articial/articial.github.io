# Akbar Alfa Rizqy — Personal Portfolio

The source of Akbar's personal portfolio, published at [articial.github.io](https://articial.github.io). It presents the professional profile as a web experience and keeps the published GitHub Pages export alongside editable source code.

## Development
Requires Node.js 22.13 or later.

```sh
npm install
npm run dev
```

Validate changes with `npm run lint`, `npm test` and `npm run build`.

## Project structure
- `app/` and `components/` — Next.js pages and reusable React components.
- `public/` — static website assets.
- `docs/` — production-ready static export published from the main branch by GitHub Pages.
- `worker/`, `wrangler.toml` and `vite.config.ts` — alternative Cloudflare/Vinext build infrastructure.

**Stack:** Next.js, React, TypeScript, Tailwind CSS and Motion. The GitHub Pages publication path is separate from any Cloudflare deployment; do not change deployment settings during a documentation edit.
