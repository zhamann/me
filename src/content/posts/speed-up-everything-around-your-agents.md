---
title: Speed up everything around your agents
summary: Agents iterate faster when every project works the same way and the tools catch their mistakes.
published: 2026-12-01
---

I've been letting agents do most of the work on my projects. Since November 1, they've written almost 200 pull requests across six of them. Somewhere along the way, I noticed that a lot of their time wasn't going into the work itself. It was going into figuring out how each project was set up, and into rounds of fixing things that a tool could have caught right away.

All of that was set up for me. Each project had grown its own mix of tools over time, and I knew them well enough that it never really mattered. An agent starts fresh every time, so it has to work all of that out again on every change.

## One toolchain everywhere

Most of my projects used pnpm to install packages, ESLint to lint, Prettier to format, and Vitest to run tests. Each one had its own config, and they weren't always set up the same way from one project to the next. An agent would have to check which commands a project used before it could do anything, and it didn't always guess right.

So we switched them to Bun. One tool now installs packages, formats, lints, and runs tests, and the commands are the same in every project. Each project also has one command that runs every check at once and lists every failure. CI runs that same command, so if it passes for the agent, it passes in CI.

![Separate config files for pnpm, ESLint, Prettier and Vitest replaced by one bun run verify command that checks types, lint, formatting and tests](./speed-up-everything-around-your-agents/one-toolchain.png)

It also made CI a lot faster. Kilo is the clearest example. In the week before the switch, only 1 of its 27 pull requests finished CI in under a minute. Since then, 18 of 25 have. The step that installs packages and runs every check went from 48 seconds to 20, even though it checks more than it used to. That step got about ten seconds faster in my other projects too, and most of their pull requests now finish in under a minute as well. Beka's took about 72 seconds at the start of the month and about 48 now, though part of that came a week earlier when the agent found a cache in CI that was slower than the work it saved.

![Kilo pull requests finishing CI in under a minute, 1 of 27 in the week before Bun and 18 of 25 since](./speed-up-everything-around-your-agents/kilo-under-a-minute.png)

An agent can't call a change done until CI passes, so it waits on CI on almost every change it makes. Getting that under a minute adds up quickly.

I was nervous about changing that much at once, so the agent compared the old tools and the new ones side by side first. It planted type errors, lint violations, and bugs in the code to make sure both setups caught the same things before we switched.

## Much stricter linting

The bigger change was how much the linter checks now. Warnings used to be easy to ignore. Now they fail the check, and I turned on the rules that use type information, like the one that catches a promise nobody waits on.

That matters more with agents than it did for me. Two agents solving the same problem will often write it two different ways, and over a few weeks a project ends up with a little of everything. Strict rules push every implementation toward the same patterns, so the code an agent reads looks like the code it's supposed to write. They also catch mistakes I'd otherwise have to find in review. When I turned the stricter rules on for Beka, they found two places where a failure was silently ignored, so the app never told you a file couldn't be read or an undo didn't go through.

![Implementations written a little differently each time pass through strict lint rules with zero warnings allowed and come out following the same patterns](./speed-up-everything-around-your-agents/strict-lint.png)

There were a few rules where the code really did mean what the rule objected to, so I turned those off instead of working around them. Everything else stays on.

## Catching problems before CI

The last piece was moving the checks closer to the agent. A hook now formats and lints the files being committed, and the full check runs before anything is pushed. An agent finds out about a problem in a few seconds instead of waiting for CI to fail, and it can fix everything in one pass because the check lists every failure at once.

The point is to cut down on how many times a pull request goes back and forth. Every failed CI run means another fix, another push, and another wait. When the same checks run before the push, the agent fixes those problems while it's still working on the change.

## How to get started

1. **Use the same tools in every project.** Pick one set of commands for installing, formatting, linting, and testing, and use it everywhere. Bun covers all of them, but consistency matters more than the specific tool.
2. **Have one command that runs every check.** It should list every failure at once, and CI should run the same thing.
3. **Make your linting strict.** Fail on warnings, turn on the type-aware rules, and only turn a rule off when your code really means what it objects to.
4. **Run the checks before the push.** Git hooks let an agent find problems in seconds instead of waiting on CI.
5. **Compare before you switch.** Have your agent run the old and new setups side by side on planted mistakes so you know nothing slipped through.

## Make your projects predictable

I didn't set out to change my tools. I was just letting agents do more of the work, and the differences between my projects started to show. If your agent is doing most of your work too, make every project work the same way and let the tools catch what they can. It spends less time figuring things out and more time on the change you asked for.
