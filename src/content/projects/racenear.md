---
name: RaceNear
summary: "A U.S. running-race directory that finds races near you. It has location-first search, an indexable page for every race, running calculators, and an MCP server so assistants can answer race questions."
order: 2
status: current
tags: ["Next.js", Postgres, MCP]
links:
  - label: racenear.com
    href: https://racenear.com
image: ../../assets/projects/racenear.jpg
imageAlt: "RaceNear’s race directory with location and distance filters, upcoming events, and the orange bib logo."
drawing: "A race bib."
---

[RaceNear](https://racenear.com) is a U.S. running-race directory that finds races near you. It started from a frustration. Searching a location on existing directories rarely returned races in and around that area, and most of those sites look like they haven't been updated in years. RaceNear is built to fix both, with location-first search across surrounding areas in a fast, modern interface.

## Search

- Location search that includes races in surrounding areas
- Instant filters for distance, date, and race type in a desktop sidebar and a mobile bottom sheet
- Date options that show the number of weeks available to train
- Race cards with date, location, matching distances, entry fee, and event logo
- Suggestions to loosen filters when a search returns no results

## SEO as the growth strategy

Search is how runners find a race, so much of the product is designed around it.

- Filter state lives in the URL, so each location and filter combination becomes its own indexable results page instead of one directory homepage.
- Every race has an indexable event page with distances, registration details, location, and a link to the organizer, backed by structured data and state-level sitemaps.
- Scheduled jobs research and write race guides, and an independent reviewer checks each one before it publishes.
- Calculators for pace, finish time, training paces, heart-rate zones, tapering, VO₂ max, calories, and elevation bring in runners searching while they plan their training.

## MCP server

RaceNear also runs an MCP server, so AI assistants like Claude can answer race questions with live RaceNear data. It extends the SEO strategy to a new channel. As more runners ask an assistant where to race instead of searching for it, RaceNear is the source behind the answer.

- `search_races` finds races by city or ZIP and radius, distance or custom distance range, date window, trail or virtual, and race name.
- `get_race` returns one race's events, start times, current fees, registration status, and the organizer's description.
- `predict_race_time` estimates finish times and paces at other distances from a recent result.

In clients that support MCP Apps, results render as RaceNear race cards. Every result links back to RaceNear with tagged URLs, so assistant traffic can be measured separately from search, and each search returns a link to the matching location results page on the site.

## Architecture

Race listings and event details come from RunSignup, with server-side caching and server-rendered results so every page is fully crawlable. Guide content is stored in Postgres, and PostHog tracks searches, filter changes, event views, and registration clicks.

## Operations

RaceNear is self-hosted on a VPS, so monitoring and recovery are part of the product.

- A daily status report checks every scheduled job and the latest backup, and reports failures explicitly instead of letting them go quiet.
- Postgres is backed up daily, encrypted before it leaves the server, with 30 days of off-site copies in a locked, access-restricted bucket.
- Bun's test runner covers search, location parsing, running calculations, the RunSignup integration, and MCP analytics.
- GitHub Actions runs every check and validates the generated calculator tools before changes merge, and builds the production Docker image on deploy.

## Stack

- Next.js, React, tRPC, and TanStack Query
- Postgres with Drizzle ORM
- RunSignup and PostHog
- Model Context Protocol server with MCP Apps race cards
