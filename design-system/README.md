# Mobile Makers · Design System

**Mobile Makers** is a one-day conference about mobile development, iOS, Android, cross-platform, design, security, held in **Paris on 30 April 2027**. This design system powers its marketing surface (the landing page: hero, speakers, schedule, tickets, venue) and any collateral (social posts, badges, slides).

## Sources
The **official logo artwork** was supplied (5 PNGs → `assets/logo/`): the folded-paper M mark, the MOBILE MAKERS wordmark with the date line "30 AVRIL · PARIS", the full lockup, and two sub-brand lockups (**Android Makers**, green with an origami owl; **Flutter Makers**, blue with an origami hummingbird). Brand colours and ink are sampled from it. Gill Sans font files were supplied (`fonts/`). No Figma, codebase or photography, components and the landing page are original designs built on the logo's language.

## Concept · Origami
A mobile app is a flat sheet that folds into something alive. The brand borrows the language of folded paper: faceted planes, lit and shadowed faces of a single hue, dog-eared corners, rendered as a clean, soft, contemporary product surface (sharp paper, layered shadows, hairlines). **Not neo-brutalist**: no thick outlines, no hard offset shadows.

## CONTENT FUNDAMENTALS
- **Voice**: confident, plain, a little dry. Written by makers for makers: no marketing superlatives, no "revolutionary". Short sentences. Verbs first.
- **Person**: "we" (the organisers) and "you" (the attendee). Never "users" or "attendees" in copy.
- **Casing**: sentence case everywhere (headlines, buttons, labels). UPPERCASE only in mono eyebrows/meta (`30 AVRIL 2027 · PARIS`). Never Title Case.
- **Punctuation**: full stops on headlines ("Fold the future of mobile." / "People who ship."). Middle dots (·) separate meta facts. En dashes for ranges (09:30–18:00). Never em dashes: use a comma, a colon or a middle dot instead.
- **Numbers/dates**: European formats. "30 April 2027", "09:30", "€449", "20 %". Prices always in mono.
- **Origami vocabulary** is used sparingly as metaphor in headlines ("Fold the future", "Pick your fold", "Closing: unfold"). Never in UI labels or buttons, which stay literal ("Get tickets", "See the schedule", "Add to calendar").
- **Emoji**: never. Icons: only functional (Lucide), never decorative.
- **Examples**: hero "Fold the future of mobile." · subtitle "One day of talks, workshops and hallway conversations for the people who build for phones." · CTA "Get tickets" · empty state "No speaker matches. More announced every week." · footer sign-off "MADE IN PARIS · FOLDED BY HAND".

## VISUAL FOUNDATIONS
- **Colour**: taken from the logo. **red** `#E8402C` (`--red` = `--brand`: MOBILE, the M mark; primary CTA, sold-out, danger, active tab crease; white text) and **cyan** `#20B8E8` (`--cyan` = `--accent`: MAKERS; accent button, info, tonal surfaces; `--cyan-ink` for links, cyan text and the focus ring, `--cyan-dark` for checked form controls; ink text on the base). Fills that carry white text use `--red-strong` (= `--brand`), one step deeper than the logo red, so labels reach 4.7:1; `--red` itself stays the logo hue for facets, icons and marks. **Green** (Android Makers) dark face for success. Ink is the logo near-black `#282828`; paper is near-white. Sub-brand hues `--green` / `--blue` are reserved for their own logos and tracks. Each hue has a lit and a shadow face.
- **One theme**: light paper only. There is no dark mode; graphite is used for inverse sections and the page footer (`--surface-inverse`), and for stage slides and the ticket pass (`--surface-hero`), not for the page hero.
- **Fold shading**: a coloured face gets `--fold-light` on one side and `--fold-shade` on the other, meeting on a hard line. That is how a flat rectangle reads as folded paper. See `guidelines/colors-fold-shading.html`.
- **Type**: **Gill Sans** (humanist sans, Bold for h1–h3, Medium/Bold for h4 and UI) for h1–h4, the wordmark, all UI chrome (buttons, tabs, labels, badges) and running text (`--font-display` / `--font-ui` / `--font-body`). Running text is Regular: body 17/1.5, body-lg 20, body-sm 15; italics allowed for emphasis. **Geist Mono** for eyebrows, times, prices. Pairing: mono eyebrow (cyan-ink) → Gill Sans headline (ink) → Gill Sans Regular body. Section titles follow the viewport: `--type-section` (38 to 80px) on the landing page, `--type-h2` (28 to 48px) on every other page.
- **Type motion**: headlines are `ScrollTitle`s whose weight breathes with scroll (400 as they enter → 700 centred → 400 as they leave; hero uses `mode="leave"`). Gill Sans is static, so the weight steps Regular → Medium → Bold as the headline crosses the viewport.
- **Spacing**: 4px grid; sections separated by 96px; cards padded 24; 1200 container with 24 gutters and a 12-col grid.
- **Corners**: none. Every surface is a sharp paper rectangle (radius 0). There is no radius scale. Cards, TicketCards and SpeakerCards carry the **fold**: the top-right corner folded back, drawn one way everywhere, a diagonal cut plus a flat flap that shows the back of the sheet (no gradient) over a blurred cast shadow.
- **Fold scale**: the larger the fold, the more the content matters. `--fold-sm` 28px for dense lists and the schedule, `--fold-md` 40px for standard cards (Card, SpeakerCard, articles), `--fold-lg` 56px for highlighted cards (TicketCard, the featured article), `--fold-xl` 72px for the lead card of a page, one per page. On hover a FoldedCard moves one step up; `xl` stays as it is.
- **No fold on controls**: Buttons, IconButtons, tags, badges, fields, tabs and switches are plain sharp rectangles with no fold.
- **Creases**: dividers between rows, list items and dialog body/footer are 2px fold seams (`Crease`, `--crease-line`: shadow face over lit face), not hairlines. Hairlines remain for field and card outlines only.
- **Origami motion**: paper appears by **unfolding**: `Unfold` hinges a sheet on one edge and swings it from `--fold-angle` (88°) to flat on `--ease-spring-soft`, shade lifting as it opens; `UnfoldList` staggers a grid (50–90ms). Dialog unfolds from the top. The Switch knob is a facet that **flips over** (shadow face off → lit face on).
- **Borders**: 1px hairlines only (`--border-subtle` = ink at 10 %, `--border-default` = paper-3 for decorative outlines, `--border-control` for the edge of form controls, 3:1 or more on every paper). Filled buttons and tinted cards have none. On ink surfaces, white at 10 %.
- **Shadows**: tight, layered elevation. `--shadow-fold-sm` resting, `--shadow-fold` lifted, `--shadow-fold-lg` floating; a soft tinted lift (`--shadow-fold-brand/-cyan/-green`) on hover of primary/accent actions. No inner shadows.
- **Backgrounds**: flat paper. Decoration comes from **Fold** facets (clip-path polygons in a hue, split into two faces) clustered in the hero and as section punctuation, plus soft cyan/red radial glows behind the hero. Inverse and sunken sections are flat inset panels. No photos as backgrounds, no patterns.
- **Imagery**: portraits are square, **duotone** (greyscale × multiply onto a hue) with a paper corner folded over the bottom-right. No supplied photos → initials on a hue. Venue photos would be duotone too.
- **Motion (M3 Expressive touch)**: spatial changes (position, scale, shape) run on springs: `--ease-spring` (slight overshoot, 220ms) for controls, `--ease-spring-soft` (380ms) for cards and sheets; effects (colour, opacity, shadow) run on `--ease-emphasized` (160ms) and never overshoot. Hover **lifts** controls 1px (cards 2px) with a soft tinted shadow. Press scales the control to .98, springing back on release. No parallax. With Reduce Motion on, every transition lands on its end state at once.
- **Text fields (M3 touch)**: two variants. `outlined` (label above, paper, 1px `--border-control`) and `filled` (tonal container, floating label that springs up, 2px cyan indicator growing from the centre on focus). Both stay sharp rectangles; the label and icon turn `--cyan-ink` on focus.
- **Tonal surfaces (M3 touch)**: `--surface-container-lowest…highest` tint paper toward cyan; used for segmented tabs, unselected tags and grouped content instead of grey.
- **States**: focus = solid 2px `--focus-ring` (cyan-ink) at a 2px offset, cyan on graphite sheets; Checkbox and Radio draw it on their box. Disabled = paper-3 fill, ink-3 text, no shadow. Selected tag = ink fill; selected segment = white paper rectangle.
- **Layout rules**: sticky 72px header, translucent paper with blur and a hairline; sections alternate paper / ink (inverse) / sunken paper; footer is graphite (`--surface-inverse`). Content never bleeds: only the hero stripe and section backgrounds are full-bleed.
- **Transparency/blur**: header is paper at 80 % + 14px blur; dialog scrim is black at 55 % + 8px blur. Nowhere else.
- **Cards**: paper-0 fill, hairline border, radius 0, soft shadow, folded top-right corner (always, `--fold-md`). Text-only surfaces use `Card`; anything with an image uses **FoldedCard**: same fold, with the size set by `foldSize` (a step of the fold scale) and a hover that grows it one step. The flap is `--paper-2`, `--graphite-light` on inverse. The paper sheet cuts a mono-caps tab into a corner of the media (`FoldedCardInsetLabel`, two 10px steps continuing the cut, sharp, never an inverted radius), pins sit on the photo (`FoldedCardPin`), and an action unfolds on hover (`FoldedCardAction`). Hover lifts the sheet 2px and zooms the media 4%. Photos are duotoned with `hue`. SpeakerCard is built on it. Tinted variants (brand = red, accent = cyan, green, graphite/inverse; `red` is an alias of brand) recolour the whole card with a subtle lit-face gradient and no border.

## ICONOGRAPHY
- **Icon set: Lucide** (2px stroke, 24 grid), via the `Icon` component, ~40 common glyphs are inlined as path data (no network); other names fall back to the `lucide-static` CDN as a CSS mask. **This is a substitution**, no icon set was supplied. Sizes: 16 in badges/labels, 18–20 in buttons, 20–24 in rows.
- Icons are functional only (arrows, calendar, map-pin, search, x, check, lock, share). Decoration is done with `Fold` facets, never icons.
- No icon font, no emoji, no unicode glyphs as icons (the middle dot · and arrows in copy are typographic, not iconic).
- **Logo**: use the `Logo` component (PNG from `assets/logo/`). Mark ≥ 24px, lockup ≥ 40px, clear space ½ mark height; only on paper or graphite, never on red/cyan; never redraw or recolour. Sub-brand lockups for Android Makers and Flutter Makers. The origami owl and hummingbird are the only illustrations, use them only inside their lockups.

## Components
Standard set authored from scratch (no source inventory). Namespace: `window.MobileMakersDesignSystem_f28f4f`.
- **core/**, Logo, Button, IconButton, Badge, Tag, Card, FoldedCard (+ Media, Image, Overlay, InsetLabel, Pin, Content, Footer, Action), Icon, Crease, Unfold (+ UnfoldList)
- **forms/**, Input, Select, Checkbox, Radio (+ RadioGroup), Switch
- **navigation/**, Tabs
- **feedback/**, Dialog, Toast, Tooltip
- **conference/**, Fold, ScrollTitle, SpeakerCard, ScheduleItem, TicketCard, Countdown

### Intentional additions
- **Icon**, wrapper for the Lucide set.
- **Logo**, renders the supplied artwork at the right sizes.
- **Fold**, the brand's decorative facet.
- **Crease**, the fold-seam divider (shadow face over lit face) that replaces hairlines between rows and sections.
- **Unfold / UnfoldList**, the origami entrance: sheets swing open on a hinge (`--fold-angle` → flat, `--ease-spring-soft`); Dialog uses it, SpeakerCard grids stagger it.
- **ScrollTitle**, scroll-driven variable-weight headline (the brand motion).
- **SpeakerCard / ScheduleItem / TicketCard / Countdown**, conference-specific compositions used by the landing page.

## Index
- `styles.css`, entry; imports `tokens.css` (generated from `tokens.json`) and `components/bundle.css`
- `assets/logo/`, mark, wordmark, lockup, sub-brand lockups (PNG) · `fonts/`, Gill Sans
- `guidelines/`, foundation cards (Colors, Type, Spacing, Brand)
- `components/<Name>/`, `README.md`, `<Name>.d.ts`, `preview.html`; sources in `components/src/<group>/<Name>.jsx`
- `ui_kits/landing/`, the conference landing page, 4 click-through screens (`index.html`, README), reference application, not a template
- `overview/index.html`, one-page overview: brand, foundations, components, and the system applied to Web, Slides (16:9) and Mobile (390pt)
- `thumbnail.html`, homepage tile
- `assets/notes/SKILL.from-standalone.md`, agent skill wrapper

## Fonts
**Gill Sans** is self-hosted from `fonts/` (Light 300, Regular 400, Medium 500, Bold 600–700, Heavy 800–900, each with italics, plus Condensed 400/700 as `--font-display-condensed` for big numerals). Geist Mono loads from Google Fonts (`components/bundle.css`). Gill Sans is a licensed Monotype family, check the licence covers web embedding before publishing.

---

## Consuming this system (generated — do not edit)

- **Slides deck:** copy `project/fonts/GillSans-Light.otf`, `project/fonts/GillSans-LightItalic.otf`, `project/fonts/GillSans-Regular.otf`, `project/fonts/GillSans-Italic.otf`, `project/fonts/GillSans-Medium.otf`, `project/fonts/GillSans-MediumItalic.otf`, `project/fonts/GillSans-Bold.otf`, `project/fonts/GillSans-BoldItalic.otf`, `project/fonts/GillSans-Heavy.otf`, `project/fonts/GillSans-HeavyItalic.otf`, `project/fonts/GillSans-Condensed.otf` and `project/fonts/GillSans-CondensedBold.otf` to the same path under the deck’s `project/ds/<folder>/`, and name each in the deck’s faces; take colour and type values from `project/tokens.json`; a deck loads no stylesheet or script of the system.
- **Design canvas:** copy `project/tokens.css`, `project/components/bundle.css` and `project/components/bundle.js` in full, each to the same path under the canvas’s `project/ds/<folder>/` (`project/tokens.css` lands on `project/ds/<folder>/tokens.css`). Load the stylesheets in this order, before the script (`project/styles.css` imports the same two, for a page that links one file). `project/tokens.css` is compiled from `project/tokens.json` and names these fonts by relative path: `project/fonts/GillSans-Light.otf`, `project/fonts/GillSans-LightItalic.otf`, `project/fonts/GillSans-Regular.otf`, `project/fonts/GillSans-Italic.otf`, `project/fonts/GillSans-Medium.otf`, `project/fonts/GillSans-MediumItalic.otf`, `project/fonts/GillSans-Bold.otf`, `project/fonts/GillSans-BoldItalic.otf`, `project/fonts/GillSans-Heavy.otf`, `project/fonts/GillSans-HeavyItalic.otf`, `project/fonts/GillSans-Condensed.otf` and `project/fonts/GillSans-CondensedBold.otf`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. `project/components/bundle.css` loads Geist Mono from Google Fonts. `project/components/bundle.js` defines `window.MobileMakersDesignSystem_f28f4f`: mount a component with `<x-import component-from-global-scope="MobileMakersDesignSystem_f28f4f.<Comp>" …>`. The bundle’s script names these files by path: `project/ui_kits/landing/chrome.js`, `project/ui_kits/landing/data.js`, `project/ui_kits/landing/home-screen.js`, `project/ui_kits/landing/landing-app.js`, `project/ui_kits/landing/schedule-screen.js`, `project/ui_kits/landing/speakers-screen.js` and `project/ui_kits/landing/tickets-screen.js`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. To use one of this system’s components, copy, in full, every file of the system its preview page loads and every file its scripts fetch, each to the same path under the canvas’s `project/ds/<folder>/`. This row names the files every page loads; a row below names the rest for a component whose page or scripts name files beyond those (read from the page’s markup, its stylesheets and its scripts’ text; a path a script builds as it runs is not found): load a stylesheet or script among them as the page does, after this row’s files. A component whose page and scripts name nothing else, and fetch nothing as they run, has no row.
- **Logo** (`project/components/Logo/preview.html`) also loads `project/assets/logo/mark-tight.png`, `project/assets/logo/wordmark.png`, `project/assets/logo/lockup.png`, `project/assets/logo/lockup-android-makers.png` and `project/assets/logo/lockup-flutter-makers.png`.