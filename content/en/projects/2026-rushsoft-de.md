### This website, rebuilt from Next.js to Remix 3

**Motivation:** As a big fan of web standards, I wanted this site on [Remix 3](https://remix.run) too, once the stable version had been released in October 2026. I asked my AI agents to do the rebuild.

- **Server-rendered, no JavaScript:** The site ships no JavaScript to the browser. The mobile menu is a native popover.
- **Small:** The home page needs less than 4 KB of HTML and about 5 KB of CSS (Brotli, without images). Three runtime dependencies: `remix`, `marked` and `highlight.js`.
- **No build step:** Node runs the TypeScript through Remix's loader, in production too.
- **Content:** Blog markdown and code highlighting are rendered on the server once at startup.
- **Quality:** Lighthouse 100 in all four categories on the four pages tested. CI checks the scores against minimum values before every deploy.
- **Built with AI agents:** Steps are proposed, discussed and only then committed. A [diary](https://github.com/rs-de/www/blob/main/diary.md) lists the main ones up to November 2026.
- **Stack:** Remix 3, TypeScript, Node, Docker on Fly.io

#### Links

[Source on GitHub](https://github.com/rs-de/www)
