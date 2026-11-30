## Three apps, one framework, and AI agents that had to ask first

In 2023 I let GitHub Copilot Chat [fill an empty TypeScript file](/blog/artificial-intelligence-developer-support). In 2026 I have agents build three apps without writing a line of code myself! A brief look at what went well and what did not.

## Why Remix 3

I am a big fan of web standards, and [Remix 3](https://remix.run) builds on them. If you know `Request`, `Response`, `URL` and `FormData`, you already know a good part of it. There is more:

- **HTML first.** The server sends finished HTML. JavaScript only goes where a page needs it.
- **No build step.** Node runs the TypeScript directly through Remix, in production too.
- **A lot is included.** Routing, Content Security Policy, serving assets and database access come in one package. That saves dependencies.

The [shopping list](https://rs-de-shopping-list.fly.dev) (June 2026) and [ClockOut](https://rs-de-clockout.fly.dev) (July 2026) still started on a beta. When the stable version came out in October, I had my agents move both apps to it and rebuild this site, which had been running on Next.js.

## The rules

The agents did not get a free hand. Four rules made the difference:

1. **Discuss, then commit.** An agent proposes a step and shows the result. Nothing is committed before I say so, and I do every release myself.
2. **Write down the why.** The reason for a change goes into the commit message, decisions that keep applying into the file the agents read first. That way nobody has to guess later, not even an agent.
3. **Read the installed docs.** Models know a lot of React and older Remix code. The Remix 3 starter comes with a skill for agents, and the documentation is installed with the package. Agents look things up in the version they are working with instead of remembering.
4. **Show, don't claim.** "Done" only counts when the checks are green: type check, linter, unit tests, browser tests with Playwright and minimum scores for Lighthouse.

## What went well

- **The rebuild of this site** took less than a day from the first commit to going live, as a 1:1 port with the same URLs. It ships no JavaScript to the browser.
- **Removing things.** The shopping list went from Prisma and libSQL to the SQLite built into Node, and now has 2 runtime dependencies. The old version had 34.
- **Boring work gets done.** Security headers, rate limits, deleting old data, translations, contrast, small screens: the things that are easy to postpone.
- **A bug report for the framework.** While working on the routes of this site we came across a case where Remix generates URLs that its own route does not match. It ended up as a small reproduction and a [bug report](https://github.com/remix-run/remix/issues/12476).

## What went wrong, and what I take from it

- **Confident, but outdated.** A project description was written from an old README instead of the code. It read well and was wrong. *Check texts against the code, or against someone who knows the app.*
- **Green tests, broken feature.** Both apps were supposed to update silently in the background. The reload never really happened: Remix intercepted it and the old code kept running. *Tests only check what somebody thought of. Use your own app.*
- **Too clever.** An agent started to solve a sync conflict in ClockOut with more logic. I stopped it: the next change by the user sends the data, and the last save wins. *Ask whether the problem is worth the code.*
- **More access than expected.** A browser test suddenly asked for the keychain of my Mac. I denied it, and the agent stopped using that browser for this app. *Without a sandbox, what an agent starts runs on your machine with your rights. So read the prompts before you click.*

## Who decides?

The agents were fast, and they were thorough when asked to be. They did not know which problem was worth solving, which text was true, or when to stop. Those were my decisions, and I could only make them because I knew what was being built and how it works.

It seems to matter less and less *how* something works exactly. What does the future of software look like if most people get the feeling that they no longer need to know how it really works? For now, I still want to know.

*Created with AI, reviewed and adapted by me.*
