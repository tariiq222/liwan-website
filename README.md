# liwan-website

The public marketing site of LiwanOS (https://liwanos.com). Accounts, payment and
customer data live in the product (https://app.liwanos.com), never here.

## Stack

Astro 7, static output, plain CSS (no UI framework). Arabic is the default locale and the
design is RTL-first; English lives under `/en`. Content collection `apps` (`src/content/apps`)
drives navigation and the application pages.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serve the build |
| `npm test` | Run unit tests (`node --test`) |

## Where decisions live

- `docs/brand.md`: the visual identity (colours, application colours, type, corners). The only
  source for how the site looks; `src/styles/tokens.css` follows it.
- `docs/decisions/2026-11-07-site-design.md`: approved site decisions (section 1A overrides the rest;
  its colour notes are superseded by `docs/brand.md`).
- `docs/plan.md`: historical execution plan (superseded).
- `src/brand/SOURCE.md`: where the brand assets were copied from.

## Rules

- Claims follow the product's claims register. A claim is published only when its state in
  `src/config/claims.ts` is `available`; states change only when the register changes.
- No public prices. The site is sales-led: visitors contact us or ask for a demo. Never add an amount, a plan or a price table.
