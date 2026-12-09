---
name: Beka
summary: "A command-line tool that keeps a household's financial records for an AI agent. The agent finds the right command with `beka search`, previews every change, and never needs a bank login."
order: 3
status: current
tags: [Rust, SQLite, CLI]
links:
  - label: Source on GitHub
    href: https://github.com/zhamann/beka
image: ../../assets/projects/beka.jpg
imageAlt: "An agent asked whether a household can put an extra $500 a month toward the mortgage. It runs `beka search`, `beka overview`, and `beka recurring`, then answers with a typical month’s income, recurring payments, spending, and what’s left over."
drawing: "A half-shekel coin with an arch over two bars."
---

[Beka](https://github.com/zhamann/beka) is a command-line tool, open source under the AGPL, that keeps a household's financial records in one SQLite file on your computer: accounts, transactions by category, recurring payments, paystubs, and notes. From them it works out what each month brought in, where it went, which bills repeat, and what needs attention.

## Why I built it

I wanted personalized financial advice from AI, without connecting my bank accounts to ChatGPT or Claude to get it.

The first Beka was a self-hosted web app with an MCP server. Then I noticed I almost never opened it. I asked my agent instead, and it looked up the answers. So I rewrote it in Rust as a CLI, with the agent as its main user. Beka records what happened and leaves planning to the agent, so a question like "can we afford a house?" gets an answer grounded in our actual income, spending, and bills.

## Built for an agent

- Setup is one line in `AGENTS.md`: "Use the `beka` CLI for household finances. Start with `beka search "<task>"`."
- The agent works in three steps. `beka search` finds the commands for a task, ranked by how rare each matching word is. `beka schema` lists a command's fields. Then it runs the command.
- Each command is defined once in Rust, with a summary written for an agent and keywords for search. That one definition produces its flags, its schema, its search entry, and its `--help`, so they can't drift apart.
- Every result is JSON on stdout, and every error is one readable sentence on stderr. A mistyped command lists the closest matches.
- For anything the commands don't cover, `beka sql` runs one read-only query with a five-second limit.
- Notes carry what the records don't show yet, like "we start a monthly donation in March". Beka's overview and reports include them, so the next agent knows without being told again.

## Safe to hand to an agent

- Every write takes `--dry-run`, which runs it in a transaction, prints exactly what would change, and rolls back. Deletes need `--force`.
- Triggers on every table log each change with the row before and after, however it was made.
- The schema enforces the rules with `CHECK`, `UNIQUE`, and foreign keys, and a violation comes back as a sentence a person can read.
- The first change each day copies the database into `backups/` and keeps the last 14.

## Spending and recurring payments

- Transactions come in as a CSV, never through a bank login. `beka import guide` writes instructions for the agent preparing the file, including how I've categorized each merchant so far.
- If any line has a problem, Beka rejects the whole file and names every bad line, transactions already stored are skipped, and any import can be undone.
- Beka links charges to recurring payments as they're imported, then suggests merchants that charge on a steady schedule. Beka doesn't repeat a suggestion you've dismissed.
- Each paystub sits beside its deposit and breaks down the gross pay, taxes, and deductions.

## Pages for people

`beka render` writes one self-contained HTML page for the overview, spending, income, or recurring payments, with inline SVG charts and embedded fonts. It needs no network and no server.

## Release pipeline

- GitHub Actions checks that no real financial data is in the repository, then runs `rustfmt`, Clippy with warnings as errors, and 100+ tests against real SQLite databases built from a made-up household.
- Pushing a version tag builds binaries for macOS on Apple silicon and Linux on x86_64 and arm64, and publishes them with checksums.

## Stack

- Rust, with clap for parsing
- SQLite through rusqlite, with `STRICT` tables, triggers, and numbered migrations
- Hand-written SVG charts and HTML pages
- GitHub Actions
