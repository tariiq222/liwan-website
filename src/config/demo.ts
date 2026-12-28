// Astro frontmatter only: never import this module into a browser script.
// Visitor access is opt-in at build time, after the service and Turnstile are ready.
import { resolveQuoteConfig } from '../scripts/demo-quote';
export const DEMO_ENABLED = import.meta.env.PUBLIC_DEMO_ENABLED === 'true' && Boolean((import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '').trim());
export const DEMO_QUOTE_CONFIG = resolveQuoteConfig(
  import.meta.env.PUBLIC_DEMO_QUOTE_CRM_URL ?? '',
  import.meta.env.PUBLIC_DEMO_QUOTE_PUBLISHABLE_KEY ?? '',
);
