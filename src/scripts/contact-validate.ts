// Pure checks for the contact form. No DOM, no storage. Messages are the Arabic wording shown
// under each field.
import { CONTACT_LIMITS } from './contact-limits';

const DIRECTION_MARKS = /[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
const SAUDI_E164 = /^\+9665[0-9]{8}$/;

function toLatinDigits(value: string): string {
	// Arabic-Indic (U+0660..U+0669) and Persian (U+06F0..U+06F9) digits.
	return value
		.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660))
		.replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x6f0));
}

// Providers that sell personal mailboxes. A match is "provider.tld" (or provider.co.xx), so a
// company domain such as mail.example.com or live.example.sa is not caught.
const PERSONAL_PROVIDER =
	/^(?:gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|icloud|aol|yandex|gmx|zoho)\.(?:com|net|[a-z]{2}|(?:com?|net|org)\.[a-z]{2})$/;
// Proton's brands are refused in any top-level domain.
const PROTON = /^(?:proton|protonmail|pm)\.[a-z.]+$/;
const PERSONAL_EXACT = new Set(['me.com', 'mac.com', 'mail.com']);

export function isPersonalMailDomain(domain: string): boolean {
	const d = domain.trim().toLowerCase();
	return PERSONAL_EXACT.has(d) || PERSONAL_PROVIDER.test(d) || PROTON.test(d);
}

export type EmailCheck = 'ok' | 'empty' | 'malformed' | 'personal';
type TextCheck = 'ok' | 'empty' | 'too_long';

export function checkName(raw: string): TextCheck {
	const value = raw.trim();
	if (value.length < CONTACT_LIMITS.name.min) return 'empty';
	if (value.length > CONTACT_LIMITS.name.max) return 'too_long';
	return 'ok';
}

export function checkCompany(raw: string): TextCheck {
	const value = raw.trim();
	if (!value) return 'empty';
	if (value.length > CONTACT_LIMITS.company.max) return 'too_long';
	return 'ok';
}

export function checkMessage(raw: string, prefix = ''): TextCheck {
	const value = raw.trim();
	if (value.length < CONTACT_LIMITS.message.min) return 'empty';
	if ((prefix + value).trim().length > CONTACT_LIMITS.message.max) return 'too_long';
	return 'ok';
}

export function parseUsers(raw: string): number | null {
	const normalized = toLatinDigits(raw.replace(DIRECTION_MARKS, '').trim());
	if (!/^\d+$/.test(normalized)) return null;
	const count = Number(normalized);
	return Number.isSafeInteger(count) && count >= CONTACT_LIMITS.users.min && count <= CONTACT_LIMITS.users.max ? count : null;
}

export function checkEmail(raw: string): EmailCheck {
	const value = raw.trim();
	if (!value) return 'empty';
	if (value.length > CONTACT_LIMITS.email.max || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'malformed';
	return isPersonalMailDomain(value.slice(value.lastIndexOf('@') + 1)) ? 'personal' : 'ok';
}

// Normalises a mobile number to E.164, or returns null if invalid.
// Accepts Saudi mobile numbers (05xxxxxxxx, 5xxxxxxxx, [+|00]966[0]5xxxxxxxx -> +9665xxxxxxxx)
// and other international numbers typed with + or 00 and a country code matching ^\+[1-9][0-9]{7,14}$.
export function toE164(raw: string): string | null {
	const cleaned = toLatinDigits(raw).replace(DIRECTION_MARKS, '').replace(/[\s\-().[\]]/g, '');
	if (!cleaned) return null;

	if (/^05[0-9]{8}$/.test(cleaned)) return `+966${cleaned.slice(1)}`;
	if (/^5[0-9]{8}$/.test(cleaned)) return `+966${cleaned}`;

	let intl = cleaned.startsWith('00') ? `+${cleaned.slice(2)}` : cleaned.startsWith('966') ? `+${cleaned}` : cleaned;
	if (intl.startsWith('+966')) {
		if (intl.startsWith('+9660')) intl = `+966${intl.slice(5)}`;
		return SAUDI_E164.test(intl) ? intl : null;
	}

	return /^\+[1-9][0-9]{7,14}$/.test(intl) ? intl : null;
}

export const MESSAGES = {
	name: 'اكتب اسمك',
	nameTooLong: `الاسم أطول من المسموح. الحد الأقصى ${CONTACT_LIMITS.name.max} حرفًا.`,
	company: 'اكتب اسم شركتك',
	companyTooLong: `اسم الشركة أطول من المسموح. الحد الأقصى ${CONTACT_LIMITS.company.max} حرفًا.`,
	mobile: 'اكتب رقمًا سعوديًا يبدأ بـ 5 أو رقمًا دوليًا مع رمز الدولة (مثل \u2066+971\u2069)',
	emailEmpty: 'اكتب بريد شركتك',
	emailMalformed: 'البريد غير صحيح',
	emailPersonal: 'اكتب بريد شركتك، لا بريدًا شخصيًا',
	users: `اكتب رقمًا صحيحًا بين ${CONTACT_LIMITS.users.min} و${CONTACT_LIMITS.users.max}`,
	message: 'اكتب رسالتك',
	consent: 'وافق على سياسة الخصوصية للمتابعة',
	turnstile: 'أكّد أنك لست برنامجًا آليًا',
} as const;
