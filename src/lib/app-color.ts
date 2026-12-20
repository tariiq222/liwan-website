// Application colour tokens synced directly with the LiwanOS product repository:
// - packages/ui/app/assets/css/app-identity.css (tile & button colours)
// - apps/web/app/components/home/appCardSurface.ts (home card gradients & text polarity)
// Never invent arbitrary application colours here so visitors carry exact colour recognition
// from the marketing site directly into app.liwanos.com.

export type AppGroup = 'team' | 'specialized';
type AppEntry = { slug: string; group: AppGroup };

const SPECIALIZED_SLUGS = new Set([
	'crm',
	'inbox',
	'projects',
	'hr',
	'finance',
	'appointments',
	'helpdesk',
	'telephony',
	'sales',
]);

type CardSurface = { from: string; to: string; lightText: boolean };

// Exact mapping from LiwanOS module manifests (apps/web/app/modules/*/manifest.ts & appCard.ts).
const CARD_SURFACES: Record<string, CardSurface> = {
	crm: { from: 'var(--card-navy-from)', to: 'var(--card-navy-to)', lightText: true },
	inbox: { from: 'var(--card-mint-from)', to: 'var(--card-mint-to)', lightText: false },
	projects: { from: 'var(--card-indigo-from)', to: 'var(--card-indigo-to)', lightText: false },
	hr: { from: 'var(--card-coral-from)', to: 'var(--card-coral-to)', lightText: false },
	finance: { from: 'var(--card-forest-from)', to: 'var(--card-forest-to)', lightText: true },
	appointments: { from: 'var(--card-lime-from)', to: 'var(--card-lime-to)', lightText: false },
	sales: { from: 'var(--card-amber-from)', to: 'var(--card-amber-to)', lightText: false },
	helpdesk: { from: 'var(--card-teal-from)', to: 'var(--card-teal-to)', lightText: false },
	telephony: { from: 'var(--card-violet-from)', to: 'var(--card-violet-to)', lightText: false },
	tasks: { from: 'var(--card-lav-from)', to: 'var(--card-lav-to)', lightText: false },
	chat: { from: 'var(--card-lav-from)', to: 'var(--card-lav-to)', lightText: false },
	documents: { from: 'var(--card-lav-from)', to: 'var(--card-lav-to)', lightText: false },
	meetings: { from: 'var(--card-sand-from)', to: 'var(--card-sand-to)', lightText: false },
	operations: { from: 'var(--card-sand-from)', to: 'var(--card-sand-to)', lightText: false },
	ai: { from: 'var(--card-ai-from)', to: 'var(--card-ai-to)', lightText: false },
};

const DEFAULT_SURFACE: CardSurface = {
	from: 'var(--card-sand-from)',
	to: 'var(--card-sand-to)',
	lightText: false,
};

export interface AppColor {
	// Tile and dot background (matches .liwan-app-tile in app-identity.css).
	tile: string;
	// Text and icon colour on the tile.
	on: string;
	// Button background with readable white text (matches --app-action in app-identity.css).
	action: string;
	// Accent colour for borders/highlights (paid colour for paid apps, brand ink for free/AI).
	tint: string;
	// Readable text/action shade paired with tint.
	tintAction: string;
	// Home card 170deg gradient stops (matches appCardSurface.ts).
	cardFrom: string;
	cardTo: string;
	// True when the card surface is dark in light mode (crm navy, finance forest).
	lightText: boolean;
}

export function appColor(app: AppEntry): AppColor {
	const surface = CARD_SURFACES[app.slug] ?? DEFAULT_SURFACE;
	if (app.group === 'specialized' && SPECIALIZED_SLUGS.has(app.slug)) {
		return {
			tile: `var(--app-${app.slug})`,
			on: '#ffffff',
			action: `var(--app-${app.slug}-action)`,
			tint: `var(--app-${app.slug})`,
			tintAction: `var(--app-${app.slug}-action)`,
			cardFrom: surface.from,
			cardTo: surface.to,
			lightText: surface.lightText,
		};
	}
	return {
		tile: 'var(--app-free)',
		on: 'var(--app-free-on)',
		action: 'var(--accent)',
		tint: app.slug === 'ai' ? 'var(--app-crm)' : 'var(--accent)',
		tintAction: app.slug === 'ai' ? 'var(--app-crm-action)' : 'var(--accent)',
		cardFrom: surface.from,
		cardTo: surface.to,
		lightText: surface.lightText,
	};
}

export function appCardLightText(slug: string): boolean {
	return CARD_SURFACES[slug]?.lightText ?? false;
}

// Inline style exposing exact product tokens for tiles, buttons, tints and home card surfaces.
export function appColorStyle(app: AppEntry): string {
	const c = appColor(app);
	return `--app-tile: ${c.tile}; --app-on: ${c.on}; --app-action: ${c.action}; --app-tint: ${c.tint}; --app-tint-action: ${c.tintAction}; --card-from: ${c.cardFrom}; --card-to: ${c.cardTo};`;
}
