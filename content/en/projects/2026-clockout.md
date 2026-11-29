### ClockOut, a private time tracker

A small time tracker: clock in, clock out, and see when you are done for the day. Time you worked but did not book goes into a depot, which you can draw on when you leave early.

**Motivation:** I am a big fan of web standards. This app started with a beta of Remix 3. When the stable version was released in October 2026, I asked my AI agents to update the app to it.

- **No account:** A document is identified by a random id in the URL. The app works on a copy in the browser (IndexedDB).
- **Encrypted sync:** The browser also sends a copy to the server, encrypted with a key derived from your password (PBKDF2, AES-GCM, Web Crypto). The server never gets the password or the key, so it cannot read the data. If the browser's storage is cleared, the link and the password bring back the last synced state.
- **Booking ledger:** Closing a day appends a booking that records the new depot. The current depot is always the one in the latest booking.
- **Installable PWA:** Once opened, it also works offline.
- **Languages:** English and German, chosen from the browser's language.
- **Stack:** Remix 3, TypeScript, Node, hosted on Fly.io

#### Links

[Live app](https://rs-de-clockout.fly.dev) · [Source on GitHub](https://github.com/rs-de/clockout)
