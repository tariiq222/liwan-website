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


## Visitor experience and quote requests

The 2026-12-28 owner exception permits **جرّب الآن / Try now** beside **تواصل معنا / Contact us** on the home hero. Sales still agree the scope and price; no subscription is created by a demo request. Arabic and English entry routes are `/demo/` and `/en/demo/`. The code stage, after the visitor submits email and mobile, explains the 24-hour duration and disposal of sample data. Before submitting, the form explains retention of registration details for follow-up and asks visitors not to enter real data in the demo. `/demo-expired/` and `/en/demo-expired/` offer quote requests. Busy/cooldown/failed states use `?request=quote#quote` to avoid claiming a demo expired. Contact remains independent.

All values below are **build arguments** in Docker and Astro environment variables locally:

| Variable | Default and purpose |
| --- | --- |
| `PUBLIC_DEMO_ENABLED` | `false`. Set exactly `true` only after the demo service passes environment acceptance. |
| `PUBLIC_APP_URL` | `https://app.liwanos.com`. HTTPS origin for contact and `/api/commercial/demo/{start,resend,verify,status}`. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Empty. Public Turnstile site key, required for enabled forms. |
| `PUBLIC_DEMO_QUOTE_CRM_URL` | Empty. A single HTTPS origin of the Liwan workspace receiving quote requests. No path, credentials, query or fragment. |
| `PUBLIC_DEMO_QUOTE_PUBLISHABLE_KEY` | Empty. Only `liwan_pk_` plus 43 URL-safe characters, bound to a `web_form` intake with `crm.leads.create`, the quote-request tag, email-or-phone matching, an origin allowlist and Turnstile. **Never supply a server key.** |

With missing configuration the home demo button is absent, direct demo pages link to contact, and the expired pages offer contact instead of an inactive quote form. Email verification sends an independent SMS code to the submitted mobile. Only successful mobile verification after email verification can start or re-enter a workspace. If SMS delivery fails, the visitor stays on the mobile step and can resend after the server wait; service errors preserve the current step for retry. Verify and resend use a 35-second browser timeout. Only versioned temporary challenge/channel/delivery and provisioning progress is kept in sessionStorage; name, company, email, phone and codes are never persisted by the website. It sends no cookies to either service. Requests are never automatically replayed; status checks run at least 5 seconds apart, including after reload, and pause on a network/service failure until the visitor retries.

For staging, build with the staging app origin, staging Turnstile site key, staging CRM origin and its **publishable** intake key. Keep `PUBLIC_DEMO_ENABLED=false` until service acceptance is complete. At nginx startup set `APP_ORIGIN` to the same origin as `PUBLIC_APP_URL`, and `QUOTE_CRM_ORIGIN` to exactly `PUBLIC_DEMO_QUOTE_CRM_URL` (or empty if disabled). Both runtime values must be single HTTPS origins, never arbitrary CSP text. Set `ROBOTS_TAG="noindex, nofollow"` on staging. CSP permits only that configured CRM origin in `connect-src`; quote forms use fetch, so it is not added to `form-action`. The application relay must allow the marketing origin in `NUXT_MARKETING_SITE_ORIGINS`, and the CRM key must allow it too. Turnstile must recognize each marketing hostname. None of these settings authorize deployment or public activation.

Run `npm test && npm run build` without settings to verify the safe fallback. For an offline configured build, use synthetic origins and a synthetic `liwan_pk_` key with 43 `a` characters, a test public site key and `PUBLIC_DEMO_ENABLED=true`; intercept Turnstile and service calls in browser tests. No real mail, SMS or workspace is required for those tests. Entry links are accepted only on `demo-<12 lowercase hex>` under the app origin’s environment suffix, at `/demo/enter`, with one 43-character fragment token. For browser QA, `[data-stage="code"][data-code-channel="email"]` and `[data-stage="code"][data-code-channel="sms"]` identify the current code channel. Legacy single-code saved progress is discarded; current mobile progress survives reload without contact data or codes. Restart clears both channels. Local simulation does not prove mail or SMS delivery, provisioning or deletion.

Existing privacy and terms drafts are preserved. Registration copy distinguishes contact follow-up from disposable sample data and creates no subscription or payment obligation, consistent with their existing contact and demonstration scope. Legal publication remains a separate owner process.
