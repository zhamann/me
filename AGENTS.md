# zhamann.com

Zac Hamann's personal site: who he is, the projects he's built, his experience, and a blog. Each project is drawn in plain characters in one ink, and the drawings are text files in `src/art`. It must read well on phones, tablets and desktops, and be found in search.

## Stack

- Astro, built as a static site and served by nginx. React components render at build time; the site ships no client JavaScript of its own.
- shadcn/ui on Base UI, Tabler icons, Tailwind CSS 4.
- Bun installs packages and runs scripts.

## Commands

- Scripts are the standard set: `dev`, `build`, `preview`, `verify`, `lint`, `format`, `typecheck`, `test`. Always use `bun run <script>`: bare `bun test` and `bun build` are Bun's own tools.
- After a change, run `bun run verify` whole and read all of its output: not its parts, and not piped through `grep` or `tail`. It runs every check CI runs. `bun fmt` fixes formatting. Commits lint staged files; pushes run `verify` again.
- `bun run lint` (Bun's canary in `tools/lint`, rules in `bunfig.toml`) is the only linter. Don't add another. Its type-aware rules need the types `bunx astro sync` generates.
- `bun fmt` hands `.astro` files to Prettier, so Prettier and its Astro and Tailwind plugins stay installed.

## Code

- Follow what the lint rules say. Don't silence a rule. If one is wrong for this site, say so in the pull request.
- No comments. Make the code explain itself with names, types and small functions. Reasons go in the pull request.
- Keep `.astro` frontmatter to imports, props and calls into `.ts` modules. `bun lint` can't read `.astro` files, so logic there goes unchecked.

## Tests

- Use the real implementation. Use spies only to observe.
- Tests run in `America/Los_Angeles`, set in `.env.test`: `bun test` defaults to UTC, which hides code that depends on the local zone.
- Put tests beside their subject as `name.test.ts`. Modules that import `astro:content` can't run under `bun test`, so keep logic worth testing in plain modules.

## Content

- Projects and posts are content collections (`src/content.config.ts`). A project's drawing is `src/art/<id>.txt`.
- The words on the site live in `src/lib/site.ts`. Each system there carries its own icon.
- Each post gets a link preview rendered at build time by `src/pages/blog/[slug].png.ts`.

## UI conventions

- Build UI from shadcn components. Add them with `bunx shadcn@latest add <name>`.
- Never edit files in `src/components/ui/`. They must stay updatable through the CLI, so lint and formatting skip them.
- App components compose shadcn components. Their own classes are limited to layout, spacing and text size: no hand-built controls and no one-off colors.
- Theme changes are tokens in `src/styles/global.css`. Use theme tokens, never raw colors.

## Deployment

- Pushes to `main` run CI, publish the image, and deploy its digest through `.github/workflows/deploy.yml`.
- nginx serves the build on port 80 (`nginx.conf`). A location block that adds a header drops the server's headers, so each one repeats them all.

## Git and pull requests

- All changes land through pull requests; never push to `main`.
- Branch names: `<type>/<short-description>`, e.g. `feat/case-studies`.
- PR titles and commit messages follow Conventional Commits (`feat:`, `fix:`, `chore:`, `build:`, `docs:`, `test:`, `refactor:`).
- PRs are squash-merged once CI passes.
- Each PR tests the behavior it changes, and updates README when it changes what README documents. Keep a test only if a realistic mistake would fail it and nothing else would catch that mistake; a change that alters no behavior, such as copy or a constant, needs no test.
