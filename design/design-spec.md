# Ledgerstone design spec

**This file is the single source of truth for the design.** Every design decision lives here, in the
right section (not only in the log at the end). The canvas and the code follow this file:

- `src/styles/tokens.css` is the machine copy of the values in sections 1 to 4. It must always match the
  tables below. The canvas keeps a copy of it (project/tokens.css), synced from the repo.
- The canvas "Ledgerstone Design" (https://claude.ai/artifact/GG1oLFsckuJSPf9yBoUvws) is where new ideas
  are tried. Its **Design system** board shows these tokens.
- The words on the site live in `content/page-text.md`, not here.

**How a change flows (canvas or code, either way):**
1. Change the design (canvas board or code).
2. Update the matching section of this file in the same commit: a new token, a changed component,
   a new rule. Then add one dated line to the Decisions log.
3. Bring the other side along: code change → update the canvas board; canvas change → update the code.
4. If this file, the canvas and the code disagree, list every difference and ask Zoltan. Never pick one.
5. Zoltan edited the canvas himself? He says "sync my canvas changes": Claude compares the canvas with
   this file, writes the differences into it, then updates the code.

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
| `--text-on-accent-dim` | sage #9CA69C | the dimmed steps in How it works on forest (3.9:1). Large text only, 24px and up |
| `--action` / `--action-hover` / `--on-action` | ink / forest / paper | primary button |
| `--line` / `--line-strong` / `--line-on-dark` | stone / stone dark / paper 18% | rules and borders |
| `--detail` | brass #A07E4A | link underlines and small details. **Never text** (3.3:1) |
| `--error` | rust #A3402F | form error text and borders only (5.6:1) |
| `--alert` / `--on-alert` | rust / paper | alert badge (5.6:1), e.g. the Past deals 'Below its 11% target' flag (rust, Zoltan's pick) |
| `--link` / `--link-line` | ink / brass | text links: ink text, 1px brass underline |
| `--link-hover` / `--link-hover-bg` | ink / mint | link hover: mint wash behind the text |
| `--link-on-dark` / `--link-hover-on-dark` | paper / mint | links on forest and ink sections (How it works, Past deals, footer, CTA box): no wash, text turns mint |
| `--focus` | mint | focus ring, 2px, offset 2px |
| `--scrim` | ink 62% | modal backdrop |

Every link and button has a visible hover. Every text colour pair must pass 4.5:1 (WCAG AA); large text (24px and up) needs at least 3:1. Check new pairs with the WebAIM contrast checker.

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
| `--text-mark-name` | Newsreader 400 | 26.4px × `--wm` | 1 | wordmark name (nav size at `--wm:1`) |
| `--text-mark-cap` | Plex Sans 500 caps, 0.2em | 8px × `--wm`, never under 8px | 1 | wordmark "Residential / Partners" |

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
`--content-max` 1320px. `--page-max` 90rem (1440px): edge images stop there on wider screens; `--bleed` is the distance from the content edge to that page edge. Grid: 12 columns desktop, 8 tablet (≤1024px), 4 phone (≤600px), gutter `--space-5`.

**Layout grid (desktop, 1025px and up), from 27 Nov 2026.** Every page sits on 12 columns: gutter `--grid-gap` (24px), the 1288px content box, 76px page margins at 1440 (one column = 85.33px there). `<body>` carries `.g12`; the rules are section 6 of site.css. Tablet and phone have their own grids (below).
- Every width is whole columns plus the gutters between them: n × `--col` + (n − 1) × `--grid-gap`. Never a free px width.
- `--btn-h` (one button height) measures vertical steps in the photo cuts; `--bleed` (the page margin) is the size of edge notches.
- Buttons are at least 2 columns wide, label centred.
- Two-column heads: heading 1–6, text 7–12. Text + content: 1–5, content 7–12. Halves 1–6 | 7–12. Thirds span 4, quarters span 3. Section headings and intros up to 6 columns.
- Home hero and Cedar Row: copy 6 columns, caption and key facts 3, photo from column 3. Home hero button at the bottom of the copy column, 32px above the caption (desktop). Team hero: photo 9 columns + margin, H1 on 7–12, caption on 10–12. Office photo 9 columns + margin from column 4.
- Track record figures: label 2, heading 6, lead 8, figures row 10 columns (2–11). Testimonial cards 5 columns, one gutter between, the third card peeks in on 11–12. Past deals lead on 8–12. Partners story: 1–4, 5–8, 9–12. Quote card: photo 1–6, cuts 1 column wide. Closing box 2–11.
- Book: head title 1–7, text 8–12; rows label 1–4, content 5–12; people cards 3 | 3 | 2; day cards 2 columns, 4 a row; fields 4 columns, full-width fields 8.
- Tables: Amount raised Class 1–4, figures 2 columns each. Projected returns full width: labels within 1–3, Downside 7–8, Base case 9–10 (mint panel exactly those columns), Upside 11–12. Income vs Growth: labels 1–3, Income 4–7, Growth 8–11. Track record tables: six 2-column blocks (Sold deals show one "Held" column, e.g. 2017–2022).

**Tablet grid (601–1024px), from 27 Nov 2026.** 8 columns, 24px gutter (`--grid-gap`), 16px page margins (one column = 79.25px at 834). `--tcol` is one tablet column; rules are in site.css section 7. Most layouts below apply up to 900px; buttons are 2 columns minimum (3 when the label doesn't fit) up to 1024px.
- Home hero: H1 6 columns, caption max 3; the photo starts level with the button, its top-left cut 3 columns + 3 gutters wide and 22% + 40px tall; bottom-left notch 1 column square, bottom-right notch 1 column + margin. Cedar Row: facts 2 columns, staircase on columns 4 and 2 (top cut 14% + 40px, step at 30% + 40px), plan heading and text 5 columns.
- How it works steps: number column 1, title and text from column 2. Investor stories: cards 6 columns, the next one peeks on 7–8, dots centred, prev/next buttons right of the heading.
- Past deals: heading 1–4, lead 6–8; photos 6 columns + bleed (A 1–6, B 3–8), units box 4 columns (A 5–8, B 1–4), cuts 1 column; name and text 1–4, numbers 5–8.
- Partners: heading 5 columns; photo 7 columns (Daniel 1–7, Elena 2–8) with a 1-column square cut at the outer top corner; text box 7 columns, offset the other way. Closing CTA box: one top-right box cut, 1 column square (column 8); bottom-left notch 1 column.
- Page hero: copy 1–4, photo 5–8 with a top-left cut 1 column + gutter. Offering: photo 4–8 (5 columns), level with the lead paragraph. Guide: cover on 5–8.
- Offering: figures 2 columns each (four a row), rent figures 2 each, section heading and intro 6 columns, timeline date 2 columns + gutter. Tables: Projected returns label and each case 2 columns; Amount raised Class 2, the four figures share 6; Income vs Growth title 2, each class 3.
- Team: heading block first, then the photo (top-right cut 2 columns, bottom-right notch 1 column); office value cards 3 columns, two a row; legal details label 3, value 5. Book: people cards 3 | 3 | 2, days 2 columns, four a row.
- Track record tables: Property 2, Held/Bought 2, the rest 1 column each; How we calculate heading and text 4 columns; The words we use term 2, text 6. Hawthorne before/after: 2 columns each. Guide: Good to read with label 2 columns; sample pages 5 columns each; reader quote photo 6 columns, top-left step 1 column, quote box 2–8.

**Phone grid (600px and under), from 27 Nov 2026.** 4 columns, 16px gutter (`--space-4`), 16px page margins (one column = 77.5px at 390). `--pcol` is one phone column; site.css section 7.
- Buttons 2 columns minimum with 16px side padding; labels that don't fit go 3 columns.
- Home hero: top-left cut 2 columns + gutter, bottom-left notch 1 column, bottom-right 1 column + margin; caption full width. Cedar Row: same staircase as tablet; plan text max 4 columns. Investor stories: the tablet slider, cards 3 columns, the next one peeks on column 4, pagination dots centred, swipe or tap a dot.
- Past deals units box 3 columns (2–4). Partners: "Read our full story" 48px under the partners (tablet too; 144px on desktop); photos full width with the 1-column corner cut; facts as a list (figure left, label right). Closing CTA box: one top-right box cut, half a column square, like the bottom-left notch.
- Offering: hero photo cut 1 column + gutter; figures 2 columns each; timeline date 1 column + gutter; Income/Growth class tables label 2, value 2; Amount raised 6 columns wide (scrolls), Class 2, figures 1. Income vs Growth: two tabs (Class A · Income, Class B · Growth) show one class next to the row titles, 2 + 2 columns.
- Team: office value cards 2 columns each; Book: days 2 columns, two a row. Track record tables 8 columns wide, scrolling under a sticky Property column (2 columns), Held/Bought from column 3. Guide: Good to read with label 1 column + gutter; sample pages 3 columns; reader quote box 2–4, photo step 1 column.

Proximity rule: things that belong together sit close; the next step gets a bigger gap.

## 4. Shapes

- `--radius` 2px: buttons, inputs, cards. `--radius-round`: round buttons (slider arrows), dots, chips. No other radii.
- **The cut** (brand shape): a two-step staircase at top-right plus a small step at bottom-left.
  On tablet and phone the CTA box uses a single top-right box cut instead of the staircase (all CtaBox variants).
  Used on the CTA box (step 40px, 28px on phones), the booking confirmation ticket (32px) and every
  pop-up (`--cut-step` 48px, 36px under 900px; `--cut-notch` 48 / 32 / 24px).
  Known gap: the CTA box and ticket step sizes are written in site.css, not yet tokens.
- **Edge images**: the big stepped photos run past the content edge to the page edge (`--bleed`), never past
  `--page-max`. Home hero, Cedar Row and the office go right; the Team hero goes left; the three past deals
  alternate (1st and 3rd left, 2nd right). Cedar Row and the office photo are the same size as the home hero photo
  (18% from the left of the content, 808px tall), so the "186 units" note beside them stays clear.
- Round close button on pop-ups sits in the top-right corner of the shell (top: 0, right: 0).

## 5. Components

Build once, reuse. Used twice = make it a component. Each one exists in both places with the same name:
an Astro component in `src/components/` and a board in the canvas "Components" column.

| Component | Variants | Used on | Notes |
|---|---|---|---|
| `SiteNav` | current: home, offering, how, team, book, track | every page | wordmark (5.7), Invest dropdown (3 links with a one-line description; no padding in the box, so the hover fill runs edge to edge, and no underline on hover), Track record, Team, "Book an intro call" button; Menu toggle under 900px, and the open menu covers the full screen (100vh, paper grain) with the page scroll locked; at 600px and under the button moves into the menu as its last item (full width, ink) so the wordmark fits |
| `SiteFooter` | full, slim | full everywhere, slim on Book | full: Invest / Firm / Office columns, legal text, cropped wordmark on ink |
| `HowSteps` | simple, detailed | Home (simple), How investing works (detailed) | forest section, five numbered steps, one open at a time on hover or tap; the last step opens upward. Dimmed steps sage (`--text-on-accent-dim`), the open step paper italic |
| `Partners` | short, full | Home (short), Team (full) | "Two partners. No sales team." Full adds the "How we started" story and direct emails; "Book a call with Daniel/Elena" preselects the partner on /book |
| `CtaBox` | deal-summary, contact, documents, guide | Home, How it works and the case study (deal-summary), Team and Track record (contact), Offering (documents), Guide (guide) | dark box with the cut; always ends with "Rather talk it through first? Book an intro call"; forms are demos. Guide: email field and "Send me the guide", then a mint "On its way" note |
| `PageHero` | offering, guide, case-study | Offering, Guide, the 11 deal pages (case-study takes a deal from src/data/deals.json; sold deals say "Sold in [year]", owned ones "Ongoing since [year]" and fine print "figures so far"; a below-target deal gets the rust flag in the crumb line) | page heading with an edge photo or the book cover, plus a row of key figures and fine print. Guide: copy sits on the baseline of the tilted forest book cover (`.gd-cover`). Case study: "Track record" link and "Sold in 2022" above the H1, the place line under it |
| `TrackFigures` | home, track-record | Home, Track record | four big figures (11 properties, 1,420 units, $210M acquired, 4 full exits) with the footnote. Home links to /track-record#how-we-calculate; on Track record it is the page's H1 section |
| `PastDeals` | home, track-record | Home (the track-record variant is unused since 28 Nov: Track record shows DealMap) | ink section, alternating photo and mint units box (no arrow), deal name and place, a story paragraph with bold highlights, a "Read the final report" button per deal. Home shows all three; Track record shows one and a "Show the next deal" button with "Showing 1 of 3 case studies" |
| `DealMap` | light, dark | Track record (dark) | the 11 deals on a dotted map of the Carolinas (SVG dot rows, neighbouring states fade out, the NC/SC line is a gap). One pin per city (forest dot or mint on dark, brass ring) with its deal count; city list under the map, 4 x 3 columns. Hover, focus or tap a city: the rest dim, a photo card (staircase cut) and two mint data cards pop up beside the map on desktop (in a row under it on tablet and phone: photo 4 columns, data 2 + 2), and from 1280px a small story card (the first deal's story, 3 columns) shows top right. Desktop card places: photo cols 1-2 top, data card cols 1-2 bottom, story cols 10-12 top, data card cols 11-12 bottom (the map spans cols 2-11). The story card is hidden below 1280 (no room). Only deals with their own track record page are links (the Charlotte pin and Hawthorne Flats in the list); other pins are plain buttons with a default cursor, other deal names plain text. Cards show on mouse hover or keyboard focus only: touch screens get none, and the list reacts to hover only from 1025px (below that the cards row would make the page jump). On touch (phone and tablet) a tap on a pin opens a box in the map's bottom-left corner; Charlotte's box is open on page load. Photos: we have 4, they stand in for the rest |
| `LegalPage` | (one) | Disclosures, Privacy | the body of the two legal pages: a hero like Track record (side label, H1 with an italic accent, lead, "Last updated" note), then one rich-text column (max 68ch) under the H1: a "concept site" box first (raised paper, 3px forest top line), numbered H2s in the h4 size, paragraphs and lists (brass bullets). Copy in page-text.md |
| `DealSummaryModal` | (one) | every page (Layout) | the Cedar Row deal summary PDF (three pages) in the pop-up shell (`.mdl-*`, width 10 x --space-9): side label, H2 in the h3 size with an italic accent, lead, "Share with your CPA" (main button), "Download the PDF" (line button), "Open in a new tab" link, "PDF · 3 pages"; then a page viewer: round arrow buttons and "Page 1 of 3" (right, centred on phones) above a stone (--panel-quiet) frame with the brand's stepped cut and bottom-left notch, holding a picture of the current page. Arrows, keyboard arrows or a swipe flip pages; the same on every device. Opened by any `data-ds-open` link (nav Invest > Deal summary, footer Deal summary (PDF)). "Share with your CPA" switches the pop-up to a form (booking form fields `.bp-field`, `.bp-check`): your name and email, the CPA's name and email, a message that fills itself in from the names (CPA's name after "Dear", yours under "Thank you,", "…" in both spots until filled in; only those two spots change, the person's own edits stay), "Send me a copy", "Send to my CPA"; then a mint done box with a forest tick. Concept site: nothing is sent |
| `QuoteCard` | guide, case-study | Guide (Helen R.), deal pages (one investor per deal: Priya S., Marcus T., Helen R. or David K., portraits investor-1 to 4) | horizontal mint quote card next to a portrait photo, mono kicker, quote, name and role |
| `Select` | light, dark | Book (light), CtaBox documents (dark) | the brand dropdown, see 5.3. Never use a native `<select>` |
| `PageLoader` | | Home, first visit per session | wordmark G on ink (`--wm` 2, 1.3 on phones), drawn line and tagline; ink veil lifts in three columns |
| `Button` | primary, light, line | every page | primary = ink (`.btn`), light = paper on dark sections (`.cta-btn`), line = outline in the text colour (`.btn-line`). A link with `href`, otherwise a `<button>`. See 5.1 |
| `StatFigure` | ledger, track, deal, offer | page heroes and Offering rents (ledger), TrackFigures (track), Home past deals (deal), Home Cedar Row card (offer) | one big figure with its label and note. See 5.4 |
| `DataTable` | ledger, wide | Offering, Guide, Track record, case study | the ledger table (`.lt`). Rows are data: a label with an optional grey line, figures right-aligned, a total in the foot, timeline rows (`when`), a rust flag in a cell. Wide adds column heads and sideways scroll on phones. See 5.4 |
| `SectionHeading` | standard, column | Offering, Guide, Track record, case study, How investing works | the H2 with its italic accent and the lead. Column = left column of a two-column section (FAQ, How we calculate) with room for a note. The side label stays on the section |
| `BookingModal` | | landing page (to come) | kept for the landing page: its Book an intro call buttons will open this pop-up. Everywhere else booking is the /book page |

Page-only sections (built in the page, not components yet): Home hero, Cedar Row offering,
testimonials slider, Income vs Growth table, Team hero and office, booking steps, Guide chapters and the
three preview pages (`.gd-pages`, `.gd-sheet`), the Track record deal tables and "How we calculate", and
the case study tables and before/after photos (`.cs-pair`). Not components on purpose: the Home hero, Cedar Row card, Team hero and office, booking steps and the big display headings, which each appear once.

### 5.1 Buttons and links
- Primary button: `--action` background, `--on-action` text, padding space-4 × space-5, body 500,
  `--radius`. Hover: `--action-hover`.
- On dark sections the button turns light: `--bg` background, `--text` text (`.cta-btn`); hover = mint.
- Partner button ("Book a call with ..."): ink, padding space-3 × space-5; hover = forest.
- Line button (`.btn-line`, "Show the next deal"): transparent with a 1px border in the text colour; hover = mint.
- All three are the `Button` component (primary, light, line). The booking steps' button (`.bp-btn`) is now the primary button.
- Text link: `--link` text with a 1px `--link-line` underline; hover = `--link-hover-bg` wash. On dark
  sections use the -on-dark pair (text turns mint, no wash). Nav links: brass line under on hover.

### 5.2 Side label
`.sec-label`: uppercase `.t-label`, rotated 90° reading bottom to top, in the left page margin, top aligned
with the H2. No numbers. Only on two-column sections (Current offering, Investors, Past deals, Who you'll
talk to / The partners, Our office, Two ways to invest, How it works, Business plan, Projected returns,
Amount raised, Questions) and detail pop-ups. Rotated only from 1400px, where the left margin leaves at least
20px on both sides of it. Under 1400px it turns back and sits above the heading like a preheading, lined up
with the content edge, and does not move. Motion (rotated only): always at full opacity, it drifts 72px
(`--space-8`) down into place as the section scrolls through (CSS scroll-driven animation); still where
unsupported or with reduced motion. A section holding a label clips with `overflow: clip`, never `hidden`
(hidden makes it its own scroll container and the label stops moving).

### 5.3 Forms
- Fields on paper: `--bg-raised` box, no border, `--radius`, padding space-3 × space-4, body text.
  Label above in `.t-small` 500, gap space-2. Placeholders in `--text-muted`.
- Fields on ink (CTA box): transparent, 1px `--text-on-dark-muted` underline, padding space-3 × 0.
- **Dropdown (`Select`)**: same box as the other fields. The open list is exactly as wide as the field,
  sits space-1 below it, `--bg-raised` with a 1px `--line-strong` edge (ink with `--line-on-dark` on dark).
  Options keep the field's padding so the words line up; hover = mint (`--link-hover-bg`), chosen =
  forest text with a thin tick. One thin chevron, space-4 from the right (space-1 on dark), turns over
  while open. Starts on "Choose one" with nothing preselected. Keyboard: arrows, Home/End, letters,
  Enter, Escape.
- Checkbox: square, 1px ink border; ticked = forest with a paper tick.
- Choice chips (booking): round, 1px `--line-strong`; chosen = ink with paper text.
- Focus: 2px `--focus` ring, offset 2px, on every control.

### 5.4 Figures and tables
- Key figures: Newsreader 300 everywhere (track record numbers, offering figures, Raised so far, partners' facts), `--accent`, lining numbers; label above in `.t-small` 500, note below
  muted. Track record figures use the h2 size, offering figures the h3 size.
- Data table (Income vs Growth, legal details): body text, header row with a 2px ink rule, rows with
  `--line` rules, row headers left.
- Progress bar (raised so far): `--panel-quiet` track, `--panel` fill. On the Offering page the bar is split by class
  (Income `--accent`, Growth `--panel`, what is left `--panel-quiet`) with a key below.
- Ledger table (`.lt`, Offering page): caption above with a 2px ink rule, rows with `--line-strong` rules, figures
  right-aligned and tabular, a muted second line (`.sub`) under a row label, totals in a footer row with a 2px rule on top,
  dates in forest. Wide tables (`.lt-wide`, 600px minimum) scroll sideways inside `.oc-table-wrap` on phones. Date ranges in
  table labels never break (word joiners around the dash), and "Q1 2027" keeps a non-breaking space.
  The base case column is tinted `--panel`. Two tables side by side in `.op-grid`, one column at 1024px and under.
- Rent figures (`.op-rent`): three ledger StatFigures in a row.
- Every figure is the `StatFigure` component and every ledger table is `DataTable`.
- FAQ (How investing works): heading, intro and a "Book an intro call" link on the left (sticky on desktop), questions on
  the right in topics. Each topic has a caption with a 2px ink rule; each question is a full-width button with a forest
  + / – at the end; the answer is muted body text, 60ch max. One answer open at a time; the first starts open.
- "Below target" flag: `--alert` badge with `--on-alert` text, `.t-label` size.

### 5.5 Booking page
Three steps (Pick a time, A few details, Confirmed) shown as a stepper with a 2px top rule per step.
Full-width "ledger rows": question and help text on the left, controls on the right. A raised summary
bar (no top rule) carries the chosen time and the next button. Confirmation: mint ticket with the cut.

### 5.6 Motion
- Page transitions between pages: 0.6s, ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`).
- Home hero: heading and button rise in, photo settles from a slight zoom (after the loader).
- Hovers: 0.2s colour and background changes. Dropdown chevron turns in 0.2s.
- Home "Raised so far": when the bar scrolls into view, the bar, the dollar amount and the percent count up together from zero to $7.9M and 63% (1.6s, ease-out). Reduced motion shows the final figures.
- The loader, side labels and page transitions respect reduced motion.

### 5.7 Wordmark

Option G, "name and rule", chosen 26 Nov. One source: `.wm` in site.css, used by the nav (`.nav-mark.wm`).
"Ledgerstone" in Newsreader 400 (`--text-mark-name`, ink), a 1px brass rule (`--detail`) as tall as the caps,
`--space-3` either side, then "Residential" over "Partners" in Plex Sans 500 caps (`--text-mark-cap`, 0.2em, forest).
Scale with one number, `--wm` (1 in the nav, 0.88 at 600px and under). On ink add `.wm-on-dark` (paper name, mint caps).
Hover in the nav turns the name forest. Screen readers hear "Ledgerstone Residential Partners, home".
The canvas board "Wordmark" shows it large, on ink, in the nav and on a phone. The loader uses it too (on ink, twice the size). The big cropped footer name (`.ft-name`) uses the G name style, the word
"Ledgerstone" only (no rule, no caps): Newsreader 400, -0.01em, paper on ink, `--text-wordmark` clamp(64px, 16.2vw, 234px)
so it keeps the old width, cut at the bottom.

### 5.8 Favicon and share images

**Favicon (the mark):** the wordmark G cut to its first letter and its rule. A paper "L" (Newsreader 400, the nav's
optical size, outlined so no font is needed) and a brass rule (`--detail`) as tall as the cap, on an ink square.
Tab sizes (16 to 48px and favicon.svg) draw the mark larger and a touch heavier with a wider rule so it stays crisp;
favicon.svg and .ico have the brand radius (2px at 32px); the Apple and Android icons are square (the phone rounds
them) and the maskable icon sits inside the safe circle. Files in `public/`: favicon.svg, favicon.ico (16/32/48),
apple-touch-icon.png (180), icon-192.png, icon-512.png, icon-maskable-512.png, site.webmanifest (theme ink,
background paper). One source: `scripts/build-icons.mjs` (`npm run build:icons`).

**Share image (Open Graph card):** one per page, 1200 x 630 JPG in `public/og/`, drawn at 600 x 315 and exported at 2x
from `design/og/og.html` (`npm run build:og`, needs Chrome). Paper, left 61%: wordmark G at nav size; label
(`--text-label` caps, forest); the page H1 in `--text-h3` Newsreader 300 with the *accent* in forest italic, balanced;
one muted line (`--text-small`; deal pages: none, the label is [City] · Sold in / Ongoing since [year], with the rust
"Below target" flag beside it where it applies); deal pages add their first figure (`--text-h4`) over a `--line-strong`
rule; foot over a `--line` rule: the site's ink button (`.btn` look: `--action`, `--on-action`, `--radius`, `--text-small`
500) "Book an intro call" left, tagline over the address in Plex Mono caps right. Titles at most 60 characters,
descriptions at most 110 (copy file).
Right 39%: the page's photo (deal pages: the deal's after/now photo) with the brand cut (staircase top-right
`--space-8`/`--space-6`, notch bottom-left `--space-6`). Layout.astro adds canonical, og:* and twitter:* tags
(summary_large_image) to every page; pages without their own card use the Home card. The image address ends in
`?v=` and the image's fingerprint, so a changed card gets a new address and checkers fetch it fresh.

## 6. House rules

1. This file first: a design change is not done until the right section here says so.
2. Use the job, never the paint, never a hex.
3. Only values from tokens.css. Need a new value? Add it here and to tokens.css first, then use it.
   `npm run check:tokens` must stay at 0.
4. Used twice? Make it a component, on the canvas and in the code, with the same name.
5. No eyebrow labels above headings. Side labels have no numbers.
6. One cut for every pop-up and boxed call to action.
7. Every link and button has a visible hover. Never steer an investor towards one class or option
   (no "Most chosen", nothing preselected).
8. Wireframe a new section first; design it in the canvas after approval; then build.
9. Photos: architecture in daylight, no brick for deals, no gold, no sunset skylines, no handshakes.

## 7. Decisions log

One dated line per design decision, from the canvas or the code. The sections above hold the current
state; this log holds the history.

- 8 Dec 2026 (Zoltan, after an Open Graph checker): every share card ends with the ink "Book an intro call" button (the Home hero button look); deal cards drop the place line and carry the city in the label. Section 5.8 updated.
- 8 Dec 2026 (Zoltan asked): favicon set and share images, new section 5.8. The favicon is the wordmark G cut to "L" and its brass rule on ink (replaces the default Astro icon). Every page, the 11 deal pages included, gets its own 1200 x 630 share card from one template (`design/og/og.html`), plus canonical, Open Graph and Twitter tags. No new tokens.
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
- 26 Nov 2026: This file is now the single source of truth for the design (Zoltan). Every change, from the canvas or the code, updates the right section here in the same commit, not only this log. Sections 4 to 6 rewritten to match the current site and canvas (components with variants, buttons and links, side label, forms and the dropdown, figures and tables, booking page, motion).
- 26 Nov 2026: CSS down to two files (Zoltan): tokens.css (values) and site.css (everything else). ledgerstone.css, the loader's own styles and Lenis's CSS moved into site.css; global.css and Tailwind removed (the base reset Tailwind brought is kept in site.css). Screenshots of every page at 1440, 1024 and 390 match before and after.
- 26 Nov 2026: Wordmark G, name and rule (Zoltan): new section 5.7, tokens `--text-mark-name` and `--text-mark-cap`, used in the nav. On phones the nav's Book an intro call button moves into the menu so the full name fits. The A to H variations board was cut down to this one wordmark.
- 26 Nov 2026 (Zoltan): edge images (section 4, tokens `--page-max` 90rem and `--bleed`): hero, Cedar Row, office to the right edge, Team hero to the left, past deals alternate. Cedar Row and office photos now the same size as the hero photo. Loader shows wordmark G.
- 26 Nov 2026 (Zoltan approved the canvas): Offering page gets Business plan, Projected returns and Amount raised as ledger tables (`.lt`); How investing works gets one FAQ instead of separate Who can invest, Fees, Hold, Taxes and Risks sections. Section 5.4 updated.
- 26 Nov 2026 (Zoltan): Offering heading: the place line (Newsreader italic, h4, muted) moves under the H1 as a subheading, `--space-4` above it. House rule stands: no small lines above headings.
- 26 Nov 2026 (Zoltan): side labels stay rotated only while there is 20px either side of them (1400px and up); below that they sit above the heading, lined up with the content, with no scroll animation. Section 5.2.
- 26 Nov 2026 (Zoltan, after a WAVE contrast error): How it works steps on forest. Dimmed steps were paper at 20% (1.7:1, failed); now solid sage `--text-on-accent-dim` #9CA69C (3.9:1, large text). The highlighted step is paper, white italic (8.6:1), instead of mint. Section 1 updated.
- 26 Nov 2026 (Zoltan, contrast): the 'Why I invest' label on the stone investor quote cards (Marcus T., David K.) was brass, which is never text (3.3:1). It is now ink (`--text`), like the mint cards' label is forest.
- 26 Nov 2026 (Zoltan approved the canvas): Guide, Track record and the Hawthorne Flats case study (/track-record/hawthorne-flats) built in the site from the canvas. Repeated sections are now components with variants: PageHero (offering, guide, case-study), TrackFigures and PastDeals (home, track-record), QuoteCard (guide, case-study), CtaBox gets a guide variant. Track record deal cards: no arrow on the mint box, one "Read the final report" button each, one deal at a time with "Show the next deal". Nav and footer Track record links go to /track-record. Section 5 updated.
- 26 Nov 2026 (Zoltan): Button, StatFigure, DataTable and SectionHeading are components now, in the code and as boards in the canvas Components column. Every page at 1440, 1024 and 390 is pixel-identical before and after. The booking steps' .bp-btn merged into .btn. Footer name now in the wordmark G name style, Ledgerstone only (Newsreader 400, -0.01em; --text-wordmark 72–262px → 64–234px to keep the width). BookingModal kept for a landing page; the canvas has a Landing board with only the nav and footer for now.
- 26 Nov 2026 (Zoltan): side labels no longer fade in; they stay at full opacity and drift 72px instead of 48px. The Investors label on Home now moves too (its section used overflow:hidden, now overflow:clip). Section 5.2.
- 26 Nov 2026 (Zoltan): Home Cedar Row: the heading, place line and facts (186 units · Built 1998 …) share one wrapper (`.of-intro`). The facts follow the place line after a `--space-9` top spacer instead of sitting at a fixed 380px, so on small laptops and tablet they stay with the heading and clear of the photo's step. Phone layout unchanged.
- 27 Nov 2026 (Zoltan picked it after a side-by-side trial on the canvas): the 12-column layout grid is the standard for every page and every new design. All desktop widths are whole columns + gutters; buttons at least 2 columns; per-section spans in section 3. Track record Sold table: Bought and Sold merged into one "Held" column so every column is 2 grid columns. Pages at 390 and 1024 are unchanged.
- 27 Nov 2026 (Zoltan, from the canvas Nav boards): the tablet and phone menu opens full screen (100vh) and locks the page scroll; wordmark, Book button and Close stay on top. Invest dropdown: no top or bottom padding in the box, and its links get no underline on hover, only the fill.
- 27 Nov 2026 (Zoltan reviewed the canvas Tab-* and Ph-* boards): tablet 8-column and phone 4-column grids built into the site (section 3, site.css section 7). Nav on tablet and phone: Book button and a 40px burger button that turns into an X, menu fades in and out in 0.2s. Phone Income vs Growth table becomes a two-tab switcher. Guide cover gets a property photo with a small box cut (all sizes). Desktop testimonials: cards 5 columns, one gutter apart, third card peeks in. Desktop pages otherwise pixel-identical.
- 27 Nov 2026 (Zoltan, canvas comment): Home "Read our full story" link sits 48px (`--space-7`) under the partners on tablet and phone, instead of 144px. Desktop unchanged.
- 27 Nov 2026 (Zoltan): Home Cedar Row facts follow the 12-column grid: level with the photo's first left step on desktop (808px − 9 button heights, the same at every width), inside the photo's top-left cut on tablet (601–900px); at 901–1024px level with the photo's first left step (37% down). Replaces the 26 Nov `.of-intro` wrapper and `--space-9` spacer, whose markup never landed. Code now matches the canvas.
- 27 Nov 2026 (Zoltan, canvas comment): every CtaBox variant on tablet and phone has one top-right box cut instead of the two-step staircase (tablet 1 column square, phone half a column square, the same size as the bottom-left notch). Desktop keeps the staircase. Code and canvas site.css changed together.
- 27 Nov 2026 (Zoltan, canvas comment): Home "Raised so far" bar, amount and percent count up from zero when they scroll into view (section 5.6).
- 27 Nov 2026 (Zoltan, canvas comment): every figure on the site is Newsreader 300. Track record numbers, the Raised so far amount and the partners' facts were 400 (too bold).
- 27 Nov 2026 (Zoltan, canvas comment): Home hero on desktop: Book an intro call moves to the bottom of the copy column, 32px above the Minimum $50,000 caption, instead of right under the H1. Tablet and phone unchanged.
- 27 Nov 2026 (Zoltan, canvas comment): Home hero on tablet (601–900px): the photo's top-left cut is 40px taller (22% + 40px), same width.
- 27 Nov 2026 (Zoltan, canvas comments): Home on tablet: the Cedar Row photo's top-left cut is 40px taller, and the investor stories slider gets its prev/next buttons. On phone the stories become the same slider with pagination dots (was a free swipe row).
- 27 Nov 2026 (Zoltan, canvas comment): Home hero on desktop: on a laptop screen the copy column ends 32px above the bottom of the screen (height clamp 560 to 804px), so Book an intro call and the Minimum $50,000 caption show on load. On tall screens nothing changes.
- 27 Nov 2026 (Zoltan, canvas comment): Home hero at 901–1024px keeps the desktop placement: Book an intro call at the bottom of the copy column, 32px above the caption, both visible on load. Button and caption on columns 1–2, the photo starts on column 3.
- 27 Nov 2026 (Zoltan, canvas comment): Home hero, 901px and up: the Minimum $50,000 caption always sits at the bottom of the hero section. On a laptop the whole section (copy column and photo) shrinks to the screen (photo 564 to 808px tall); the photo's top cut stays level with the H1 bottom and the steps below it share the rest. On tall screens nothing changes.
- 27 Nov 2026 (Zoltan, canvas comment): Home: the thin line between the hero and the track record section is gone (TrackFigures home variant has no top border).
- 27 Nov 2026 (Zoltan): the line above (hero section and photo shrinking on laptops) is undone: the photo keeps its height (808px). Back to the 13:13 state: the copy column fits the screen, the photo does not.
- 27 Nov 2026 (Zoltan, canvas comment): Home track record on phone: the lead paragraph is left-aligned, full width; kicker and heading stay centred.
- 27 Nov 2026 (Zoltan, canvas comment): Home track record on tablet (601–1024px): the lead paragraph is left-aligned like on phone, at most 5 columns wide (columns 1–5).
- 27 Nov 2026 (Zoltan, canvas comment): rotated side labels (all pages): wider than 1440px they stay 38px left of the content column, close to their heading, instead of centring in the wider margin. Up to 1440px unchanged.
- 27 Nov 2026 (Zoltan, canvas comment): Home hero wider than 1440px: the photo's right edge stays on the content edge, lined up with the nav's Book an intro call button (no bleed to the screen edge); bottom-right notch keeps its 1440px width (76px). Up to 1440px unchanged.
- 27 Nov 2026 (Zoltan, canvas comment): wider than 1440px, no photo bleeds into the page margin: Cedar Row, both past deals and the Team hero photo stop on the content edge, lined up with the headings (as the Home hero). Margin-wide cuts keep their 1440px size (76px). Up to 1440px unchanged.
- 27 Nov 2026 (Zoltan, canvas comment): primary (ink) button hover is now mint with ink text, like the light button's hover, instead of a slightly lighter forest-ink.
- 27 Nov 2026 (Zoltan, canvas comment, 'global'): one hover for every button: mint background with ink text (as the light button). Also the slider arrows, nav Book button, partners' Book a call and the booking calendar links.
- 27 Nov 2026 (Zoltan, canvas comment): Home track record lead ("Eleven apartment communities…") is 8 columns wide on desktop (was 6).
- 27 Nov 2026 (Zoltan, canvas comment): tablet track record lead (max 5 columns) is centred on the screen under the heading; its text stays left-aligned.
- 27 Nov 2026 (Zoltan, canvas comment): phone, the Cedar Row "See the full investment details" button and the How it works "Book an intro call" button are centred on the screen.
- 27 Nov 2026 (Zoltan, canvas comments): phone, the How it works and Past deals footers are centred: button and the small text under it.
- 27 Nov 2026 (Zoltan, canvas comment): phone, Cedar Row figures on Home: label, figure and note stay left-aligned as one block, centred in its 2 columns.
- 27 Nov 2026 (Zoltan, canvas comment): phone, page hero figures (Offering and the other page heroes): each figure stays left-aligned as one block, centred in its 2 columns. A block whose text wraps fills the 2 columns.
- 27 Nov 2026 (Zoltan, canvas comments): phone, long page hero figure notes (26+ characters) break onto two lines at the middle space, so every hero figure block is centred in its 2 columns. Wording unchanged; tablet and desktop unchanged.
- 27 Nov 2026 (Zoltan, canvas comments): phone, Offering rent figures sit in columns 1-2, each a left-aligned block centred in those 2 columns; long notes break mid-way (phone only).
- 27 Nov 2026 (Zoltan, canvas comments): Team office figures (Founded, Offices, Reply time) stay left on columns 1 and 3 on phone; the centred-block rule is for the Home Cedar Row figures only.
- 27 Nov 2026 (Zoltan, canvas comment, "home track record is the reference"): phone, page hero figures and Offering rent figures have centred lines, like the Home track record figures.
- 27 Nov 2026 (Zoltan, canvas comment): phone, Offering rent figures two per row (columns 1-2 and 3-4, third on a second row). Figure lines in a row line up at the top.
- 27 Nov 2026 (Zoltan, canvas comment): phone, Track record page figures: each a left-aligned block centred in its 2 columns.
- 27 Nov 2026 (Zoltan, canvas comment): phone, Track record page figures: lines centred too, as the Investor guide hero figures.
- 27 Nov 2026 (Zoltan, canvas comment): tablet, Team office values (Founded, Offices, Reply time) in one row, 2 columns each on columns 1-6.
- 27 Nov 2026 (Zoltan, canvas comment): phone, Team office values: label, value and note centred in each 2-column cell.
- 27 Nov 2026 (Zoltan, canvas comment): phone, page hero small print under the figures centred (Hawthorne, Offering, Guide).
- 27 Nov 2026 (Zoltan, canvas comment): phone, Home Cedar Row figures: lines centred too (like the other figure rows).
- 27 Nov 2026 (Zoltan, canvas comment 'check how this slider works on mobile'): stories slider on tablet and phone gets a 4th position and dot (one card per view, so the 4th card was never fully shown); finger swipe fixed (it did nothing on touch screens). Desktop keeps 3.
- 27 Nov 2026 (Zoltan, canvas comments 'starts on the second col'): tablet and phone, Guide and Hawthorne quote card: mint box runs from column 1, its text starts on column 2 (was: box from column 2, text a padding further in).
- 28 Nov 2026 (Zoltan): new component DealMap (light | dark), the 11 deals on a dotted Carolinas map with hover cards (photo, two data cards, the deal's story). It replaces the past-deal case studies on Track record (dark variant). Stories for the 8 deals without a case study are new copy in page-text.md.
- 4 Dec 2026 (Zoltan): DealMap story card made small (3 columns, top right, hidden below 1280px) instead of the full-width slot under the map; the photo and data cards moved to the outer columns. Pin click opens the deal: Hawthorne Flats its case study, the others their row in the deals table (no pages yet). Deal names in the list are links too.
- 4 Dec 2026 (Zoltan): DealMap: no hover cards on touch screens; list hover on desktop only (it made the page jump); links only for deals with their own track record page (Hawthorne Flats), no anchor links to table rows.
- 4 Dec 2026 (Zoltan): DealMap "Where we invest" is plain horizontal text centred above the title (small caps label, brass; on dark the light accent) instead of the rotated side label, because the title is centred. The one exception to the side-label rule.
- 4 Dec 2026 (Zoltan): DealMap on touch (phone and tablet): a tap on a pin marks it and opens a box (2 columns wide) in the map's bottom-left corner, where no pin sits: city, deals, and a "Check details" link when the deal has its own page. A second tap or a tap elsewhere closes it. Never shown with a mouse on desktop. On touch the Charlotte pin opens the box instead of the page.
- 4 Dec 2026 (Zoltan): DealMap on touch (phone and tablet): Charlotte's box (Hawthorne Flats, with "Check details") is open on page load, so the info box is visible before the first tap. Tapping another pin switches it; a tap elsewhere closes it.
- 6 Dec 2026 (Zoltan): every deal gets its own page, built like Hawthorne Flats (he chose the full page for the 7 deals we still own too). One template, /track-record/[slug], content in src/data/deals.json. Sold deals: "Before and after", audited final figures. Owned deals: "Ongoing since [year]", "Before and now" with the quarterly report of 30 Sep 2026, no value estimate. Mill Creek: rust "Below target" flag in the crumb and a lesson note under the plan tables. Placeholder photos (4 for 11 deals). Pins, the map's deal list, the touch box (a "Check details" link per deal) and the Track record table names all link to the deal pages; Home's past-deal arrows too.
- 6 Dec 2026 (Zoltan): deal photos. Each of the 11 deals has its own Pexels photos (public/images/deals/<slug>.jpg and <slug>-before.jpg, Harbor Oaks also -hero). Classes .ph-<slug> (hero, after/now, DealMap photo card) and .ph-<slug>-before; the grey filter on the before photo (.cs-before) is removed: before is now a real worn building. Replaces the 4 placeholder photos on deal pages and the map. Home's PastDeals photos are unchanged.
- 6 Dec 2026 (Zoltan): Home PastDeals, Mill Creek uses its deal page photo (images/deals/mill-creek-apartments.jpg) instead of past-deal-3.jpg.
- 6 Dec 2026 (Zoltan): Larkspur Court uses his own real before/after pair of the same pool courtyard (larkspur-court-before.jpg, larkspur-court.jpg; the after is also the hero and the Wilmington map photo).
- 6 Dec 2026 (Zoltan): Sable Point uses his own real before/after pair of the same building (sable-point-before.jpg, sable-point.jpg; the after is also the hero and the photo in its map card).
- 6 Dec 2026 (Zoltan): Hawthorne Flats before photo = his own image of the same courtyard as the after photo (hawthorne-flats-before.jpg); after/hero unchanged.
- 6 Dec 2026 (Zoltan): Harbor Oaks uses his own real before/now pair of the same building (harbor-oaks-before.jpg, harbor-oaks.jpg); the now photo is also the hero and the Charleston map photo, so the separate harbor-oaks-hero.jpg is removed.
- 6 Dec 2026 (Zoltan): Quarry Ridge uses his own real before/now pair of the same building (quarry-ridge-before.jpg, quarry-ridge.jpg; the now photo is also the hero and the Raleigh map photo).
- 7 Dec 2026 (Zoltan): designer credit in SiteFooter, both variants: "Designed and built by Zoltan Zsamboki" linking to zoltanzsamboki.dev, in the existing small footer link style (full: after Privacy; slim: after the ©). The URL lives in one const in SiteFooter.astro. The /project page and its .pj-* styles are removed.
- 7 Dec 2026 (Zoltan): footer credit right aligned, nothing else. Full: the legal text, then one row: © 2026 Ledgerstone Residential Partners LLC · Disclosures · Privacy on the left, "Designed and built by Zoltan Zsamboki" on the right. Slim: legal text, then © on the left and the credit on the right (the · between them dropped). Only when the row has room: at 900px and under the credit breaks onto its own line and everything is left aligned.
- 7 Dec 2026 (Zoltan): new pages /disclosures and /privacy (canvas boards Disclosures and Privacy), new component LegalPage. Simple: SiteNav (nothing marked current), the Track record style hero, one long rich-text section that starts with a box saying this is a concept site, SiteFooter (full). Footer Disclosures and Privacy links and the "full disclosure" links on Home and Track record now go there.
- 7 Dec 2026 (Zoltan): the Cedar Row deal summary PDF exists: one US Letter page designed in `design/pdf/deal-summary.html` with the site tokens (wordmark, title and stepped photo, six figures, the plan as a five-step timeline, Income vs Growth, fees and tax, projected returns with the base case in mint, an ink CTA band "Book an intro call" linking to /book, fine print). `npm run build:pdf` exports it to `public/docs/` (PDF + PNG). The nav and footer "Deal summary" links open it in the new DealSummaryModal.
- 7 Dec 2026 (Zoltan): the deal summary PDF is two pages (one was too crowded). Page 1 the deal: title and lead, the stepped photo, six figures (3 x 2), the plan. Page 2 the terms: Income vs Growth, fees and tax, projected returns (base case column in mint), financing in one line, the CTA band, fine print. Both pages have a foot "Page n of 2". The pop-up flips between pictures of the pages in a stone frame with the branded cut, instead of the browser's PDF viewer (its grey frame).
- 7 Dec 2026 (Zoltan): the deal summary PDF is three pages, with more room at the bottom of each (padding --space-8). Page 1 the deal: title and lead, a large stepped photo, six figures. Page 2 the plan: why it works (rents), the plan, where the money goes, fees and tax, financing in one line. Page 3 the terms: Income vs Growth, projected returns, the CTA band, fine print. The pop-up shows "Page n of 3".
- 7 Dec 2026 (Zoltan): no "Book an intro call" button in the deal summary PDF (a PDF is not a page to click). The ink CTA band keeps the heading and lead and ends with the plain line "Book an intro call at ledgerstone-residential-partners.vercel.app/book" in mint.
- 7 Dec 2026 (Zoltan): "Download the PDF" alone was not enough. The deal summary pop-up's main button is now "Share with your CPA": the same pop-up becomes a form (your name and email, your CPA's name and email, a ready message "Dear …, I'm looking at investing in Cedar Row …" that you can edit, send me a copy), then a "Sent to …" message. Download the PDF is the line button.
