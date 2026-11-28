# www — rushsoft.de

Homepage of Jochen Probst (https://www.rushsoft.de), built with Remix 3. Rebuilt from Next.js in November 2026 — see `CLAUDE.md` (layout, conventions, decisions) and `diary.md` (build history). The last Next.js version is archived under the git tag `nextjs-final`.

## Commands

```sh
pnpm install
pnpm dev            # dev server (port 44300), restarts on change
pnpm hmr            # dev server with live server + browser updates
pnpm start          # production mode, no separate build step
pnpm test           # full gate: unit, e2e (Playwright), Lighthouse
pnpm typecheck
pnpm check          # Biome + i18n check
```
