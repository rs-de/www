### This website, rebuilt from Next.js to Remix 3

I rebuilt this site from Next.js to Remix 3, replacing the Next.js version.

- **Server-rendered, no JavaScript:** The site ships no JavaScript to the browser. The mobile menu is a native popover.
- **Strict Content Security Policy**
- **Languages:** The language follows the browser, with `/de` and `/en` URLs.
- **Content:** Blog markdown and code highlighting are rendered on the server once at startup.
- **Quality:** Lighthouse 100 in all four categories on the four pages tested. CI checks the scores against minimum values before every deploy.
- **Hosting:** Docker on Fly.io

#### Links

[Source on GitHub](https://github.com/rs-de/www)
