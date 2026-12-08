# Ledgerstone Residential Partners · site

Marketing site for an invented real estate investment firm (WDC Challenge, live by Dec 4 2026).
Astro 7, static, plain CSS (no Tailwind). Designer: Zoltan. The design is made in the Claude canvas
"Ledgerstone Design" (https://claude.ai/artifact/GG1oLFsckuJSPf9yBoUvws), not in Figma.

## Read first, every session

1. `design/design-spec.md`: **the single source of truth for the design** (colours, type, spacing, shapes,
   components, rules). Read its "How a change flows" section.
2. `src/styles/tokens.css`: the values. This is the master copy.
3. `design/sections/*.png` when building or reviewing a section: the approved design.
4. `content/page-text.md`: every word on the site. This is the master copy of the text.

## Rules

- Use only tokens from `src/styles/tokens.css`. Never write a hex, rgb() or px font size or spacing
  value outside that file. Use the jobs (`--text`, `--action`, `--space-5`), never the paint (`--paint-*`).
- Text styles: use `.t-display`, `.t-h2`, `.t-h3`, `.t-figure`, `.t-lead`, `.t-body`, `.t-small`, `.t-label`
  or their `var(--text-*)` sizes. Nothing else.
- Need a value the system doesn't have? Stop and ask Zoltan. If he agrees, add it to `tokens.css` and
  `design/design-spec.md` in the same change, then use it.
- Reuse components in `src/components/` and the shared classes in `src/styles/site.css`
  before making new ones. Same thing twice = make a component.
- Design calls (copy vs. wireframe conflicts, layout choices) are Zoltan's. List them and ask; don't pick.
  Write each decision in the Decisions log at the end of `design/design-spec.md`.
- **Every design change updates `design/design-spec.md` in the same commit**, whether it started on the
  canvas or in the code: change the matching section (token table, component, rule), then add a dated line
  to the Decisions log. A change is not done until the spec says so.
- Then bring the other side along: code change → update the canvas board; canvas change → update the code.
  If the spec, the canvas and the code disagree, list each difference and ask Zoltan.
- "Sync my canvas changes" means: read the canvas, compare it with the spec, write the differences into
  the spec, then update the code.
- Tablet (iPad, 1024px) is the main reading size. Check 1440, 1024 and 390 widths.
- Accessibility: text contrast 4.5:1, real buttons and links, visible focus ring (`--focus`), alt text.
- After a change, run `npm run check:tokens`. The count of values outside the system must not go up.

## Copy (text) rules

- `content/page-text.md` is the single source of truth for every word: headings, body, buttons, form labels,
  placeholders, error and confirmation messages, alt text, page titles and meta descriptions.
- Never write or change copy only in a page or component. Change `content/page-text.md` in the same commit
  (and the other way round: a change in that file means updating the pages that use it).
- New copy is added to `content/page-text.md` first, then built. If you add a word while building, ask Zoltan
  whether to add it to the file; the answer is normally yes.
- If the copy file and the canvas or the code disagree, list each difference and ask Zoltan. Don't pick one.
- Numbers that repeat (minimum, hold, fees, Cedar Row figures, past-deal results) are listed in the file's
  "Figures that repeat" table. Change one, change every place listed.
- Never rewrite words just to fix a line break. Make room for the words, or use `text-wrap: balance`.
- When copy changes on the canvas, update `content/page-text.md` too.

## Pages and components (match the canvas "Components" column)

- Pages: `/` (canvas boards "Home 1/2" and "Home 2/2"), `/offering`, `/how-it-works`, `/team`, `/book`. Each canvas board has a page.
- Components and variants: `SiteNav` (current: home | offering | how | team | book), `SiteFooter` (full | slim),
  `CtaBox` (deal-summary | contact | documents; `flush` on Home), `Partners` (short | full), `HowSteps` (simple | detailed),
  `Select` (light | dark: the brand dropdown; never use a native `<select>`).
- CSS: two files only. `src/styles/tokens.css` (values) and `src/styles/site.css` (everything else: base reset,
  side label, pop-up shell, page transitions, sections, components, loader). Don't add CSS files or `<style>`
  blocks in components; add to site.css. The canvas keeps the same two files.
- Reference PNGs per section: `design/sections/<page>-<section>-<1440|1024|390>.png` (home-*, offering-*, how-*, team-*, book-*).
- Booking: every "Book an intro call" links to `/book`. `BookingModal.astro` is not used on any page.

## Review a section (after building it)

"Compare the build with `design/sections/<name>.png` at 1440, 1024 and 390. List every difference
in token names (e.g. 'gap is 28px, should be --space-6')." Zoltan decides what to fix.

## Keeping the canvas in sync

`tokens.css` is the machine copy of the spec's token tables and must match them. When it changes, the
canvas copy (project/tokens.css) is updated in the same round: repo → canvas.

## Commands

- `npm run dev`: local site at http://localhost:4321
- `npm run build`: static build into `dist/`
- `npm run check:tokens`: list values outside the design system (`-- --strict` fails if any)
- `npm run build:pdf`: export the deal summary PDF (`design/pdf/deal-summary.html` → `public/docs/`, needs Chrome). Run it after changing that page or a figure on it.
- `npm run build:og`: make the share images (`design/og/og.html` → `public/og/<page>.jpg`, needs Chrome). Run it after changing a page's H1, a share line in `src/data/share.json` or a deal's first figure. `npm run build:og -- home` makes one.
- `npm run build:icons`: make the favicon set (`scripts/build-icons.mjs` → `public/`).
