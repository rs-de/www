### This website, rebuilt from Next.js to Remix 3

This site was rebuilt with Remix 3 and replaces the Next.js version.

**Motivation:** As a big fan of web standards, I wanted this site on Remix 3 too, once the stable version had been released in October 2026. I asked my AI agents to do the rebuild.

- **Server-rendered, no JavaScript:** The site ships no JavaScript to the browser. The mobile menu is a native popover.
- **Strict Content Security Policy**
- **Languages:** The language follows the browser, with `/de` and `/en` URLs.
- **Content:** Blog markdown and code highlighting are rendered on the server once at startup.
- **Quality:** Lighthouse 100 in all four categories on the four pages tested. CI checks the scores against minimum values before every deploy.
- **Hosting:** Docker on Fly.io

#### Links

[Source on GitHub](https://github.com/rs-de/www)
