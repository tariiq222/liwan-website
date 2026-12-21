import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CONTACT_MAX_BODY_BYTES, UTM_KEYS, UTM_MAX_LENGTH } from './contact-limits.ts';
import {
	buildContactPayload,
	extractUtm,
	formatTemplate,
	utf8ByteLength,
	type ContactPayloadInput,
} from './contact-payload.ts';

function sampleInput(overrides: Partial<ContactPayloadInput> = {}): ContactPayloadInput {
	return {
		name: 'Sara',
		company: 'Acme Co',
		mobile: '+966512345678',
		email: 'sara@acme.co',
		message: 'We need a demo for our sales and finance teams.',
		lang: 'en',
		consent: true,
		turnstileToken: 'token-123',
		users: 25,
		...overrides,
	};
}

describe('buildContactPayload request-size guard', () => {
	it('keeps payload unchanged when under the cap, including utm fields', () => {
		const res = buildContactPayload(
			sampleInput({
				utm: {
					utm_source: 'linkedin',
					utm_campaign: 'q4',
				},
			}),
		);
		if (!res.ok) assert.fail('Expected payload under cap to succeed');
		assert.equal(res.droppedUtm, false);
		assert.equal(res.bytes, utf8ByteLength(res.body));
		assert.ok(res.bytes <= CONTACT_MAX_BODY_BYTES);

		const parsed = JSON.parse(res.body) as Record<string, unknown>;
		assert.equal(parsed.name, 'Sara');
		assert.equal(parsed.users, 25);
		assert.equal(parsed.utm_source, 'linkedin');
		assert.equal(parsed.utm_campaign, 'q4');
		assert.equal(parsed.turnstile_token, 'token-123');
	});

	it('accepts a payload exactly at the 12288-byte cap and rejects 1 byte over', () => {
		const emptyMsg = buildContactPayload(sampleInput({ message: '', users: null }));
		if (!emptyMsg.ok) assert.fail('Expected base payload to succeed');
		const fillerLength = CONTACT_MAX_BODY_BYTES - emptyMsg.bytes;

		const atCap = buildContactPayload(sampleInput({ message: 'a'.repeat(fillerLength), users: null }));
		if (!atCap.ok) assert.fail('Expected payload at exact cap to succeed');
		assert.equal(atCap.bytes, CONTACT_MAX_BODY_BYTES);
		assert.equal(utf8ByteLength(atCap.body), CONTACT_MAX_BODY_BYTES);

		const overCap = buildContactPayload(sampleInput({ message: 'a'.repeat(fillerLength + 1), users: null }));
		if (overCap.ok) assert.fail('Expected payload 1 byte over cap to fail');
		assert.equal(overCap.reason, 'too_large');
		assert.equal(overCap.bytes, CONTACT_MAX_BODY_BYTES + 1);
	});

	it('drops utm fields when over the cap with UTM values and succeeds when the remainder fits', () => {
		const threeByteChar = '中'; // 1 UTF-16 unit, 3 UTF-8 bytes
		const longUtm = threeByteChar.repeat(UTM_MAX_LENGTH);
		const res = buildContactPayload(
			sampleInput({
				name: threeByteChar.repeat(120),
				company: threeByteChar.repeat(200),
				message: threeByteChar.repeat(2000),
				turnstileToken: 't'.repeat(2500),
				utm: {
					utm_source: longUtm,
					utm_medium: longUtm,
					utm_campaign: longUtm,
					utm_term: longUtm,
					utm_content: longUtm,
				},
			}),
		);
		if (!res.ok) assert.fail('Expected payload to succeed after dropping UTM fields');
		assert.equal(res.droppedUtm, true);
		assert.equal(res.bytes, utf8ByteLength(res.body));
		assert.ok(res.bytes <= CONTACT_MAX_BODY_BYTES);

		const parsed = JSON.parse(res.body) as Record<string, unknown>;
		for (const key of UTM_KEYS) {
			assert.equal(Object.hasOwn(parsed, key), false, `${key} should be dropped`);
		}
		assert.equal(parsed.message, threeByteChar.repeat(2000));
	});

	it('reports too_large when over the cap even without UTM fields', () => {
		const threeByteChar = '中';
		const res = buildContactPayload(
			sampleInput({
				name: threeByteChar.repeat(120),
				company: threeByteChar.repeat(200),
				message: threeByteChar.repeat(2000),
				turnstileToken: 't'.repeat(6000),
			}),
		);
		if (res.ok) assert.fail('Expected payload over cap without UTM to fail');
		assert.equal(res.reason, 'too_large');
		assert.ok(res.bytes > CONTACT_MAX_BODY_BYTES);
	});

	it('reports too_large when dropping UTM fields is still over the cap', () => {
		const threeByteChar = '中';
		const res = buildContactPayload(
			sampleInput({
				message: threeByteChar.repeat(2000),
				turnstileToken: 't'.repeat(6500),
				utm: { utm_source: 'search' },
			}),
		);
		if (res.ok) assert.fail('Expected payload still over cap after dropping UTM to fail');
		assert.equal(res.reason, 'too_large');
		assert.ok(res.bytes > CONTACT_MAX_BODY_BYTES);
	});

	it('truncates UTM values to 200 characters and omits users when null', () => {
		const res = buildContactPayload(
			sampleInput({
				users: null,
				utm: { utm_source: 'x'.repeat(250) },
			}),
		);
		if (!res.ok) assert.fail('Expected payload to succeed');
		const parsed = JSON.parse(res.body) as Record<string, unknown>;
		assert.equal(Object.hasOwn(parsed, 'users'), false);
		assert.equal(parsed.utm_source, 'x'.repeat(UTM_MAX_LENGTH));
	});

	it('produces valid JSON with matching byte length when UTM truncation splits a surrogate pair', () => {
		const value = `${'a'.repeat(UTM_MAX_LENGTH - 1)}\u{1F600}`;
		assert.equal(value.length, UTM_MAX_LENGTH + 1);

		const res = buildContactPayload(
			sampleInput({
				utm: { utm_campaign: value },
			}),
		);
		if (!res.ok) assert.fail('Expected payload to succeed');
		assert.equal(res.bytes, new TextEncoder().encode(res.body).length);

		const parsed = JSON.parse(res.body) as Record<string, unknown>;
		assert.equal(typeof parsed.utm_campaign, 'string');
		assert.ok((parsed.utm_campaign as string).length <= UTM_MAX_LENGTH);
	});
});

describe('extractUtm and formatTemplate', () => {
	it('extracts only known non-empty utm_* query params', () => {
		const params = new URLSearchParams('utm_source=google&utm_medium=&utm_campaign=launch&other=ignored');
		assert.deepEqual(extractUtm(params), {
			utm_source: 'google',
			utm_campaign: 'launch',
		});
	});

	it('interpolates named template placeholders', () => {
		assert.equal(formatTemplate('Limit {min} to {max}.', { min: 1, max: 100000 }), 'Limit 1 to 100000.');
		assert.equal(formatTemplate('[Topic: {topic}]\n', { topic: 'Demo' }), '[Topic: Demo]\n');
	});
});
