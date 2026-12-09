---
name: Jethro
summary: "An open-source CLI that runs AI agent jobs on a schedule on your own computer. Each agent works in an operating-system sandbox, a second agent reviews its work, and a report on whatever schedule you set tells you what needs you."
order: 6
status: current
tags: [Rust, SQLite, CLI]
links:
  - label: Source on GitHub
    href: https://github.com/zhamann/jethro
image: ../../assets/projects/jethro.jpg
imageAlt: "A report from `jethro status` for a made-up jobs folder. Under Needs you, it asks whether to pay a $64.20 water bill and lists a job waiting on a usage limit and a failed backup check, then shows each job’s state, its token usage and when each runs next."
drawing: "A bell ringing."
---

[Jethro](https://github.com/zhamann/jethro) hands routine work to AI agents that run on a schedule on your own computer, and tells you only about what needs you. It's a command-line tool written in Rust, open source under MIT or Apache 2.0, for macOS and Linux. It runs jobs on Claude Code and Codex.

The name comes from Jethro's advice to Moses in Exodus 18:22: "every great matter they shall bring unto thee, but every small matter they shall judge: so shall it be easier for thyself."

## Why I built it

Desktop AI apps can run scheduled tasks, but a task there is a chat with a timer on it. It runs with whatever access the app has, nobody checks its work, it can't say it's waiting on you, and when it fails you find out by noticing that nothing happened.

Jethro treats a scheduled agent the way you'd treat a capable person you've handed routine work. The job is written down, the agent works at its own desk, someone else checks the work, and anything that matters waits for you.

## A job is a file

- Each job is a Markdown file in a folder you keep in Git. Its header says when it runs, what done means, what proves it worked, and which commands it may use. The rest is the agent's instructions.
- Schedules read like `Mon, Thu 01:00` or `first Sun 01:45 Europe/London`, and follow the wall clock through daylight-saving changes.
- The operating system runs `jethro tick` every five minutes. Claiming a scheduled time and starting its run happen in one SQLite transaction, so two ticks can't start the same job and a crash can't start it twice.
- A job can run a deterministic `prepare` step first. If it finds nothing new to do, no model starts, so a quiet day costs nothing.

## The agent's desk

- The agent's shell runs in the operating system's sandbox: Seatbelt on macOS, and bubblewrap or Landlock on Linux. It can write only its own folder, reach no network, and read none of your keys.
- Anything that touches the outside world goes through a short list of commands you wrote, which Jethro runs for the agent over MCP. Each command declares whether it reads, changes, or contacts.
- Jethro won't run a command that changes something until you switch the job on, so a new job can only rehearse.
- An agent can't run a command that sends a message or spends money. It can only propose one, and it runs only when you approve that exact action. If a file the action names has changed since the agent proposed it, Jethro refuses the approval.
- Secrets are files only you can read, passed to the one command that declares them. Agents get none.

## A second pair of eyes

A job can have a second agent, one that didn't write the draft, review it before it's published. The reviewer returns findings and its own exact edits, which Jethro applies. Each round is stored against the draft's hash, and publishing checks that what goes out is byte for byte what was approved. After six rounds without approval, the job stops and asks for you.

## Reports

`jethro status` builds a report from the database alone, without a model, so it still works when every usage allowance is spent. It says what ran, what broke, what's late, what's waiting on you, and what runs next.

- Run it whenever you want, or have a job fetch it on any schedule and post it where you'll read it, like a chat.
- Saving a report means the next one covers only what happened since.
- Any job can also deliver its own result the moment it finishes, and a result that couldn't be delivered counts as failed.

Jethro never retries a failed run on its own, because a retry loop is how an unattended agent burns a usage allowance overnight.

## Built for an agent too

Like [Beka](/projects/beka/), Jethro is meant to be driven by an agent. `jethro search` finds the command for a task, `jethro schema` lists its fields, and each command is defined once so its flags, help, schema, and search entry can't drift apart. Results are JSON on stdout, and errors are one readable sentence on stderr.

## Stack

- Rust, with clap for parsing
- SQLite through rusqlite, with `STRICT` tables, triggers, and numbered migrations
- Claude Code and Codex, each in its own sandbox, with Jethro's MCP server
- launchd on macOS and systemd on Linux
- GitHub Actions for tests on both platforms and release binaries
