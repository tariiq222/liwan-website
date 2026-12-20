// Schema for standalone application pages (/apps/[slug]).
// Every page follows a persona-targeted sales sequence:
// Hero + real system screen -> Persona pains (before/with) -> Business value-add ->
// Deep capabilities + secondary system screen -> App-specific specialty block (channels / AI safety) ->
// Ecosystem integrations -> Customization / soon roadmap -> Persona FAQ -> Tailored closing CTA.
import type { IconName } from '../../brand/icons';
import type { ClaimName } from '../../config/claims';

export interface SystemScreen {
	src: string;
	alt: string;
	caption: string;
	label: string;
}

export interface PainRow {
	before: string;
	after: string;
}

export interface ValuePillar {
	icon: IconName;
	title: string;
	impact: string;
	detail: string;
}

export interface CapabilityGroup {
	icon: IconName;
	title: string;
	summary: string;
	points: string[];
}

export interface AppIntegration {
	/** Target app slug in src/content/apps, or 'platform' for the shared foundation. */
	to: string;
	role: string;
	benefit: string;
	claim?: ClaimName;
}

export interface ChannelDetail {
	key: ClaimName;
	name: string;
	protocol: string;
	headline: string;
	points: string[];
}

export interface SafetyPillar {
	icon: IconName;
	title: string;
	detail: string;
}

export interface CustomSetting {
	title: string;
	detail: string;
}

export interface SoonItem {
	claim: ClaimName;
	title: string;
	line: string;
}

export interface AppFaq {
	q: string;
	a: string;
}

export interface AppPageData {
	slug: string;
	/** Target buyer persona shown at top of page and echoed throughout the narrative. */
	persona: {
		badge: string;
		roles: string[];
		promise: string;
	};
	/** SEO metadata tailored to search intent & decision-maker language. */
	seo: {
		description: string;
	};
	/** Hero section copy; headline & core name come from src/content/apps or are extended cleanly. */
	hero: {
		headline?: string;
		subline: string;
		highlights: string[];
	};
	/** Real high-resolution system screen captures in public/screens/. */
	screens: {
		hero: SystemScreen;
		detail: SystemScreen;
	};
	/** Before -> With Liwan transformation tailored to the target persona. */
	pains: {
		title: string;
		lead: string;
		rows: PainRow[];
	};
	/** Concrete added value for the company (ROI, governance, speed, data ownership). */
	valueAdd: {
		title: string;
		lead: string;
		pillars: ValuePillar[];
	};
	/** Deep capabilities strictly backed by the verified code inventory. */
	capabilities: {
		title: string;
		lead: string;
		groups: CapabilityGroup[];
	};
	/** Optional inbox-only channel depth showcase. */
	channelShowcase?: {
		title: string;
		lead: string;
		channels: ChannelDetail[];
	};
	/** Optional AI-only governance & safety-by-design showcase. */
	safetyShowcase?: {
		title: string;
		lead: string;
		pillars: SafetyPillar[];
	};
	/** Optional admin customization block ("على طريقة شركتك"). */
	customization?: {
		title: string;
		lead: string;
		items: CustomSetting[];
	};
	/** How this application connects with other apps and the unified LiwanOS core. */
	integrations: {
		title: string;
		lead: string;
		items: AppIntegration[];
	};
	/** Strictly claim-gated coming-soon items. */
	soon?: {
		title: string;
		lead: string;
		items: SoonItem[];
	};
	/** Persona-specific objections & questions. */
	faq: {
		title: string;
		items: AppFaq[];
	};
	/** Tailored closing conversion block. */
	closing: {
		title: string;
		line: string;
	};
}
