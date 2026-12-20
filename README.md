# Mobile Makers 2027

Static site for Mobile Makers 2027, built with Astro, available in French and English, hosted on Firebase Hosting.

## Package manager

This project uses [bun](https://bun.sh). `bun.lock` is the only lockfile, and CI runs `bun install --frozen-lockfile`. Do not use npm or commit a `package-lock.json`.

## Commands

```sh
bun install        # install dependencies
bun run dev        # start the dev server
bunx astro check   # type check
bun run build      # build to dist/ and check for leftover placeholders
bun run preview    # preview the production build
```

## i18n

- `src/i18n/copy.ts`: all site copy, in French and English.
- `src/i18n/model.ts`: builds the page view model for a language from the copy.

## Design

The design source of truth is the design canvas in Claude, maintained by the team. Update the canvas first, then sync the site with it.

## Posters

Poster sources and exports live in `poster/` (SVG, PDF and PNG).
