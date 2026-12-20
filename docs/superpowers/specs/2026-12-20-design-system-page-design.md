# Design system page: design

Date: 2026-12-20 · Status: draft for review

## Intent

The Mobile Makers design system lives in a claude.ai artifact ("Mobile Makers Design System", https://claude.ai/artifact/QfVVVarKCTXxExHPhc98xf, slug `bfa202c3-c712-4226-b03b-4d1dad556a88`) that only the owner can open. Other PAUG members contribute (site PRs, talk slides, social visuals, Android Makers / Flutter Makers material) but cannot read it. This page is the public, up-to-date copy of the whole design system, inside the site, and the reference those members use.

## Readers and what they come for

- Members making material outside the site: logos and lockups, colours in hex, type families, voice and casing rules.
- Members opening PRs on this repo: tokens, the Astro components in `src/components/ds/`, their props and states, and where the site deliberately differs from the DS.

Both are served by one page: identity and writing first (everyone needs them), technical sections after.

## Goals

- Cover the whole artifact: foundations, writing rules, all 25 components, including the ones the site does not implement yet.
- Show what the site really ships: swatches, type and component demos use the site's own tokens and Astro components.
- Make every difference between the DS and the site visible where it applies.
- Stay in sync with the artifact with little effort, and show which DS version the page reflects.

## Non-goals

- No French version (the artifact and the current `/brand` page are English; a translation would drift).
- No live React previews of DS components (see Constraints).
- No font downloads.
- No editing of the DS from the site; the artifact stays the source of truth.
- No change to the site's own design to match the DS.
- No automated sync in CI (the artifact is not reachable without the owner's Claude session).

## Anti-goals (failure even if it works)

- The page states something the site does not do, with no "On the site" note.
- The page is stale and nobody can tell (no version or date shown).
- The page's styles or scripts leak into other pages.

## Constraints

- Static Astro 7 site, Firebase Hosting. `firebase.json` sends `X-Frame-Options: DENY` on every path, so the site cannot iframe its own files (this also rules out iframing `preview.html`).
- DS component previews are React 18 rendered from `project/components/bundle.js`, and `bundle.css` loads Newsreader and Geist Mono from Google Fonts. The site self-hosts its fonts.
- Gill Sans is a licensed Monotype family (the DS README says so). The page names it and never offers its files.
- Pages use `Layout.astro` with a model from `buildModel(lang, langHrefs)`; the current `/brand` page uses `buildModel('en', { fr: '/brand/', en: '/brand/' })`.
- Repo rules: no em dash character anywhere (code, copy, docs); comments in English.

## Approaches considered

- **A. Hand-written Astro page.** Content copied by hand from the artifact. Simple, but every DS change needs a manual rewrite and the page drifts silently.
- **B. Snapshot of the artifact in the repo, page generated from it (chosen).** DS files are copied into the repo; the page reads them at build time. Sync is one request to Claude, and the git diff shows exactly what changed in the DS, reviewable in a PR.
- **C. Share the artifact itself.** Rejected: the owner wants the page inside the site, and sharing is outside what tooling can do.

The owner picked B.

## Decisions

### URL and navigation

- The page replaces `src/pages/brand.astro` at `/brand/`. Everything the current page offers (SVGs in `public/assets/brand/`) is kept, in the Identity section.
- Title "Design system · Mobile Makers 2027". Footer label "Brand" becomes "Design system" in both `copy.ts` entries (my call).
- English only, `langHrefs` both `/brand/` as today.

### Page structure

One long page, sticky table of contents on the left at desktop width (the site's 1180px "desk" breakpoint), plain list on top on mobile. Header line: "Synced with the design system on <date> (version <id>)", read from the snapshot.

1. **Identity**: origami concept (README "Concept"), logo rules (README "Logo" bullet: sizes, clear space, allowed backgrounds), downloads: current SVGs plus the DS PNG lockups (mark, wordmark, lockup, Android Makers, Flutter Makers).
2. **Writing**: README "CONTENT FUNDAMENTALS" rendered as is.
3. **Colours**: one swatch per colour token from `tokens.json`: name, value, usage text (contrast included). Swatch painted with the site's CSS variable when it exists, else the DS value.
4. **Typography**: families and roles, the type scale tokens rendered as samples, font sources (Newsreader and Geist Mono link to their official pages; Gill Sans named, licence note, no files).
5. **Spacing and layout**: spacing tokens as bars, grid and container rules.
6. **Shape, folds, shadows, motion**: dog-ear, Fold facets, crease, shadows, easing and durations, with live examples built from site CSS.
7. **Components**: one entry per DS component (25), grouped as in the DS (core, forms, navigation, feedback, conference). Each entry: DS description (component README), status badge "On the site" or "Not on the site yet", then
   - implemented: a live demo with the site's Astro component, its Astro usage snippet, and its states (hover, focus, disabled) where they apply;
   - not implemented: the DS props from its `.d.ts` as the spec to build against, no demo.
   Site-only components (FoldedCardInsetLabel, FoldedCardPin, FoldedCardMedia, Bugdroid, Hummingbird, Slot) get a short "Site additions" list.
8. **Contributing**: where tokens live (`src/styles/ds/tokens/`), where components live, how to add one, the list of all site vs DS differences, how the page is synced.

### Snapshot (`design-system/` at repo root, not under `public/`)

- `SOURCE.json`: artifact slug, artifact version id, sync date.
- `tokens.json`, `README.md` copied verbatim from `project/`.
- `components/<Name>/README.md` and `components/<Name>/<Name>.d.ts` for each component.
- Logo PNGs from `project/assets/logo/` go to `public/assets/brand/ds/` (served files).
- Nothing in `design-system/` is edited by hand; a sync overwrites it.
- The first sync is the first task of the plan, done by Claude with the claude-artifacts tools (the owner's session can read the artifact). It seeds the snapshot the rest of the work builds on.
- The version id is real: `get_artifact` returns it (for example `1797761319-2ef6` on 2026-12-20).
- Logo PNGs (mark, mark-tight, wordmark, lockup, Android Makers lockup, Flutter Makers lockup) are committed as delivered, no optimisation (my call).

### "On the site" differences

Two kinds, both shown inline and listed in section 8:
- **Name convention**: a DS token named `paper-0` in `tokens.json` is the CSS variable `--paper-0`, on the site as in the DS. Components match by name (`Button` to `src/components/ds/Button.astro`); where the names differ, a small alias map next to the hand-written deviations says so (for example DS `Card`, whose dog-ear the site draws in CSS, and DS `Logo`, which the site renders with images).
- **Computed**: for each DS token, whether `src/styles/ds/tokens/*.css` defines it and with which value; a missing or different value gets a note automatically. Component status comes from a name match with `src/components/ds/<Name>.astro`.
- **Hand-written**: a small data file outside the snapshot (for example `src/data/ds-deviations.ts`), each entry with topic, DS rule, site behaviour, reason, and the section it attaches to. Initial entries: body text in Gill Sans (DS: Newsreader); graphite header, hero, sponsors and footer bands (DS: graphite reserved for slides and the ticket pass); Card dog-ear 14px (DS: 28px); ScrollTitle without scroll-driven weight; all fonts self-hosted as WOFF2 (DS: Newsreader and Geist Mono from Google Fonts).

### Sync procedure

A project skill `.claude/skills/ds-pull/SKILL.md` describes it for any Claude session: list the artifact files with the claude-artifacts tools, read the files above, write them into `design-system/` and `public/assets/brand/ds/`, update `SOURCE.json`, run `npm run build`, summarise the diff (new tokens, changed values, new components, new deviations to document). Named `ds-pull` (my call) so it is not confused with the existing "design-sync" habit (pushing site copy into the canvas).

### Demos and robustness

- Demos and Astro usage snippets are hand-written, one small file per implemented component (my call: Astro props cannot be read reliably from source). A component marked "On the site" without a demo file shows "Demo missing" on the page, so drift is visible.
- Required README sections: Concept, CONTENT FUNDAMENTALS, VISUAL FOUNDATIONS, ICONOGRAPHY, Components. The build fails if one disappears. A listed component without a README or `.d.ts` in the snapshot shows "Spec not available" instead of failing.
- The README section "Consuming this system" (instructions for other Claude canvases) is not rendered.
- Em dashes: the site rule forbids them; any em dash in snapshot text is rendered as a comma (my call), and the snapshot files themselves stay verbatim.
- There is no `/en/brand/` route and none is added; sitemap and hreflang output stay as they are today.

## Left to the builder

- How markdown from the snapshot is rendered (a content collection with a glob loader over `design-system/` is one way).
- How README sections are picked (by `##` heading and by bold lead-in of the VISUAL FOUNDATIONS bullets) and the fallback when a heading is renamed: show the whole section rather than nothing, and fail the build if a required heading disappears.
- Demo markup per implemented component, page-scoped CSS, table of contents behaviour.
- Exact grouping of tokens into colour, type, spacing, effects from `tokens.json`.
