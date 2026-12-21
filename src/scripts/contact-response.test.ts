import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ar } from '../i18n/ar.ts';
import { en } from '../i18n/en.ts';
import {
	extractErrorCode,
	mapContactFailure,
	type ContactFailureField,
	type ContactFailureMessageKey,
} from './contact-response.ts';

const arDict = ar as Record<string, unknown>;
const enDict = en as Record<string, unknown>;

function assertMessageKeyInDictionaries(messageKey: ContactFailureMessageKey): void {
	const dictKey = `contact.error.${messageKey}`;
	for (const [localeName, dict] of [
		['ar', arDict],
		['en', enDict],
	] as const) {
		assert.equal(Object.hasOwn(dict, dictKey), true, `${localeName} is missing ${dictKey}`);
		const value = dict[dictKey];
		assert.equal(typeof value, 'string', `${localeName}.${dictKey} must be a string`);
		assert.ok((value as string).trim().length > 0, `${localeName}.${dictKey} must not be empty`);
	}
}

describe('extractErrorCode', () => {
	it('reads string error, nested error.code, and top-level code', () => {
		assert.equal(extractErrorCode({ error: 'invalid_email' }), 'invalid_email');
		assert.equal(extractErrorCode({ error: { code: 'turnstile_failed' } }), 'turnstile_failed');
		assert.equal(extractErrorCode({ code: 'rate_limited' }), 'rate_limited');
		assert.equal(extractErrorCode(null), '');
		assert.equal(extractErrorCode('invalid'), '');
		assert.equal(extractErrorCode({}), '');
	});
});

describe('mapContactFailure', () => {
	it('maps each known code to its own message with no fallback channel', () => {
		const expected: Record<string, { messageKey: ContactFailureMessageKey; field: ContactFailureField | null }> = {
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

		for (const [code, spec] of Object.entries(expected)) {
			const res = mapContactFailure({ kind: 'http', status: code.includes('rate') || code === 'too_many_requests' ? 429 : 400, code });
			assert.deepEqual(res, {
				messageKey: spec.messageKey,
				field: spec.field,
				showFallback: false,
				logUnexpected: false,
			});
			assertMessageKeyInDictionaries(res.messageKey);
		}
	});

	it('maps HTTP 429 without a known code to rateLimited with no fallback channel', () => {
		const res = mapContactFailure({ kind: 'http', status: 429, code: '' });
		assert.deepEqual(res, {
			messageKey: 'rateLimited',
			field: null,
			showFallback: false,
			logUnexpected: false,
		});
		assertMessageKeyInDictionaries(res.messageKey);
	});

	it('maps 5xx, 403, 413, unavailable, and unknown codes to generic with fallback channel', () => {
		const cases = [
			{ kind: 'http' as const, status: 500, code: '' },
			{ kind: 'http' as const, status: 500, code: 'invalid_email' },
			{ kind: 'http' as const, status: 502, code: 'bad_gateway' },
			{ kind: 'http' as const, status: 503, code: 'unavailable' },
			{ kind: 'http' as const, status: 400, code: 'unavailable' },
			{ kind: 'http' as const, status: 400, code: 'some_new_error' },
			{ kind: 'http' as const, status: 403, code: '' },
			{ kind: 'http' as const, status: 404, code: '' },
			{ kind: 'http' as const, status: 413, code: '' },
			{ kind: 'http' as const, status: 400, code: 'toString' },
		];

		for (const input of cases) {
			const res = mapContactFailure(input);
			assert.deepEqual(res, {
				messageKey: 'generic',
				field: null,
				showFallback: true,
				logUnexpected: true,
			});
			assertMessageKeyInDictionaries(res.messageKey);
		}
	});

	it('maps network failures to network error with fallback channel', () => {
		const res = mapContactFailure({ kind: 'network' });
		assert.deepEqual(res, {
			messageKey: 'network',
			field: null,
			showFallback: true,
			logUnexpected: true,
		});
		assertMessageKeyInDictionaries(res.messageKey);
	});
});

describe('contact-form i18n parity', () => {
	it('defines the exact same set of contact.* keys in Arabic and English', () => {
		const arKeys = Object.keys(ar)
			.filter((key) => key.startsWith('contact.'))
			.sort();
		const enKeys = Object.keys(en)
			.filter((key) => key.startsWith('contact.'))
			.sort();

		assert.ok(arKeys.length > 0);
		assert.deepEqual(arKeys, enKeys);
	});

	it('defines every ContactFailureMessageKey as a non-empty contact.error.* entry in Arabic and English', () => {
		const allMessageKeys: Record<ContactFailureMessageKey, true> = {
			validationFailed: true,
			emailMalformed: true,
			emailPersonal: true,
			mobile: true,
			consent: true,
			turnstileFailed: true,
			turnstile: true,
			rateLimited: true,
			generic: true,
			network: true,
		};

		for (const messageKey of Object.keys(allMessageKeys) as ContactFailureMessageKey[]) {
			assertMessageKeyInDictionaries(messageKey);
		}
	});

	it('uses Latin digits only and non-empty strings for all non-placeholder contact keys', () => {
		const nonLatinDigits = /[\u0660-\u0669\u06f0-\u06f9]/;
		const optionalPlaceholders = new Set([
			'contact.placeholder.email',
			'contact.placeholder.users',
			'contact.placeholder.message',
		]);

		for (const [localeName, dict] of [
			['ar', ar],
			['en', en],
		] as const) {
			for (const [key, value] of Object.entries(dict)) {
				if (!key.startsWith('contact.')) continue;
				assert.equal(typeof value, 'string', `${localeName}.${key}`);
				assert.equal(nonLatinDigits.test(value), false, `${localeName}.${key} must use Latin digits`);
				if (!optionalPlaceholders.has(key)) {
					assert.ok(value.trim().length > 0, `${localeName}.${key} must not be empty`);
				}
			}
		}
	});
});
