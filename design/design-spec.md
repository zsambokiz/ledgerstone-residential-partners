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
| `--error` | rust #A3402F | form error text and borders only (5.6:1) |
| `--alert` / `--on-alert` | rust / paper | alert badge (5.6:1), e.g. the Past deals 'Below its 11% target' flag (rust, Zoltan's pick) |
| `--focus` | mint | focus ring, 2px, offset 2px |
| `--scrim` | ink 62% | modal backdrop |

Every text colour pair must pass 4.5:1 (WCAG AA). Check new pairs with the WebAIM contrast checker.

## 2. Type

Three fonts: Newsreader (headlines and key figures), IBM Plex Sans (text and interface), IBM Plex Mono
(reserved for code-like labels; not used on the home page yet). Eight sizes, plus one brand-only size for the
footer wordmark. Each style sets font, size, line height and tracking. **Colour is never part of a style.**
Use the class (`.t-h2`) or the variables (`var(--text-h2)`).

| Style | Font | Size phone → desktop | Line height | Use |
|---|---|---|---|---|
| `.t-display` | Newsreader 300 | 52 → 92px | 0.95 | hero H1, statement section titles (track record, Cedar Row, Two partners) |
| `.t-h2` | Newsreader 300 | 40 → 64px | 1 | modal titles, CTA title, track record figures |
| `.t-h3` | Newsreader 300 | 34 → 52px | 1 | sub-section titles, deal-term figures |
| `.t-h4` | Newsreader 400 | 22 → 30px | 1.2 | quotes, card titles, small figures |
| `.t-figure` | Newsreader 300, tabular | h3 size | 1 | key numbers ($31.4M, 14–16%) |
| `.t-lead` | Plex Sans 400 | 18 → 20px | 1.55 | intro paragraph under a heading |
| `.t-body` | Plex Sans 400 | 16px | 1.6 | all paragraphs, buttons (500) |
| `.t-small` | Plex Sans 400/500 | 14px | 1.5 | tables, captions, form fields' labels |
| `.t-label` | Plex Sans 500 | 13px | 1 | side labels (caps, 0.14em), nav, fine print |
| `--text-wordmark` | Newsreader 300 | 72 → 262px | tight | footer "Ledgerstone" wordmark only |

Icon glyph sizes (the × close button, arrows, drop cap, initials) are marked
`/* token-check: ignore */` in the code; they are drawings, not text.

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

- 2026-11-26: Design system v1 set up. All components moved onto tokens (token check: 315 → 0).
  Body text 15px → 16px for iPad reading. Type scale fitted to the built site: biggest heading
  116px → 92px, track record figures 76px → 64px. Spacing rounded to the 10-step scale.
  Retired #8C8478 (failed contrast), #4E5560 (now --text), #CFE3D6 (now mint) and one-off greys.
  Added --error (rust) for form errors.
- 2026-11-26: Homepage rebuilt from the canvas boards "Home v3 on tokens" 1/2 and 2/2, using the canvas
  components as Astro components (SiteNav, SiteFooter, CtaBox, Partners, HowSteps). Canvas styles ported
  to src/styles/site.css. Added --alert / --on-alert to tokens.css (already listed in this spec and in the
  canvas copy of tokens.css). The 'Below its 11% target' flag stays rust (--alert / --on-alert): Zoltan's
  pick, the old mint note in section 2 is corrected.
  Reference screenshots of every homepage section are in design/sections/ (1440, 1024, 390).
- 2026-11-26: Built /offering, /how-it-works, /team and /book from the canvas boards with the same components.
  Every "Book an intro call" button now goes to the /book page; the booking pop-up (BookingModal.astro)
  is no longer used on any page (kept in the repo for now).
- 26 Nov 2026: Link tokens added (--link, --link-line, --link-hover, --link-hover-bg, and the -on-dark pair). Every text link: brass underline, mint wash on hover; on forest/ink sections the text and underline turn mint instead (fixes the invisible hover on the green How it works section). Booking page: padded fields, brand checkbox (forest when ticked), smaller First available arrow, summary bar as a raised box with no top rule, ?with=daniel|elena preselects the partner from the Book a call buttons. Last How it works step opens upward so it never covers the divider.
- 26 Nov 2026: No 'Most chosen' tag on the offering (Zoltan: never steer investors to a class). Testimonials slider also moves with the left/right keys, mouse or finger drag and touchpad swipes. Past-deal figures get a 24px gap before each divider. Team hero caption keeps a gap from the photo.
- 26 Nov 2026: Side labels fade in and settle 48px into place as they scroll up (CSS scroll-driven animation; static where unsupported or with reduced motion). Team hero photo Pexels 4963434, office photo Pexels 23467205 (brick, plants). Offering heading top-aligned with the photo, label level with the place line (Zoltan's canvas edit).
- 26 Nov 2026: content/page-text.md added: every word on the site, page by page. It is the single source of truth for copy; any text change (code or canvas) updates it in the same commit. Four open copy questions are listed at the end of the file.
- 26 Nov 2026: Brand dropdown (Select component) replaces every native select: the open list is exactly as wide as its field, options keep the field padding, mint hover, forest tick on the chosen one, one thin chevron that turns over. Light on the booking page, underlined dark on the CTA box. Every dropdown starts on 'Choose one' with nothing preselected. Copy made consistent everywhere (Mill Creek is the deal that fell short, Hawthorne Flats the first deal, 'business day').
