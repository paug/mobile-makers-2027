# Design system page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `/brand/` with a public page that documents the whole Mobile Makers design system, generated from a snapshot of the claude.ai artifact, and flags every place the site differs from it.

**Architecture:** A verbatim snapshot of the artifact lives in `design-system/` (written only by the `ds-pull` skill). Pure TypeScript helpers in `src/lib/ds/` parse it (tokens, README sections, components) and compare it with the site's CSS variables and Astro components. `src/pages/brand.astro` composes one Astro component per page section from `src/components/ds-page/`.

**Tech Stack:** Astro 7 (static), Bun (package manager, `bun test` for unit tests), `marked` for markdown, plain scoped CSS.

**Spec:** `docs/superpowers/specs/2026-12-20-design-system-page-design.md`

## Global Constraints

- No em dash character (U+2014) anywhere: code, comments, copy, commit messages. Snapshot files stay verbatim; every string taken from the snapshot (README, component docs, token usage, notes) is rendered through `noEmDash()`.
- Code comments and commit messages in English. No Claude attribution lines in commits.
- Page copy in English only; no `/en/brand/` route; `buildModel('en', { fr: '/brand/', en: '/brand/' })` as today.
- Artifact slug `bfa202c3-c712-4226-b03b-4d1dad556a88`, URL `https://claude.ai/artifact/QfVVVarKCTXxExHPhc98xf`.
- No iframes (`firebase.json` sends `X-Frame-Options: DENY`), no React, no Google Fonts, no font files offered for download.
- Nothing under `design-system/` is edited by hand.
- Page styles are scoped (Astro `<style>` in each component); nothing added to `src/styles/global.css` or `components.css`.
- Work on branch `feat/design-system-page` created from `chore/ds-sync-2026-12` (it carries the December tokens the comparison depends on).
- CI runs `bun install --frozen-lockfile`, `bunx astro check`, `bun run build`: all three must pass after every task.

## Review Focus

- A site variable that reaches the DS value through a `var()` chain, or differs only in case or spacing, must read as "same", not "different" (Task 2 test `resolves var chains and normalises`).
- Circular `var()` references in site CSS must not hang the build (Task 2 test `survives circular references`).
- README headings carry suffixes (`Concept · Origami`, `Consuming this system (generated ... do not edit)`); keys must be stable, and a missing required section must fail with its name (Task 3 tests `normalises heading keys`, `names missing sections`).
- Raw HTML inside snapshot markdown must be shown as text, never injected into the page (Task 3 test `escapes raw html`).
- A DS component with no README or no `.d.ts` in the snapshot must still be listed, marked "Spec not available" (Task 4 test `keeps components without docs`, Task 7 grep).

---

### Task 1: Snapshot and the `ds-pull` skill

**Files:**
- Create: `.claude/skills/ds-pull/SKILL.md`
- Create: `design-system/SOURCE.json`, `design-system/tokens.json`, `design-system/README.md`, `design-system/components/<Name>/README.md`, `design-system/components/<Name>/<Name>.d.ts`
- Create: `public/assets/brand/ds/{mark,mark-tight,wordmark,lockup,lockup-android-makers,lockup-flutter-makers}.png`
- Add to the commit: the spec and this plan under `docs/superpowers/`

**Interfaces:**
- Produces `design-system/SOURCE.json`:
  `{ "slug": string, "url": string, "version": string, "syncedAt": "YYYY-MM-DD", "components": [{ "name": string, "group": "core"|"forms"|"navigation"|"feedback"|"conference" }] }`
  `components` is derived from the artifact paths `project/components/src/<group>/<Name>.jsx` (helpers such as `dogEar.js` are not components), sorted by group then name.

- [ ] **Step 1: Write `.claude/skills/ds-pull/SKILL.md`**
  Frontmatter `name: ds-pull`, description "Pull the Mobile Makers design system artifact into design-system/ and refresh the /brand/ page snapshot". Body: the slug and URL; the steps (1) `get_artifact` for `version`, (2) `list_files`, (3) `read_file` with `paths` for `project/tokens.json`, `project/README.md`, every `project/components/<Name>/README.md` and `<Name>.d.ts`, and the six PNGs under `project/assets/logo/`, (4) write them verbatim to the paths listed in Files, (5) rewrite `SOURCE.json`, (6) `bun test && bun run build`, (7) report the `git diff --stat design-system` plus new or changed tokens and components, and new site vs DS differences that need an entry in `src/data/ds-deviations.ts`. State that it is not `/design-sync` (which pushes site copy into the canvas).

- [ ] **Step 2: Run the skill's steps once**, with the claude-artifacts tools exactly as the skill describes.

- [ ] **Step 3: Verify the snapshot**
  Run: `jq -r '.version, (.components|length)' design-system/SOURCE.json && ls design-system/components | wc -l && ls public/assets/brand/ds`
  Expected: a version id, `25`, `25` (core 10, forms 5, navigation 1, feedback 3, conference 6; `Cover` has a preview only and is not a component), six PNG names.

- [ ] **Step 4: Commit**
  `git add .claude/skills/ds-pull design-system public/assets/brand/ds docs/superpowers && git commit -m "Add design system snapshot and ds-pull skill"`

### Task 2: Test runner and token comparison

**Files:**
- Modify: `package.json` (script `"test": "bun test tests"`), `tsconfig.json` (`"exclude": ["dist", "tests"]` so `astro check` ignores `bun:test`), `.github/workflows/ci.yml` (step `- run: bun test` after `bunx astro check`)
- Create: `src/lib/ds/tokens.ts`
- Test: `tests/ds/tokens.test.ts`

**Interfaces:**
- Produces in `src/lib/ds/tokens.ts`:
  - `interface DsToken { name: string; value: string; usage?: string }`
  - `type TokenGroup = 'color'|'spacing'|'radius'|'shadow'|'fontSize'|'lineHeight'|'letterSpacing'|'fontWeight'|'borderWidth'|'size'`
  - `interface DsTokenFile` matching `tokens.json`: each `TokenGroup` key is `{ note?: string; tokens: DsToken[] }`; `type: { fonts: { family: string; file: string; weight: string; style: string }[]; families: Record<string, string>; groups: { name: string; family: string; note?: string; styles: { name: string; [k: string]: string }[] }[] }`
  - `parseCssVars(css: string): Map<string, string>` (key without `--`, comments stripped, later declarations win)
  - `resolveValue(value: string, vars: Map<string, string>): string` (expands `var(--x)` and `var(--x, fallback)`, max depth 10, leaves unresolved refs as written)
  - `normalise(value: string): string` (lowercase, collapse whitespace, no spaces after commas, `.5` to `0.5`)
  - `interface TokenCheck { group: TokenGroup; name: string; dsValue: string; siteValue: string | null; usage?: string; status: 'same'|'different'|'missing' }`
  - `compareTokens(file: DsTokenFile, site: Map<string, string>): TokenCheck[]` (both sides resolved, then normalised, before comparing)

- [ ] **Step 1: Write the failing tests** in `tests/ds/tokens.test.ts` (`import { test, expect } from 'bun:test'`):
  - `parses several declarations per line`: `parseCssVars(':root{--paper-0:#FFFFFF;--paper-1:#F7F7F5;/* x */--ink-1:#282828;}')` has `paper-1` = `#F7F7F5` and size 3.
  - `strips trailing kind comments`: `--fold-corner-clip:polygon(0 0,100% 100%,0 100%);/* @kind other */` gives `polygon(0 0,100% 100%,0 100%)`.
  - `resolves var chains and normalises`: with `brand:var(--red-strong)` and `red-strong:#D83823`, a DS token `{ name: 'brand', value: '#d83823' }` is `same`; `border-subtle:rgba(40,40,40,.1)` vs DS `rgba(40, 40, 40, 0.1)` is `same`.
  - `flags different and missing`: site `fold-corner:14px` vs DS `28px` is `different` with `siteValue` `14px`; a DS token absent from the site is `missing` with `siteValue` null.
  - `survives circular references`: `a:var(--b);b:var(--a)` returns and yields `different` against DS `#000`.

- [ ] **Step 2: Run** `bun test tests/ds/tokens.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement** the functions above in `src/lib/ds/tokens.ts`.
- [ ] **Step 4: Run** `bun test && bunx astro check`. Expected: tests PASS, 0 errors.
- [ ] **Step 5: Commit** `git add package.json tsconfig.json .github/workflows/ci.yml src/lib/ds/tokens.ts tests/ds/tokens.test.ts && git commit -m "Compare design system tokens with site CSS variables"`

### Task 3: README sections and markdown

**Files:**
- Modify: `package.json`, `bun.lock` (`bun add marked`)
- Create: `src/lib/ds/readme.ts`
- Test: `tests/ds/readme.test.ts`

**Interfaces:**
- Produces in `src/lib/ds/readme.ts`:
  - `headingKey(text: string): string` (text before the first ` · ` or ` (`, trimmed)
  - `splitSections(md: string): Record<string, string>` (level-2 headings only; body keeps its `###` subsections)
  - `REQUIRED_SECTIONS = ['Concept', 'CONTENT FUNDAMENTALS', 'VISUAL FOUNDATIONS', 'ICONOGRAPHY', 'Components'] as const`
  - `requireSections(s: Record<string, string>, names: readonly string[]): void` (throws `Error('Design system README is missing section(s): A, B')`)
  - `leadBullets(body: string): Record<string, string>` (top-level `- **Lead**: text` bullets keyed by `Lead`, value is the text after the colon including wrapped lines)
  - `noEmDash(s: string): string` (an em dash with or without surrounding spaces becomes `, `)
  - `renderMarkdown(md: string): string` (`marked` with a renderer whose `html` hook escapes raw HTML; input passed through `noEmDash` first)

- [ ] **Step 1: Write the failing tests** in `tests/ds/readme.test.ts`:
  - `normalises heading keys`: `headingKey('Concept · Origami')` is `Concept`; `headingKey('Consuming this system (generated, do not edit)')` is `Consuming this system`; `splitSections` of a two-section document returns both keys and keeps a `### Intentional additions` block inside `Components`.
  - `names missing sections`: `requireSections({ Concept: 'x' }, REQUIRED_SECTIONS)` throws a message containing `CONTENT FUNDAMENTALS, VISUAL FOUNDATIONS, ICONOGRAPHY, Components`.
  - `reads bold lead bullets`: `leadBullets('- **Colour**: red and cyan.\n- **Type**: Gill Sans.')` gives `{ Colour: 'red and cyan.', Type: 'Gill Sans.' }`.
  - `replaces em dashes`: build the dash with `String.fromCharCode(8212)` as `D`; `noEmDash('a' + D + 'b')` and `noEmDash('a ' + D + ' b')` are both `a, b`.
  - `escapes raw html`: `renderMarkdown('<script>x</script> **b**')` contains `&lt;script&gt;` and `<strong>b</strong>`, and not `<script>`.

- [ ] **Step 2: Run** `bun test tests/ds/readme.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `src/lib/ds/readme.ts` (`bun add marked` first).
- [ ] **Step 4: Run** `bun test && bunx astro check`. Expected: PASS, 0 errors.
- [ ] **Step 5: Commit** `git add package.json bun.lock src/lib/ds/readme.ts tests/ds/readme.test.ts && git commit -m "Parse and render the design system README"`

### Task 4: Components, deviations and the snapshot loader

**Files:**
- Create: `src/lib/ds/components.ts`, `src/data/ds-deviations.ts`, `src/lib/ds/snapshot.ts`
- Test: `tests/ds/components.test.ts`

**Interfaces:**
- Consumes: `DsTokenFile`, `TokenCheck`, `compareTokens`, `parseCssVars` (Task 2); `splitSections`, `requireSections`, `REQUIRED_SECTIONS` (Task 3); `SOURCE.json` shape (Task 1).
- Produces in `src/data/ds-deviations.ts`:
  - `type SectionId = 'identity'|'writing'|'colours'|'typography'|'spacing'|'shape'|'components'|'contributing'`
  - `interface Deviation { id: string; section: SectionId; topic: string; ds: string; site: string; reason?: string }`
  - `DEVIATIONS: Deviation[]` with exactly these initial ids: `body-font` (typography: DS Newsreader for running text, site Gill Sans), `graphite-bands` (shape: DS reserves graphite for slides and the ticket pass, site uses graphite header, hero, sponsors and footer bands), `scroll-title` (components: DS weight follows scroll, site ScrollTitle is static), `self-hosted-fonts` (typography: DS loads Newsreader and Geist Mono from Google Fonts, site self-hosts WOFF2). `reason` left empty unless the owner gives one. The dog-ear size is not listed: the token comparison reports `fold-corner`.
  - `COMPONENT_ALIASES: Record<string, { site: string; note: string }>` with `Logo: { site: 'src/components/sections/HeroLogo.astro', note: 'The site renders the logo as images in the hero and header.' }`
- Produces in `src/lib/ds/components.ts`:
  - `interface ComponentEntry { name: string; group: string; readme: string | null; dts: string | null; status: 'site' | 'ds-only'; sitePath: string | null; note: string | null; hasDemo: boolean }`
  - `componentEntries(input: { components: { name: string; group: string }[]; docs: Record<string, { readme?: string; dts?: string }>; siteFiles: string[]; aliases: Record<string, { site: string; note: string }>; demos: string[] }): ComponentEntry[]` (`siteFiles` are basenames of `src/components/ds/*.astro`; status `site` on a name match or an alias; order follows `components`)
  - `siteAdditions(siteFiles: string[], dsNames: string[]): string[]` (site component names with no DS counterpart, sorted)
- Produces in `src/lib/ds/snapshot.ts` (build time, `node:fs` relative to the repo root):
  - `interface DsSource` (the `SOURCE.json` shape)
  - `interface Snapshot { source: DsSource; tokens: DsTokenFile; sections: Record<string, string>; tokenChecks: TokenCheck[]; components: ComponentEntry[]; additions: string[] }`
  - `loadSnapshot(demos: string[]): Snapshot` (reads `design-system/`, concatenates `src/styles/ds/tokens/*.css` for the site map, calls `requireSections` so a broken snapshot fails the build)

- [ ] **Step 1: Write the failing tests** in `tests/ds/components.test.ts`:
  - `matches site components by name`: `Button` with `siteFiles: ['Button']` is `site`, `sitePath` `src/components/ds/Button.astro`; `Dialog` is `ds-only` with `sitePath` null.
  - `applies aliases`: `Logo` with no site file but the alias is `site`, `sitePath` the alias path, `note` the alias note.
  - `keeps components without docs`: a component missing from `docs` is returned with `readme` and `dts` null.
  - `reports demos`: `hasDemo` true only for names in `demos`.
  - `lists site additions`: `siteAdditions(['Button','Slot','Bugdroid'], ['Button'])` is `['Bugdroid','Slot']`.

- [ ] **Step 2: Run** `bun test tests/ds/components.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the three files.
- [ ] **Step 4: Run** `bun test && bunx astro check`. Expected: PASS, 0 errors.
- [ ] **Step 5: Commit** `git add src/lib/ds src/data/ds-deviations.ts tests/ds/components.test.ts && git commit -m "Load the design system snapshot and compare components"`

### Task 5: Page shell, Identity and Writing

**Files:**
- Rewrite: `src/pages/brand.astro`
- Create: `src/components/ds-page/Toc.astro`, `SiteNote.astro`, `Md.astro`, `Identity.astro`, `Writing.astro`
- Modify: `src/i18n/copy.ts:43` and `:86` (`['Brand', '/brand/']` becomes `['Design system', '/brand/']`)

**Interfaces:**
- Consumes: `loadSnapshot`, `Snapshot` (Task 4), `renderMarkdown`, `leadBullets` (Task 3), `DEVIATIONS`, `SectionId` (Task 4).
- Produces: `Md.astro` props `{ md: string }` (renders `renderMarkdown` with `set:html`); `SiteNote.astro` props `{ section: SectionId }` (the matching `DEVIATIONS` as an "On the site" aside, nothing when none); `Toc.astro` props `{ items: { id: SectionId; label: string }[] }`. Section ids are the `SectionId` values, used as element ids. Each section component takes `s: Snapshot`. Until Task 7, `brand.astro` calls `loadSnapshot([])`.

- [ ] **Step 1: Shell.** Title `Design system · Mobile Makers 2027`, description `The Mobile Makers design system: identity, writing rules, tokens and components, and where the site differs.` Header shows `Synced with the design system on <syncedAt> (version <version>)` and links the artifact URL. TOC: sticky left column at `min-width: 1180px`, inline list above the content below that. Labels: Identity, Writing, Colours, Typography, Spacing and layout, Shape and motion, Components, Contributing.
- [ ] **Step 2: Identity.** README `Concept` section and the `Logo` lead bullet of `ICONOGRAPHY` via `Md`; the current SVG grids (keep the `logos`, `banners`, `colors`, `ui` arrays and `/assets/brand/*.svg` links from today's `brand.astro`) plus the six DS PNGs from `/assets/brand/ds/`, each with `download`.
- [ ] **Step 3: Writing.** README `CONTENT FUNDAMENTALS` via `Md`, then `<SiteNote section="writing" />`.
- [ ] **Step 4: Verify.** Run `bun run build && grep -c "Synced with the design system" dist/brand/index.html && grep -c "Design system" dist/index.html`. Expected: build passes, both counts at least 1. With `bun run preview`, check `/brand/` at 375px and 1280px widths: TOC above the content on mobile, sticky on the left on desktop, no horizontal scroll.
- [ ] **Step 5: Commit** `git add src/pages/brand.astro src/components/ds-page src/i18n/copy.ts && git commit -m "Turn /brand/ into the design system page"`

### Task 6: Foundations: Colours, Typography, Spacing, Shape

**Files:**
- Create: `src/components/ds-page/Colours.astro`, `Typography.astro`, `Spacing.astro`, `Shape.astro`, `TokenNote.astro`
- Modify: `src/pages/brand.astro` (mount them)

**Interfaces:**
- Consumes: `Snapshot.tokenChecks`, `Snapshot.tokens`, `Snapshot.sections` (Task 4), `leadBullets`, `noEmDash` (Task 3), `Md`, `SiteNote` (Task 5).
- Produces: `TokenNote.astro` props `{ check: TokenCheck }` (nothing when `same`; `On the site: <siteValue>` when `different`; `Not defined on the site` when `missing`).

- [ ] **Step 1: Colours.** One swatch per `color` token: background `var(--<name>, <dsValue>)`, name, DS value in mono, usage text, `TokenNote`. VISUAL FOUNDATIONS lead `Colour` above.
- [ ] **Step 2: Typography.** Families from `tokens.type.families` with roles; one sample line per style in `tokens.type.groups[].styles`, set with `font: var(--<style name>)` when the site defines it; `fontSize`, `lineHeight`, `letterSpacing`, `fontWeight` tables with `TokenNote`. Font sources: Newsreader `https://fonts.google.com/specimen/Newsreader`, Geist Mono `https://vercel.com/font`; Gill Sans named with `Licensed Monotype family: the files are not distributed here.` Leads `Type`, `Type motion`; `<SiteNote section="typography" />`.
- [ ] **Step 3: Spacing and layout.** `spacing` tokens as bars of width `var(--<name>, <dsValue>)`; `size` table; leads `Spacing`, `Layout rules`; `<SiteNote section="spacing" />`.
- [ ] **Step 4: Shape and motion.** `radius`, `shadow`, `borderWidth` tables with live samples on site variables; a live dog-ear card and a row of `Fold` facets (`src/components/ds/Fold.astro`, shapes crane, kite, shard, hexafold); leads `Corners`, `Creases`, `Borders`, `Shadows`, `Backgrounds`, `Imagery`, `Origami motion`, and the motion lead (use the exact key `leadBullets` returns, it starts with `Motion`); `<SiteNote section="shape" />`.
- [ ] **Step 5: Verify.** `bun run build && grep -c "On the site: 14px" dist/brand/index.html`. Expected: build passes, count at least 1 (the `fold-corner` token).
- [ ] **Step 6: Commit** `git add src/components/ds-page src/pages/brand.astro && git commit -m "Show design system foundations with site differences"`

### Task 7: Components and Contributing

**Files:**
- Create: `src/components/ds-page/Components.astro`, `ComponentEntry.astro`, `Contributing.astro`
- Create: `src/components/ds-page/demos/{Badge,Button,Fold,FoldedCard,Icon,IconButton,ScrollTitle,SpeakerCard,Tag}.astro`
- Modify: `src/pages/brand.astro`

**Interfaces:**
- Consumes: `Snapshot.components`, `Snapshot.additions`, `Snapshot.tokenChecks`, `DEVIATIONS` (Task 4), `Md`, `SiteNote` (Task 5).
- Produces: demo discovery in `brand.astro`: `const demos = import.meta.glob('../components/ds-page/demos/*.astro', { eager: true })`; the file basenames are passed to `loadSnapshot(names)`, and `ComponentEntry` renders the matching default export. Each demo file renders the live component and, below it, a `<pre><code>` of its Astro usage held as a frontmatter string.

- [ ] **Step 1: Demos.** One file per implemented component, showing variants and states the component supports. Button: primary, accent, secondary, inverse, ghost, sizes sm/md/lg, disabled. IconButton: secondary, ghost. Badge: neutral, brand, accent, success, info. Tag: default. Icon: every path name in `Icon.astro`. Fold: crane, kite, shard, hexafold. FoldedCard: paper, inverse. SpeakerCard: one with initials. ScrollTitle: h2.
- [ ] **Step 2: ComponentEntry.** Name, group, badge `On the site` (`Badge tone="success"`) or `Not on the site yet` (`Badge tone="neutral"`), DS README via `Md`, alias note. Status `site`: the demo, or `Demo missing` when `hasDemo` is false. Status `ds-only`: the `.d.ts` in `<pre><code>` under `DS API, the spec to build against`. README and `.d.ts` both null: `Spec not available`.
- [ ] **Step 3: Components section.** Entries grouped core, forms, navigation, feedback, conference; then `Site additions` listing `additions`; `<SiteNote section="components" />`.
- [ ] **Step 4: Contributing.** Where tokens live (`src/styles/ds/tokens/`), where components live (`src/components/ds/`), how to add one (an Astro file named like the DS component plus a demo in `src/components/ds-page/demos/`), the full list of differences (every `DEVIATIONS` entry and every `tokenChecks` entry not `same`), and how the page is synced: `Ask Claude to run ds-pull. The artifact is private, so only its owner can run it.`
- [ ] **Step 5: Verify.**
  Run: `bun test && bunx astro check && bun run build`, then `grep -c "Not on the site yet" dist/brand/index.html`, `grep -c "Demo missing" dist/brand/index.html`, and `bun -e "const d=String.fromCharCode(8212);console.log(require('fs').readFileSync('dist/brand/index.html','utf8').split(d).length-1)"`.
  Expected: all pass; `15` (25 components, 9 name matches, 1 alias); `1` (Logo, an alias with no demo); `0`.
- [ ] **Step 6: Commit** `git add src/components/ds-page src/pages/brand.astro && git commit -m "Document every design system component on the page"`
