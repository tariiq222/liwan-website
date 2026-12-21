// Pure request payload builder and UTF-8 size guard for the contact form.
// No DOM, no import.meta.env.
import { CONTACT_MAX_BODY_BYTES, UTM_KEYS, UTM_MAX_LENGTH } from './contact-limits.ts';

export type ContactLocale = 'ar' | 'en';
type UtmKey = (typeof UTM_KEYS)[number];
export type UtmValues = Partial<Record<UtmKey, string | null | undefined>>;

export interface ContactPayloadInput {
	name: string;
	company: string;
	mobile: string;
	email: string;
	message: string;
	lang: ContactLocale;
	consent: true;
	turnstileToken: string;
	users?: number | null;
	utm?: UtmValues;
}

type BuildContactPayloadResult =
	| { ok: true; body: string; bytes: number; droppedUtm: boolean }
	| { ok: false; reason: 'too_large'; bytes: number };

const encoder = new TextEncoder();

export function utf8ByteLength(text: string): number {
	return encoder.encode(text).length;
}

export function extractUtm(params: URLSearchParams): UtmValues {
	const utm: UtmValues = {};
	for (const key of UTM_KEYS) {
		const value = params.get(key);
		if (value) utm[key] = value;
	}
	return utm;
}

export function formatTemplate(template: string, values: Record<string, string | number>): string {
	return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}

export function buildContactPayload(
	input: ContactPayloadInput,
	maxBytes: number = CONTACT_MAX_BODY_BYTES,
): BuildContactPayloadResult {
	const base: Record<string, unknown> = {
		name: input.name,
		company: input.company,
		mobile: input.mobile,
		email: input.email,
		message: input.message,
		lang: input.lang,
		consent: input.consent,
		turnstile_token: input.turnstileToken,
	};
	if (input.users !== undefined && input.users !== null) {
		base.users = input.users;
	}

	const withUtm: Record<string, unknown> = { ...base };
	let hasUtm = false;
	if (input.utm) {
		for (const key of UTM_KEYS) {
			const value = input.utm[key];
			if (value) {
				withUtm[key] = value.slice(0, UTM_MAX_LENGTH);
				hasUtm = true;
			}
		}
	}

	const jsonWithUtm = JSON.stringify(withUtm);
	const bytesWithUtm = utf8ByteLength(jsonWithUtm);
	if (bytesWithUtm <= maxBytes) {
		return { ok: true, body: jsonWithUtm, bytes: bytesWithUtm, droppedUtm: false };
	}

	if (hasUtm) {
		const jsonWithoutUtm = JSON.stringify(base);
		const bytesWithoutUtm = utf8ByteLength(jsonWithoutUtm);
		if (bytesWithoutUtm <= maxBytes) {
			return { ok: true, body: jsonWithoutUtm, bytes: bytesWithoutUtm, droppedUtm: true };
		}
		return { ok: false, reason: 'too_large', bytes: bytesWithoutUtm };
	}

	return { ok: false, reason: 'too_large', bytes: bytesWithUtm };
}
