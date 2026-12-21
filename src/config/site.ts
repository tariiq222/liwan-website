export const SITE_URL = 'https://liwanos.com';

function resolveAppOrigin(raw: string | undefined): string {
	const value = ((raw ?? '').trim() || 'https://app.liwanos.com').replace(/\/+$/, '');
	let parsed: URL;
	try {
		parsed = new URL(value);
	} catch {
		throw new Error(`Invalid PUBLIC_APP_URL "${raw ?? value}": must be an https: URL with no path.`);
	}
	if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password) {
		throw new Error(`Invalid PUBLIC_APP_URL "${raw ?? value}": must be an https: URL with no path.`);
	}
	return parsed.origin;
}

export const APP_URL = resolveAppOrigin(import.meta.env.PUBLIC_APP_URL);
export const CONTACT_ENDPOINT = `${APP_URL}/api/commercial/public/contact`;

// Company WhatsApp link (https://wa.me/<number>). Empty until the owner supplies the number; the footer hides it while empty.
export const WHATSAPP_URL = '';

// Company sales email shown as a fallback when contact-form sending fails. Empty until the owner supplies it; hidden while empty.
export const SALES_EMAIL = '';
