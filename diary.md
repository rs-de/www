# Build Diary — www (rushsoft.de)

Pre-diary: the Next.js 16 site (2023–2025) lives in `main`'s history; this
diary starts with its Remix 3 rebuild on the `remix3` branch.
Pre-diary (retroactive): register scaffolded Remix skill for Claude Code
   `ln -s ../../.agents/skills/remix .claude/skills/remix`

---

1. Replace Next.js site with Remix 3 scaffold; keep content and used images
   `git switch -c remix3 && git rm <next app> && npx remix@3.3.0 new (copied in)`

2. Strip scaffold demo, reduce to hello world page
   `(delete home-page.tsx, prompt-button.tsx, favicon.svg; simplify controller.tsx)`

3. Add Biome as linter/formatter with VSCode integration
   `(add @biomejs/biome, biome.json, .vscode/settings.json, check scripts)`

4. Add CLAUDE.md with diary workflow, ports, rebuild status; fix AGENTS.md
   `(create CLAUDE.md, update AGENTS.md + README.md npm → pnpm, drop demo refs)`

5. Layout shell: plain CSS with Radix tokens, navbar with popover menu, footer
   `(add app/assets/main.css, app/ui/{document,navbar,footer}.tsx; wire stylesheet)`

6. i18n: browser language via redirect to /de, text-keyed t() with sync check
   `(add app/utils/i18n.ts, app/i18n/de.ts, i18n middleware, scripts/i18n-sync.ts)`

7. Port home page: hero, experience, companies; prose styles; plural via Intl
   `(add pages/home-page.tsx, ui/rich-text.tsx, prose + home CSS; de.ts strings)`

8. Port blog: markdown via marked, server-side highlight.js, German metadata
   `(add data/blog.ts, pages/blog-*.tsx, content/blogposts.ts; prose/code CSS)`

9. Port projects page: image boxes, shared markdown renderer, static QR SVG
   `(add pages/projects-page.tsx, data/projects.ts, utils/markdown.ts; QR SVG)`

10. Port imprint and privacy, drop obsolete ODR notice; 404/500 error pages
    `(add pages/legal-pages.tsx, ui/error-page.tsx, error middleware; rm global.json)`

11. SEO and security: no JS in production, CSP nonce, headers, hreflang, sitemap
    `(add middleware/security.ts, csp(), actions/sitemap.ts; Document meta + path)`

12. Quality gate: e2e + Lighthouse at 100; WCAG AA contrast, sequential headings
    `(add playwright.config.ts, tests/e2e.spec.ts, scripts/lighthouse.ts; CSS, md)`

13. Deploy: pinned Dockerfile, Fly health check, CI gate before deploy on main
    `(add Dockerfile, .dockerignore, .github/workflows/ci.yml; fly.toml; caching)`

14. Go live: remix3 fast-forwarded into main, CI gate passed, deployed to Fly
    `git switch main && git merge --ff-only remix3 && git push origin main (by user)`

15. Refresh projects page: three 2026 entries, live links, desktop-only QR codes
    `(add content/*/projects/2026-*.md, app screenshots, QR SVGs; fix 2023 texts)`

---

Closed on 2026-12-01: most entries repeated the Git history. Reasons now go into
the commit messages (`git log`), lasting decisions into `CLAUDE.md`.
