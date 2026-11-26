# Ledgerstone Residential Partners · site

Marketing site for an invented real estate investment firm (WDC Challenge, live by Dec 4 2026).
Astro 7 + Tailwind 4, static. Designer: Zoltan. The design is made in the Claude canvas
"Ledgerstone Design" (https://claude.ai/artifact/GG1oLFsckuJSPf9yBoUvws), not in Figma.

## Read first, every session

1. `design/design-spec.md`: the design system in words (colours, type, spacing, shapes, components, rules).
2. `src/styles/tokens.css`: the values. This is the master copy.
3. `design/sections/*.png` when building or reviewing a section: the approved design.

## Rules

- Use only tokens from `src/styles/tokens.css`. Never write a hex, rgb() or px font size or spacing
  value outside that file. Use the jobs (`--text`, `--action`, `--space-5`), never the paint (`--paint-*`).
- Text styles: use `.t-display`, `.t-h2`, `.t-h3`, `.t-figure`, `.t-lead`, `.t-body`, `.t-small`, `.t-label`
  or their `var(--text-*)` sizes. Nothing else.
- Need a value the system doesn't have? Stop and ask Zoltan. If he agrees, add it to `tokens.css` and
  `design/design-spec.md` in the same change, then use it.
- Reuse components in `src/components/` and the shared classes in `src/styles/ledgerstone.css`
  before making new ones. Same thing twice = make a component.
- Design calls (copy vs. wireframe conflicts, layout choices) are Zoltan's. List them and ask; don't pick.
  Write each decision in the Decisions log at the end of `design/design-spec.md`.
- Tablet (iPad, 1024px) is the main reading size. Check 1440, 1024 and 390 widths.
- Accessibility: text contrast 4.5:1, real buttons and links, visible focus ring (`--focus`), alt text.
- After a change, run `npm run check:tokens`. The count of values outside the system must not go up.

## Pages and components (match the canvas "Components" column)

- Pages: `/` (Home v3 on tokens), `/offering`, `/how-it-works`, `/team`, `/book`. Each canvas board has a page.
- Components and variants: `SiteNav` (current: home | offering | how | team | book), `SiteFooter` (full | slim),
  `CtaBox` (deal-summary | contact | documents; `flush` on Home), `Partners` (short | full), `HowSteps` (simple | detailed).
- Shared styles: `src/styles/site.css` (ported from the canvas `site.css`), plus `ledgerstone.css` for `.sec-label`.
- Reference PNGs per section: `design/sections/<page>-<section>-<1440|1024|390>.png` (home-*, offering-*, how-*, team-*, book-*).
- Booking: every "Book an intro call" links to `/book`. `BookingModal.astro` is not used on any page.

## Review a section (after building it)

"Compare the build with `design/sections/<name>.png` at 1440, 1024 and 390. List every difference
in token names (e.g. 'gap is 28px, should be --space-6')." Zoltan decides what to fix.

## Keeping the canvas in sync

When `tokens.css` changes, the canvas copy must be updated: ask Claude in the project to
"sync tokens.css from the repo to the canvas". One direction only: repo → canvas.

## Commands

- `npm run dev`: local site at http://localhost:4321
- `npm run build`: static build into `dist/`
- `npm run check:tokens`: list values outside the design system (`-- --strict` fails if any)
