// Schema for standalone application pages (/apps/[slug]).
import type { IconName } from '../../brand/icons';
import type { ClaimName } from '../../config/claims';

export interface SystemScreen {
	src: string;
	alt: string;
	caption: string;
	label: string;
}

export interface CapabilityGroup {
	icon: IconName;
	title: string;
	points: string[];
}

export interface AppIntegration {
	/** Target app slug in src/content/apps, or 'platform' for the shared foundation. */
	to: string;
	role: string;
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

export interface SoonItem {
	claim: ClaimName;
	title: string;
}

export interface AppFaq {
	q: string;
	a: string;
}

export interface AppPageData {
	slug: string;
	persona: { badge: string };
	screens: {
		hero: SystemScreen;
		detail: SystemScreen;
	};
	capabilities: { groups: CapabilityGroup[] };
	channelShowcase?: { channels: ChannelDetail[] };
	safetyShowcase?: { title: string; pillars: SafetyPillar[] };
	integrations: { items: AppIntegration[] };
	soon?: { items: SoonItem[] };
	faq: { items: AppFaq[] };
}
