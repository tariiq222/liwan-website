// Pure mapping from server responses and network failures to contact-form display state.
// No DOM, no import.meta.env, no hardcoded copy.

export type ContactFailureField = 'email' | 'mobile' | 'consent';

export type ContactFailureMessageKey =
	| 'validationFailed'
	| 'emailMalformed'
	| 'emailPersonal'
	| 'mobile'
	| 'consent'
	| 'turnstileFailed'
	| 'turnstile'
	| 'rateLimited'
	| 'generic'
	| 'network';

export interface ContactClientStrings {
	sending: string;
	topicPrefix: string;
	errors: {
		name: string;
		nameTooLong: string;
		company: string;
		companyTooLong: string;
		mobile: string;
		emailEmpty: string;
		emailMalformed: string;
		emailPersonal: string;
		users: string;
		message: string;
		messageTooLong: string;
		payloadTooLarge: string;
		consent: string;
		turnstile: string;
		validationFailed: string;
		turnstileFailed: string;
		turnstileLoad: string;
		rateLimited: string;
		generic: string;
		network: string;
		fallbackPrefix: string;
	};
}

type ContactFailureInput =
	| { kind: 'http'; status: number; code?: string | null }
	| { kind: 'network' };

interface ContactFailureResult {
	messageKey: ContactFailureMessageKey;
	field: ContactFailureField | null;
	showFallback: boolean;
	logUnexpected: boolean;
}

const KNOWN_CODES: Record<string, { messageKey: ContactFailureMessageKey; field: ContactFailureField | null }> = {
	validation_failed: { messageKey: 'validationFailed', field: null },
	invalid_email: { messageKey: 'emailMalformed', field: 'email' },
	business_email_required: { messageKey: 'emailPersonal', field: 'email' },
	invalid_mobile: { messageKey: 'mobile', field: 'mobile' },
	consent_required: { messageKey: 'consent', field: 'consent' },
	turnstile_failed: { messageKey: 'turnstileFailed', field: null },
	turnstile_required: { messageKey: 'turnstile', field: null },
	rate_limited: { messageKey: 'rateLimited', field: null },
	too_many_requests: { messageKey: 'rateLimited', field: null },
};

export function extractErrorCode(body: unknown): string {
	if (!body || typeof body !== 'object') return '';
	const record = body as { error?: unknown; code?: unknown };
	if (typeof record.error === 'string') return record.error;
	if (record.error && typeof record.error === 'object') {
		const nested = (record.error as { code?: unknown }).code;
		if (typeof nested === 'string') return nested;
	}
	if (typeof record.code === 'string') return record.code;
	return '';
}

export function mapContactFailure(input: ContactFailureInput): ContactFailureResult {
	if (input.kind === 'network') {
		return {
			messageKey: 'network',
			field: null,
			showFallback: true,
			logUnexpected: true,
		};
	}

	if (input.status >= 500) {
		return {
			messageKey: 'generic',
			field: null,
			showFallback: true,
			logUnexpected: true,
		};
	}

	const code = (input.code ?? '').trim();
	if (Object.hasOwn(KNOWN_CODES, code)) {
		const known = KNOWN_CODES[code];
		return {
			messageKey: known.messageKey,
			field: known.field,
			showFallback: false,
			logUnexpected: false,
		};
	}

	if (input.status === 429) {
		return {
			messageKey: 'rateLimited',
			field: null,
			showFallback: false,
			logUnexpected: false,
		};
	}

	return {
		messageKey: 'generic',
		field: null,
		showFallback: true,
		logUnexpected: true,
	};
}
