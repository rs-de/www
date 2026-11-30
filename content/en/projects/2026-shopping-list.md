### Shopping list, rebuilt offline-first

A rebuild of the 2023 shopping list as an offline-first PWA, this time with [Remix 3](https://remix.run). It is meant to work in a shop with a weak connection.

**Motivation:** Remix 3 builds on web standards, and I am a big fan of them. The rebuild started with a beta of Remix 3. After the stable version came out in October 2026, I asked my AI agents to update this app as well.

- **No login:** Lists are identified by a random id in the URL.
- **Optimistic updates:** Changes show up immediately. If the server cannot be reached, they are kept in IndexedDB and sent later, so a list that has been opened before also works offline.
- **Cache-first scripts:** The service worker serves scripts and styles from its cache. With every module request stalling for 8 seconds, a fully cached list took about 40 seconds to open before this change. Now scripts and styles no longer wait for the network, and an end-to-end test checks that a cached list opens in under 2 seconds while these requests hang.
- **Small stack:** SQLite built into Node (`remix/data-table`, no ORM), no build step, and 2 runtime dependencies (the old version had 34).
- **Built with AI agents:** Steps are proposed, discussed and only then committed. A [diary](https://github.com/rs-de/shopping-list2/blob/main/diary.md) lists the main ones up to November 2026.
- **Stack:** Remix 3, TypeScript, Node, hosted on Fly.io

#### Links

[Live app](https://rs-de-shopping-list.fly.dev) · [Source on GitHub](https://github.com/rs-de/shopping-list2)
