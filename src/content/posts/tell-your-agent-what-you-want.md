---
title: Tell your agent what you want, not what to avoid
summary: A prompt full of don'ts gets you an agent that plays it safe.
published: 2026-12-07
---

When an agent does something I don't like, the quickest fix is to tell it not to do that again. Agents reach for the same fix. Ask one to correct a behavior in a prompt or a skill, and its first move is almost always a new line that starts with "never" or "don't."

I keep a small set of skills that I use on almost every project, for writing, code, prompts and shipping pull requests. They've been rewritten several times since August, and the biggest improvements came from taking those lines out.

## A list of don'ts gets you something bland

The clearest case was my writing skill. The first version described good writing mostly by what to leave out, like filler, inflated phrasing, promotional adjectives, vague attribution, stacked hedges and empty transitions. The model followed it. What came back was accurate, careful and lifeless, like a reference entry nobody chose to read.

Nothing in the skill was wrong. The model just found the easiest way to satisfy all of it, which was to say as little as possible. A list of things to avoid always has a safe answer, and the safe answer is nothing in particular.

So I rewrote it around what I wanted. A piece should have a person behind it, someone who knows the subject, has a view on it, and is talking to a particular reader. It should say what the writer thinks, not only what's true. The skill still calls hype and filler failures, but now it names the other way writing fails too, which is being correct and flat. Once the skill described good writing instead of only bad writing, the drafts started taking a position.

![A skill that lists what to avoid produces a flat draft, and a skill that describes what good writing looks like produces a draft with a point](./tell-your-agent-what-you-want/describe-good.png)

## Say what to do instead

Even when a don't is the right instinct, there's usually a positive version that works better. I didn't like how often agents used dashes and colons to join ideas. The obvious rule is "don't use em dashes," and it would have stopped the dashes. But the dash was only a symptom. The agent was joining two ideas without saying how they related, and with dashes off the table it would do the same thing with a colon or a semicolon.

So the rule I added says what the dash was standing in for. When one clause explains or contrasts with another, say how with a connecting word or start a new sentence. That fixes the reason the dashes were there, and it covers every other mark the agent could have swapped in.

![A rule against em dashes leaves a draft that joins ideas with a colon instead, and a rule that says to connect clauses with words produces a sentence that says how they relate](./tell-your-agent-what-you-want/fix-the-reason.png)

A don't names one symptom of a problem. Saying what you want names the problem itself.

It's also why the skills got shorter. When I rewrote all four in October, the rewrite removed almost three times as many lines as it added, and the prompt skill went from about 750 words to under 600. Most of what came out were rules that restated other rules or patched one specific case. The behavior didn't get worse. It got more consistent, because there was less for the agent to weigh against itself.

## Keep the real boundaries

Some don'ts earn their place. My ship skill still says never to approve its own pull request or use an admin bypass to merge one. That isn't a style I'm steering toward. It's a hard line, and there's no broader principle that says it better.

So the question I ask about any don't is whether it's a boundary or a correction. A boundary can stay a don't. A correction should become a description of what I wanted in the first place.

## How to get started

1. **Find the history in your prompts.** Read through your AGENTS.md, system prompts and skills for lines that start with "never," "don't" or "avoid." Most of them were written right after something went wrong.
2. **Ask what each one was protecting.** For every don't, work out what you actually wanted when it was added. That's usually the rule.
3. **Rewrite instead of appending.** Strengthen the instruction that already covers the behavior instead of adding a new line next to it, and merge rules that say the same thing.
4. **Describe a good result.** If your agent's output is correct but flat, your prompt probably only says what to avoid. Add what a great result looks like.
5. **Keep the hard lines.** Safety rules and permissions can stay as don'ts. Just make sure they're the only ones.
6. **Make your agent generalize.** When you ask an agent to fix a behavior, ask it to rewrite the rule that governs it instead of adding one. My [prompt skill](https://github.com/zhamann/skills) does that, and you can install it with `npx skills add zhamann/skills --skill prompt`.

## Write down what you want

A don't is easy to write, because you just watched the mistake happen. Saying what you want is harder, because you have to work out what that is. That's the part the agent needs, though. Your prompt should describe what the agent should do, not the history of mistakes that shaped it.
