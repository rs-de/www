### ClockOut, a private time tracker

A small time tracker: clock in, clock out, and see when you are done for the day. Time you worked but did not book goes into a depot, which you can draw on when you leave early.

**Motivation:** I am a big fan of web standards. This app started with a beta of [Remix 3](https://remix.run). When the stable version was released in October 2026, I asked my AI agents to update the app to it.

- **No account:** A document is identified by a random id in the URL.
- **Storage:** The data is one record in the browser (IndexedDB) and one JSON file with the ciphertext on the server. No database server.
- **Encrypted sync:** The browser sends a copy to the server, encrypted with a key derived from your password (AES-GCM, Web Crypto). The key is derived with 250,000 rounds of PBKDF2 and kept in the browser as a non-extractable key, so you are not asked for the password every time. The server never gets the password or the key, so it cannot read the data. If the browser's storage is cleared, the link and the password bring back the last synced state.
- **Booking ledger:** Closing a day appends a booking that records the new depot. The current depot is always the one in the latest booking.
- **Installable PWA:** Once opened, it also works offline.
- **Built with AI agents:** Steps are proposed, discussed and only then committed. A [diary](https://github.com/rs-de/clockout/blob/main/diary.md) lists the main ones up to November 2026.
- **Stack:** Remix 3, TypeScript, Node, hosted on Fly.io

#### Links

[Live app](https://rs-de-clockout.fly.dev) · [Source on GitHub](https://github.com/rs-de/clockout)
