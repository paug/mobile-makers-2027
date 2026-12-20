---
name: ds-pull
description: Pull the Mobile Makers design system artifact into design-system/ and refresh the /brand/ page snapshot. Use when asked to sync, pull or refresh the design system page from the artifact.
---

# ds-pull

Copies the Mobile Makers design system artifact (claude.ai, private to its owner) into this repo, so that `/brand/` documents its current state.

This is not `/design-sync`, which pushes site copy into the design canvas. ds-pull only reads the artifact.

- Artifact: "Mobile Makers Design System"
- Slug: `bfa202c3-c712-4226-b03b-4d1dad556a88`
- URL: https://claude.ai/artifact/QfVVVarKCTXxExHPhc98xf

## Steps

1. `get_artifact` (claude-artifacts) for the current `version`.
2. `list_files` for the file list.
3. `read_file` with `paths` (at most 32 per call) for:
   - `project/tokens.json`, `project/README.md`
   - every `project/components/<Name>/README.md` and `project/components/<Name>/<Name>.d.ts`
   - `project/assets/logo/{mark,mark-tight,wordmark,lockup,lockup-android-makers,lockup-flutter-makers}.png`
   The tool saves each file locally and prints the saved path.
4. Copy them verbatim (never edit them):
   - `project/tokens.json` to `design-system/tokens.json`, `project/README.md` to `design-system/README.md`
   - `project/components/<Name>/*` to `design-system/components/<Name>/`
   - the PNGs to `public/assets/brand/ds/`
   Remove snapshot files whose source no longer exists in the artifact.
5. Rewrite `design-system/SOURCE.json`:
   `{ "slug", "url", "version", "syncedAt": "YYYY-MM-DD", "components": [{ "name", "group" }] }`.
   `components` comes from the paths `project/components/src/<group>/<Name>.jsx` (files that are not PascalCase `.jsx`, such as `dogEar.js`, are helpers), sorted by group (core, forms, navigation, feedback, conference) then name.
6. Run `bun test && bun run build`. A missing required README section fails the build: report it, do not patch the snapshot.
7. Report `git diff --stat design-system`, new or changed tokens and components, and any new difference between the DS and the site that needs an entry in `src/data/ds-deviations.ts`.
