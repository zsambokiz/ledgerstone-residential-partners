# Ledgerstone Residential Partners

Marketing site for an invented real estate investment firm (WDC Challenge). Astro 7, static, plain CSS.

Start here:

- `CLAUDE.md`: how the site is built and the rules.
- `design/design-spec.md`: the single source of truth for the design.
- `content/page-text.md`: the single source of truth for every word on the site.
- `src/styles/tokens.css` (values) and `src/styles/site.css` (everything else): the only two CSS files.

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # static build into dist/
npm run check:tokens   # values outside the design system (must be 0)
```
