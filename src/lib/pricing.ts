import { z } from 'zod';
import type { Locale } from '../i18n';
import { moneyFormatter } from './numbers';

// Mirrors the product's public pricing contract (site-contract.md section 4.2, schema_version 1).
// The product is the only source of prices: nothing here or elsewhere in this repository may
// hardcode one.
const money = z.object({ monthly: z.number(), annual: z.number() });

export const pricingSchema = z.object({
	schema_version: z.literal(1),
	currency: z.string(),
	// Prices are always without tax; `vat_exclusive` means VAT is added on top at tax_rate_bps
	// (basis points: 1500 = 15%). Accepted so prices stay on the page when VAT is switched on.
	tax: z.enum(['none', 'vat_exclusive']),
	tax_rate_bps: z.number().int().positive().optional(),
	free: z.object({
		users: z.number(),
		storage_gb: z.number(),
		branches: z.number(),
		apps: z.array(z.string()),
	}),
	apps: z.array(money.extend({ key: z.string(), name_ar: z.string(), name_en: z.string() })),
	extra_user: money.extend({ max_users: z.number() }),
	extra_storage: z.object({
		per_gb_monthly: z.number(),
		block_gb: z.number(),
		block_monthly: z.number(),
		step_gb: z.number(),
		step_gb_after: z.number(),
		step_gb_large: z.number(),
	}),
	onboarding: z.object({ one_time: z.number() }),
	refund_days: z.number(),
}).refine((v) => (v.tax === 'none') === (v.tax_rate_bps === undefined), {
	message: 'tax_rate_bps is required iff tax is vat_exclusive',
	path: ['tax_rate_bps'],
});

export type Pricing = z.infer<typeof pricingSchema>;

const DEFAULT_PRICING_URL = 'https://app.liwanos.com/api/commercial/public/pricing';
const TIMEOUT_MS = 5000;

let cached: Promise<Pricing | null> | undefined;

// Fetched once per build. A failure (network, status, invalid shape) stops a production build, so
// a site without prices is never published by accident. Only the dev server, or a build run with
// PRICING_OPTIONAL=1 (the CI build check, which cannot reach the product), falls back to null and
// lets pages show "contact us" instead of numbers.
export function getPricing(): Promise<Pricing | null> {
	cached ??= fetchPricing();
	return cached;
}

async function fetchPricing(): Promise<Pricing | null> {
	// Development only: the dev server can read a local sample shaped like the contract
	// (fixtures/pricing.sample.json) so price sections can be designed before the endpoint exists.
	// A production build never reads it.
	const fixture = import.meta.env.DEV ? import.meta.env.PRICING_FIXTURE : undefined;
	if (fixture) {
		const { readFile } = await import('node:fs/promises');
		return pricingSchema.parse(JSON.parse(await readFile(fixture, 'utf8')));
	}
	const url = import.meta.env.PRICING_URL || DEFAULT_PRICING_URL;
	try {
		const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		return pricingSchema.parse(await response.json());
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		if (import.meta.env.DEV || import.meta.env.PRICING_OPTIONAL === '1') {
			console.warn(`[pricing] ${url} unavailable, showing the contact fallback: ${reason}`);
			return null;
		}
		throw new Error(`[pricing] ${url} unavailable, refusing to build a site without prices: ${reason}`, { cause: error });
	}
}

export function formatMoney(locale: Locale, amount: number, currency: string): string {
	return moneyFormatter(currency, locale).format(amount);
}
