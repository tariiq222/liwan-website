// Contact form field limits aligned with the product server's validation rules.
// All string lengths are counted as JavaScript string length (UTF-16 code units) after trim.

export const CONTACT_LIMITS = {
	name: { min: 1, max: 120 },
	company: { max: 200 },
	email: { max: 254 },
	message: { min: 1, max: 2000 },
	users: { min: 1, max: 100000 },
} as const;

// Maximum UTF-8 byte length of the JSON request body accepted by the product endpoint.
export const CONTACT_MAX_BODY_BYTES = 12288;

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
export const UTM_MAX_LENGTH = 200;
