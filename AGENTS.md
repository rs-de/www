# www Agent Guide

Homepage of Jochen Probst (rushsoft.de), a Remix 3 app. Project conventions, layout, language handling and design decisions live in `CLAUDE.md`; the build history in `diary.md`.

## Commands

```sh
pnpm install
pnpm dev            # dev server (port 44300), restarts on change
pnpm hmr            # dev server with live server + browser updates
pnpm start          # production mode, no separate build step
pnpm test           # full gate: test:unit && test:e2e && test:quality
pnpm typecheck
pnpm check          # Biome + i18n check
```

## Building Features

Refer to ./.agents/skills/remix/SKILL.md for the Remix mental model and how to find guides and API READMEs through `node_modules/remix/INDEX.md`. The file layout is listed under "Layout" in `CLAUDE.md`.
