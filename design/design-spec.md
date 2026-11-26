# Ledgerstone design spec

The design system in words. Values live in `src/styles/tokens.css` (master). The canvas
"Ledgerstone Design" (https://claude.ai/artifact/GG1oLFsckuJSPf9yBoUvws) shows the same tokens on its
**Design system** board and keeps a synced copy of the file.

Brand: Transparent, Grounded, Assured. Tagline "Real assets. Open books."
Reader: Dr. Priya Shah, 51, surgeon, reads on an iPad in the evening with her CPA.
Feel: a well-made annual report or financial newspaper, not a luxury advert.

## 1. Colour

Two layers. **Paint** (`--paint-*`) is the raw colour. **Jobs** are what a colour is for.
Components use jobs only, never paint and never hex.

| Job | Paint | Use |
|---|---|---|
| `--bg` | paper #F5F1E8 | page background, with paper grain (`--grain`) |
| `--bg-raised` | paper light #FBF8F2 | cards on paper |
| `--bg-dark` | ink #1C2733 | Past deals, footer, dark CTA box |
| `--panel` | mint #BFD8C9 | highlight panels (partner cards, figures band) |
| `--panel-quiet` | stone #E3DCCF | quiet boxes, placeholders |
| `--text` | ink | all text on paper |
| `--text-muted` | slate #6F685D | captions, secondary text (4.9:1) |
| `--text-on-dark` | paper | text on ink |
| `--text-on-dark-muted` | fog #C9C3B8 | muted text on ink (8.6:1) |
| `--accent` | forest #2F4A3E | the one italic word in a headline, figures, side labels |
| `--accent-on-dark` | mint | accent on ink |
| `--action` / `--action-hover` / `--on-action` | ink / forest / paper | primary button |
| `--line` / `--line-strong` / `--line-on-dark` | stone / stone dark / paper 18% | rules and borders |
| `--detail` | brass #A07E4A | link underlines and small details. **Never text** (3.3:1) |
| `--focus` | mint | focus ring, 2px, offset 2px |
| `--scrim` | ink 62% | modal backdrop |

Every text colour pair must pass 4.5:1 (WCAG AA). Check new pairs with the WebAIM contrast checker.

## 2. Type

Three fonts: Newsreader (headlines), IBM Plex Sans (text and interface), IBM Plex Mono (numbers).
Eight styles. Each sets font, size, line height and tracking. **Colour is never part of a style.**
Use the class (`.t-h2`) or the variables (`var(--text-h2)`).

| Style | Font | Size phone → desktop | Line height | Use |
|---|---|---|---|---|
| `.t-display` | Newsreader 300 | 48 → 92px | 0.95 | hero H1 only |
| `.t-h2` | Newsreader 300 | 34 → 52px | 1 | section titles |
| `.t-h3` | Newsreader 400 | 22 → 30px | 1.2 | card, deal and modal titles |
| `.t-figure` | Plex Mono 400, tabular | 36 → 56px | 1 | key numbers (track record, deal terms) |
| `.t-lead` | Plex Sans 400 | 18 → 20px | 1.55 | intro paragraph under a heading |
| `.t-body` | Plex Sans 400 | 16px | 1.6 | all paragraphs, buttons (500) |
| `.t-small` | Plex Sans 400/500 | 14px | 1.5 | tables, captions, nav, footer, form hints |
| `.t-label` | Plex Sans 500, caps, 0.14em | 13px | 1 | side labels, table headers |

Headline pattern: one italic word in `--accent` (e.g. "Apartment investing with the *books open*").
Tablet is the main reading size: keep figures modest.

## 3. Spacing

Ten values. Every gap, padding and margin uses one of them.

| Token | px | Typical use |
|---|---|---|
| `--space-1` | 4 | icon to text |
| `--space-2` | 8 | label to value, tight stacks |
| `--space-3` | 12 | inside small components, table rows |
| `--space-4` | 16 | button padding (y), phone gutter |
| `--space-5` | 24 | card padding, button padding (x), grid gutter |
| `--space-6` | 32 | heading to paragraph, between cards |
| `--space-7` | 48 | inside modals and CTA box, desktop gutter |
| `--space-8` | 72 | between blocks inside a section |
| `--space-9` | 96 | section padding on tablet |
| `--space-10` | 144 | section padding on desktop |

Layout: `--gutter` (16 → 48px page side margin), `--section-y` (72 → 144px section top and bottom),
`--content-max` 1320px. Grid: 12 columns desktop, 8 tablet (≤1024px), 4 phone (≤600px), gutter `--space-5`.
Proximity rule: things that belong together sit close; the next step gets a bigger gap.

## 4. Shapes

- `--radius` 2px: buttons, inputs, cards. `--radius-round`: the close button and dots. No other radii.
- **The cut** (brand shape) for every modal and pop-up: two-step staircase at top-right
  (`--cut-step` 48px, 36px under 900px) plus a small step at bottom-left (`--cut-notch` 48 / 32 / 24px).
  Round close button sits in the top-right corner of the shell (top: 0, right: 0).
  Implemented once in `src/styles/ledgerstone.css` (`.mdl`, `.mdl-shell`, `.mdl-panel`, `.mdl-close`).

## 5. Components

Build once, reuse. If you change the same thing in two places, make it a component.

| Component | Where | Notes |
|---|---|---|
| Site header | `src/components/SiteHeader.astro` | Invest dropdown, phone menu |
| Site footer | `src/components/SiteFooter.astro` | dark, big wordmark |
| Booking modal | `src/components/BookingModal.astro` | uses the cut, cal.com |
| CTA section | `src/components/CtaSection.astro` | dark boxed CTA |
| Team section | `src/components/TeamSection.astro` | two partners on mint panels |
| Page loader | `src/components/PageLoader.astro` | once per session |
| Side label | `.sec-label` in `ledgerstone.css` | rotated 90°, no number, two-column sections and detail pop-ups only; horizontal above the heading under 1000px |
| Modal shell | `.mdl*` in `ledgerstone.css` | the cut |
| Button | to build: `Button.astro` | primary (action), secondary (1px ink outline), text link (brass underline). Padding space-4 × space-5, body 500 |
| Stat figure | to build: `StatFigure.astro` | `.t-figure` in accent + `.t-small` caption, gap space-2 |
| Data table | to build: `DataTable.astro` | "Where the money goes" style: rows space-3, mono numbers right-aligned, rules line-strong |
| Section heading | to build: `SectionHeading.astro` | side label + H2 + lead |

## 6. House rules

1. Use the job, never the paint, never a hex.
2. Only values from tokens.css. Need a new value? Add it to tokens.css (and this spec) first.
3. Used twice? Make it a component.
4. No eyebrow labels above headings. Side labels have no numbers.
5. One modal cut for every pop-up.
6. Wireframe a new section first; design it in the canvas after approval; then build.
7. Photos: architecture in daylight, no brick for deals, no gold, no sunset skylines, no handshakes.

## 7. Decisions log

Add a line whenever a design call is made during the build.

- 2026-11-26: Design system v1 set up. Body text 15px → 16px for iPad reading. Retired #8C8478
  (failed contrast), #4E5560, #CFE3D6 and one-off greys; see tokens.css for the mapping.
