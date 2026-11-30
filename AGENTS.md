# zhamann.com

Zac Hamann's personal site: who he is, the projects he's built, his experience, and a blog. Each project is drawn in plain characters in one ink, and the drawings are text files in `src/art`. It must read well on phones, tablets and desktops, and be found in search.

## Stack

- Astro, built as a static site and served by nginx. React components render at build time; the site ships no client JavaScript of its own.
- shadcn/ui on Base UI, Tabler icons, Tailwind CSS 4.
- Bun installs dependencies and runs scripts, at the exact version in `package.json`'s `packageManager`.

## Commands

- `bun run dev`: start the dev server.
- `bun run build` / `bun run preview`: build the site and serve the build.
- `bun run verify`: every check CI runs. `bun install` turns on Git hooks that format and lint staged files on commit and run `verify` on push.
- `bun run lint` runs `bun lint` from the canary in `tools/lint` with the rules in `bunfig.toml`. It's the only linter: don't add oxlint, ESLint or a lint plugin package.
- `bun fmt` formats with `.prettierrc`.

## Code

- Follow what the lint rules say. Don't silence a rule. If one is wrong for this site, say so in the pull request.
- No comments. Make the code explain itself with names, types and small functions. Reasons go in the pull request.
- Keep `.astro` frontmatter to imports, props and calls into `.ts` modules. `bun lint` can't read `.astro` files, so logic there goes unchecked.

## Tests

- Use the real implementation. Use spies only to observe.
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
- Each PR carries its own tests and README updates.
