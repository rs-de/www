# Claude Code Guide — www (rushsoft.de)

Jochen Probst's homepage: a static-content site (home, projects, blog,
imprint, privacy) in English and German.

## Diary Workflow

This project follows the discuss-then-commit diary loop and `diary.md` conventions documented in the `webapp-paradigms` skill's `reference/diary-workflow.md` (global, shared across apps — load it if the rule details are unclear, or before changing them).

`diary.md` lives at the repo root. Prefer `git restore <file>` over the Edit tool when reverting a tracked file to its last committed state.

Commit messages follow Conventional Commits (see the `conventional-commits` skill in the sibling clockout repo).

## Rebuild Status

The site is being rebuilt from Next.js to Remix 3 on the `remix3` branch. `main` still holds and deploys the Next.js site — read its source with `git show main:<path>` (e.g. `git show main:src/pages/index.tsx`). The live site `https://www.rushsoft.de` is the visual reference until cutover. Agreed scope: 1:1 port first, keep the existing URLs (`/`, `/de`, `/en/blog/<id>`, `/de/projects`, `/imprint`, …), content refresh afterwards.

Collected for the content refresh (deliberately unchanged in the port):

- Home: "Github Copilot X" (renamed), Atom link (atom.io is gone), "Theses" → "Thesis", tools/frameworks list predates 2024, no AI tooling
- Projects: newest is 2023; shopping-list2 and clockout are missing; the shopping-list text still says "built with Next.js" (it ended on Remix 1)
- Blog: DeepL titles like "Bauchgefühl schätzt"; German notice box was meant to be yellow (its Tailwind classes never existed, so it is grey)
- Privacy: generic boilerplate — covers donations and a contact form that don't exist, doesn't mention hosting on Fly.io (IP addresses/server logs); needs a legal update

## Project Commands

```sh
pnpm install        # install dependencies
pnpm dev            # start dev server (port 44300), restarts on change
pnpm hmr            # dev server with live server + browser updates
pnpm start          # production server
pnpm test           # full gate: test:unit && test:e2e && test:quality
pnpm test:unit      # route tests (remix test)
pnpm test:e2e       # Playwright e2e in Chromium, own server on 44303
pnpm test:quality   # Lighthouse on 44304/44305: perf ≥95, a11y/best practices/SEO = 100
pnpm typecheck      # tsc --noEmit
pnpm check          # Biome lint + format (auto-fix) + i18n check
pnpm i18n:sync      # add new t() strings to app/i18n/de.ts, drop unused ones
```

## Ports

Each rushsoft app owns a block of ports so dev servers, tests and agents running in parallel never hit another app's server: www uses 44300–44302 (dev; `pnpm hmr` uses all three: proxy, HMR events, app), 44303 (e2e), 44304 (Lighthouse server), 44305 (Lighthouse Chrome debugging); shopping-list2 uses 441xx, clockout 442xx. Tests always start their own server. When an ad-hoc server is needed, pick a free port outside these blocks and stop only processes you started — never `kill` whatever listens on a port.

## Stack

- Remix 3 (`remix@3.3.0`) — server framework
- TypeScript 7 (native `tsc`), Node 26+
- Biome — linting and formatting (see `biome.json`)
- No build step — server uses JIT transpilation via `remix/node-tsx`

## Framework Identity — Remix 3 ≠ React ≠ Next.js

The old site was Next.js (React, Pages Router). This app is Remix 3 — a different model.
Never apply React or Next.js patterns here.

| React / Next.js                        | Remix 3 (this app)                              |
|----------------------------------------|-------------------------------------------------|
| `import from 'react' / 'next/*'`       | `import from 'remix/routes', 'remix/component'` |
| `useState / useEffect / hooks`         | closure state + `handle.update()`               |
| `export default function Page() {}`    | `export function Page(handle: Handle<P>)`       |
| `getStaticProps` / page props          | `handle.props` (typed, server-pushed)           |
| File-based routing (`pages/`)          | `route()` builders in `app/routes.ts`           |
| `next/head`, `next/link`, `next-intl`  | plain elements in the `Document` shell          |

See `.agents/skills/remix/SKILL.md` (from the Remix 3.3 starter) for the mental model. The canonical API docs are the ones installed with the pinned version: search `node_modules/remix/INDEX.md`, then `node_modules/remix/guides/` and `node_modules/remix/src/<subpath>/README.md`. Re-copy the skill from the `remix` package's scaffold template when upgrading Remix.

## Layout

- `server.ts` — HTTP server entry point; `hmr.ts` — HMR dev runner
- `app/router.ts` — middleware wiring
- `app/routes.ts` — route definitions
- `app/actions/controller.tsx` — top-level (non-page) route handlers, e.g. assets
- `app/actions/pages/controller.tsx` — every page route; carries the i18n middleware
- `app/middleware/i18n.ts` — per-request `lang`/`prefix`/`t` on `context.i18n`, `/de` redirect
- `app/utils/i18n.ts` + `app/i18n/de.ts` + `scripts/i18n-sync.ts` — i18n core, generated German dictionary, sync/check script
- `app/utils/markdown.ts` — `renderMarkdown()`: `marked` + server-side `highlight.js` for fenced blocks naming a language; external links in a new tab, internal links keep the language prefix
- `app/data/blog.ts`, `app/data/projects.ts` — render the blog posts / project descriptions once at startup
- `app/ui/rich-text.tsx` — `rich()` turns `<b>`/`<a>` markers in translated strings into elements
- `app/ui/error-page.tsx` + `app/middleware/error-page.ts` — `errorResponse(request, 404|500)` in the request's language (no redirect); the middleware sits before `render()` and turns uncaught errors into the 500 page; unmatched URLs use the router's `defaultHandler`
- `app/actions/pages/legal-pages.tsx` — imprint and privacy, German only (`lang="de"` on /en)
- `app/middleware/security.ts` — security headers on every response, 301 for trailing slashes; the CSP comes from `csp()` in `router.ts`
- `app/actions/sitemap.ts` — generated `/sitemap.xml` (every page × en/de, with hreflang alternates)
- `app/utils/site.ts` — `SITE_ORIGIN` for canonical/hreflang/sitemap URLs
- `app/ui/document.tsx` — base HTML shell (navbar, main, footer); `app/ui/navbar.tsx`, `app/ui/footer.tsx`
- `app/assets.ts` — asset server; `app/assets/` — everything browser-reachable: `entry.ts` (browser entry), `main.css`
- `content/blogposts.ts` — blog post metadata (date, en/de title and description); `content/<lang>/blogposts/<id>.md` — post text, first heading = `<h1>`
- `content/<lang>/projects/<name>.md` — project descriptions
- `public/` — static files

Run `npx remix doctor` after structural or configuration changes.

## Language Handling

Same file layout and text-keyed `t("English text")` as clockout/shopping-list2 (`webapp-paradigms` → `reference/i18n.md`), but the language is part of the URL, kept from the Next.js site:

- `/`, `/blog`, … (no prefix) follow the browser: German `Accept-Language` → 307 to `/de/…`; everyone else gets English
- `/en/…`, `/de/…` are served as addressed; other prefixes are 404
- links keep the prefix the visitor came in with (`localePath(prefix, path)` or `routes.pages.x.href({ lang: prefix })`)
- no visible language switch — users don't switch languages
- page routes spell the optional segment into each pattern: `/(:lang)` for home, `/(:lang/)<path>` below it (a shared `route("(/:lang)", …)` prefix breaks matching)

## Deployment

- Fly.io app `rs-de-www` (region `cdg`, one machine always ready), image from the `Dockerfile` (two stages, Node pinned exactly, no package managers in the runtime image; `.dockerignore` keeps `.env`, tests and git data out)
- `.github/workflows/ci.yml`: every push/PR runs typecheck, Biome, i18n check and `pnpm test` (unit, e2e, Lighthouse); only a push to `main` that passes deploys (`flyctl deploy --remote-only`, secret `FLY_API_TOKEN`). Tag pushes run nothing. Unlike the sibling apps (deploy on `v*` tags), content changes go live on merge to `main`
- Fly health check: `GET /en`
- Caching: fingerprinted `/assets/*` immutable (asset server), `public/` files one week then ETag revalidation, HTML `private, no-cache` (per-request CSP nonce)

## Design Decisions

- **CSS** — plain `app/assets/main.css`, served by the asset server (minified, prefixed for the browser `target` in `assets.ts` — write unprefixed properties only); Radix UI blue (`--primary-N`) / slate (`--slate-N`) colors as `R G B` custom properties, values taken from the live Next.js site; dark mode follows the OS, deliberately no toggle; no Tailwind, no CSS-in-JS
- **Assets** — production script/style URLs are content-fingerprinted; reference them only through `assets.ts` (`scriptEntry`, `stylesheetHref`), never as hand-written `/assets/...` paths
- **No JavaScript in production** — pages are server-rendered HTML; the mobile menu is a native `popover`, the navbar shadow a scroll-driven animation. `<Document>` renders the browser runtime (import map, preloads, `app/assets/entry.ts`) only under `pnpm hmr`, for live reload. The first interactive component would bring it back: render `scriptEntry` unconditionally and keep the CSP nonce on it
- **Security** — strict CSP via `csp()` (nonce, no `unsafe-inline`, `frame-ancestors 'none'`), skipped only under `pnpm hmr` (it would block the reload channel); `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` on every response; HSTS (2 years, `includeSubDomains; preload`, as the old site) in production only
- **SEO** — every page passes `path` (unprefixed), `title`, `description` to `<Document>`: canonical is the explicit `/en|/de` URL, hreflang en/de plus `x-default` (the unprefixed, negotiated URL); error pages get `noindex`
- **No extra UI deps** — no component libraries; web standards only
- **WCAG AA contrast** — light mode uses one Radix step darker than the old site where text needs 4.5:1: headings `var(--heading)` (primary-11 light / primary-9 dark), home hero primary-11, retired tools slate-11, code comments `#999`. Lighthouse gates accessibility at 100
- **Blog headings are sequential** — a post's first `##` is its `<h1>`; body headings continue from `##` without skipping levels

## Verifying Ported Pages

Compare computed styles (not just class names or screenshots) against the live site with Playwright (`@playwright/test` is a devDependency) after each port step — run the comparison script from the project root so the package resolves.
