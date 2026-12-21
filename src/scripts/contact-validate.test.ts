import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CONTACT_LIMITS } from './contact-limits.ts';
import { checkCompany, checkEmail, checkMessage, checkName, parseUsers, toE164 } from './contact-validate.ts';

describe('toE164 mobile normalisation', () => {
	it('normalises Saudi mobile formats to +9665xxxxxxxx', () => {
		assert.equal(toE164('+966 0512345678'), '+966512345678');
		assert.equal(toE164('009660512345678'), '+966512345678');
		assert.equal(toE164('0512345678'), '+966512345678');
		assert.equal(toE164('512345678'), '+966512345678');
		assert.equal(toE164('966512345678'), '+966512345678');
		assert.equal(toE164('+966512345678'), '+966512345678');
		assert.equal(toE164('(050) 123-4567'), '+966501234567');
	});

	it('normalises Arabic-Indic digits, Persian digits, and bidi marks', () => {
		assert.equal(toE164('٠٥١٢٣٤٥٦٧٨'), '+966512345678');
		assert.equal(toE164('+٩٦٦ ٠٥١٢٣٤٥٦٧٨'), '+966512345678');
		assert.equal(toE164('۰۵۱۲۳۴۵۶۷۸'), '+966512345678');
		assert.equal(toE164('+۹۶۶ ۵۱۲۳۴۵۶۷۸'), '+966512345678');
		assert.equal(toE164('+966512345678\u200f'), '+966512345678');
		assert.equal(toE164('0512345678\u200f'), '+966512345678');
	});

	it('normalises international numbers with + or 00 prefix', () => {
		assert.equal(toE164('+971501234567'), '+971501234567');
		assert.equal(toE164('00971501234567'), '+971501234567');
	});

	it('refuses invalid or empty numbers', () => {
		assert.equal(toE164('+96651234567'), null);
		assert.equal(toE164('12345'), null);
		assert.equal(toE164('0712345678'), null);
		assert.equal(toE164(''), null);
		assert.equal(toE164('   '), null);
	});
});

describe('checkEmail', () => {
	it('refuses empty addresses', () => {
		assert.equal(checkEmail(''), 'empty');
		assert.equal(checkEmail('   '), 'empty');
	});

	it('refuses malformed addresses and addresses over 254 characters', () => {
		assert.equal(checkEmail('not-an-email'), 'malformed');
		assert.equal(checkEmail('user@domain'), 'malformed');
		assert.equal(checkEmail('user@domain.c'), 'malformed');
		assert.equal(checkEmail('user name@company.com'), 'malformed');
		assert.equal(checkEmail('@company.com'), 'malformed');
		assert.equal(checkEmail('user@'), 'malformed');

		const domain = '@company.com';
		const atLimit = `${'a'.repeat(CONTACT_LIMITS.email.max - domain.length)}${domain}`;
		const overLimit = `${'a'.repeat(CONTACT_LIMITS.email.max - domain.length + 1)}${domain}`;
		assert.equal(atLimit.length, 254);
		assert.equal(overLimit.length, 255);
		assert.equal(checkEmail(atLimit), 'ok');
		assert.equal(checkEmail(overLimit), 'malformed');
	});

	it('refuses personal mailbox domains', () => {
		const personal = [
			'person@gmail.com',
			'person@GMAIL.COM',
			'person@googlemail.com',
			'person@outlook.com',
			'person@outlook.sa',
			'person@hotmail.com',
			'person@hotmail.co.uk',
			'person@live.com',
			'person@yahoo.com',
			'person@icloud.com',
			'person@me.com',
			'person@mac.com',
			'person@mail.com',
			'person@proton.me',
			'person@protonmail.com',
			'person@zoho.com',
		];
		for (const address of personal) {
			assert.equal(checkEmail(address), 'personal', address);
		}
	});

	it('accepts company domains', () => {
		assert.equal(checkEmail('sara@company.sa'), 'ok');
		assert.equal(checkEmail('ops@mail.example.com'), 'ok');
		assert.equal(checkEmail('team@live.example.sa'), 'ok');
		assert.equal(checkEmail('info@acme.co'), 'ok');
	});
});

describe('text and user-count limits at boundaries', () => {
	it('checks name at 0, 120, and 121 characters', () => {
		assert.equal(checkName(''), 'empty');
		assert.equal(checkName('   '), 'empty');
		assert.equal(checkName('a'.repeat(120)), 'ok');
		assert.equal(checkName(` ${'a'.repeat(120)} `), 'ok');
		assert.equal(checkName('a'.repeat(121)), 'too_long');
	});

	it('checks company at 0, 200, and 201 characters', () => {
		assert.equal(checkCompany(''), 'empty');
		assert.equal(checkCompany('   '), 'empty');
		assert.equal(checkCompany('a'.repeat(200)), 'ok');
		assert.equal(checkCompany('a'.repeat(201)), 'too_long');
	});

	it('checks message at 2000 and 2001 characters with and without topic prefix', () => {
		assert.equal(checkMessage(''), 'empty');
		assert.equal(checkMessage('   ', '[Reason for contact: Tailored product demo]\n'), 'empty');
		assert.equal(checkMessage('a'.repeat(2000)), 'ok');
		assert.equal(checkMessage('a'.repeat(2001)), 'too_long');

		const arPrefix = '[سبب التواصل: عرض مخصّص للنظام]\n';
		assert.equal(checkMessage('a'.repeat(2000 - arPrefix.length), arPrefix), 'ok');
		assert.equal(checkMessage('a'.repeat(2000 - arPrefix.length + 1), arPrefix), 'too_long');

		const enPrefix = '[Reason for contact: Tailored product demo]\n';
		assert.equal(checkMessage('a'.repeat(2000 - enPrefix.length), enPrefix), 'ok');
		assert.equal(checkMessage('a'.repeat(2000 - enPrefix.length + 1), enPrefix), 'too_long');
	});

	it('parses user count boundaries and rejects out-of-range or non-numeric input', () => {
		assert.equal(parseUsers('1'), 1);
		assert.equal(parseUsers('100000'), 100000);
		assert.equal(parseUsers('٢٥'), 25);
		assert.equal(parseUsers('۲۵\u200f'), 25);
		assert.equal(parseUsers('0'), null);
		assert.equal(parseUsers('100001'), null);
		assert.equal(parseUsers('-5'), null);
		assert.equal(parseUsers('12.5'), null);
		assert.equal(parseUsers('abc'), null);
		assert.equal(parseUsers(''), null);
	});
});
