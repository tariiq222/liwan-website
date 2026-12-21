// The contact form: validates in the browser, then posts JSON straight to the product. The site
// stores nothing: no cookies, no local storage, no copy of the message. utm_* parameters of the
// page URL travel with the message.
import { CONTACT_ENDPOINT, SALES_EMAIL } from '../config/site';
import { CONTACT_LIMITS } from './contact-limits';
import { checkCompany, checkEmail, checkMessage, checkName, MESSAGES, parseUsers, toE164 } from './contact-validate';

const ENDPOINT = CONTACT_ENDPOINT;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=liwanTurnstileReady';

// Product error codes -> Arabic. Anything unknown falls back to the generic message.
const ERROR_TEXT: Record<string, string> = {
	validation_failed: 'راجع بياناتك ثم أعد المحاولة.',
	invalid_email: MESSAGES.emailMalformed,
	business_email_required: MESSAGES.emailPersonal,
	invalid_mobile: MESSAGES.mobile,
	consent_required: MESSAGES.consent,
	turnstile_failed: 'تعذّر التحقق الأمني. أعد المحاولة.',
	turnstile_required: MESSAGES.turnstile,
	rate_limited: 'أرسلت عدة رسائل خلال وقت قصير. حاول بعد قليل.',
	too_many_requests: 'أرسلت عدة رسائل خلال وقت قصير. حاول بعد قليل.',
};
const TURNSTILE_LOAD_ERROR = 'تعذّر تحميل التحقق الأمني. أعد تحميل الصفحة.';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const GENERIC_ERROR = 'تعذّر إرسال رسالتك الآن. حاول مرة أخرى بعد قليل.';
const NETWORK_ERROR = 'تعذّر الوصول إلى الخدمة. تأكد من اتصالك وأعد المحاولة.';
const salesEmail = SALES_EMAIL.trim();

declare global {
	interface Window {
		turnstile?: {
			render(el: HTMLElement, options: Record<string, unknown>): string;
			reset(id?: string): void;
		};
		liwanTurnstileReady?: () => void;
	}
}

const form = document.querySelector<HTMLFormElement>('form[data-contact]');
if (form) init(form);

function init(form: HTMLFormElement): void {
	const siteKey = form.dataset.sitekey ?? '';
	const status = form.querySelector<HTMLElement>('[data-status]')!;
	const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
	const widget = form.querySelector<HTMLElement>('[data-turnstile]');
	const success = document.querySelector<HTMLElement>('[data-success]');
	let token = '';
	let widgetId: string | undefined;
	let selectedTopic = '';

	const topicButtons = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-topic]'));
	for (const button of topicButtons) {
		button.addEventListener('click', () => {
			const topic = button.dataset.topic ?? '';
			const next = selectedTopic === topic ? '' : topic;
			selectedTopic = next;
			for (const other of topicButtons) {
				other.setAttribute('aria-pressed', String(next !== '' && (other.dataset.topic ?? '') === next));
			}
			// The topic prefix shares the message limit, so re-check a message that was already flagged.
			if (field('message').getAttribute('aria-invalid') === 'true') validate('message');
		});
	}

	const topicPrefix = () => (selectedTopic ? `[سبب التواصل: ${selectedTopic}]\n` : '');

	const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
	const errorEl = (name: string) => form.querySelector<HTMLElement>(`[data-error="${name}"]`)!;

	function setError(name: string, message: string): void {
		const input = name === 'turnstile' ? null : field(name);
		errorEl(name).textContent = message;
		if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
	}
	function setStatusError(message: string, withFallback = false): void {
		status.replaceChildren(document.createTextNode(message));
		if (withFallback && salesEmail) {
			status.append(document.createTextNode(' أو راسلنا على '));
			const link = document.createElement('a');
			link.href = `mailto:${salesEmail}`;
			link.dir = 'ltr';
			link.textContent = salesEmail;
			status.append(link, document.createTextNode('.'));
		}
		status.dataset.kind = 'error';
	}
	function clearErrors(): void {
		for (const el of form.querySelectorAll<HTMLElement>('[data-error]')) setError(el.dataset.error!, '');
		status.replaceChildren();
		status.dataset.kind = '';
	}

	if (siteKey && widget) {
		window.liwanTurnstileReady = () => {
			widgetId = window.turnstile?.render(widget, {
				sitekey: siteKey,
				language: 'ar',
				theme: 'light',
				callback: (value: string) => {
					token = value;
					setError('turnstile', '');
				},
				'expired-callback': () => (token = ''),
				'error-callback': () => {
					token = '';
					showLoadError();
				},
			});
		};
		const script = document.createElement('script');
		script.src = TURNSTILE_SRC;
		script.onerror = showLoadError;
		script.async = true;
		script.defer = true;
		document.head.append(script);
	}

	function showLoadError(): void {
		setStatusError(TURNSTILE_LOAD_ERROR);
	}

	// Check one field when the visitor leaves it, so errors appear where they are.
	form.addEventListener('focusout', (event) => {
		const target = event.target as HTMLInputElement;
		if (target.name && target.value !== '') validate(target.name);
	});
	form.addEventListener('input', (event) => {
		const target = event.target as HTMLInputElement;
		if (target.name && target.getAttribute('aria-invalid') === 'true') validate(target.name);
	});

	function validate(name: string): boolean {
		let message = '';
		const value = name === 'consent' || name === 'turnstile' ? '' : field(name).value.trim();
		switch (name) {
			case 'name': {
				const result = checkName(value);
				if (result === 'empty') message = MESSAGES.name;
				else if (result === 'too_long') message = MESSAGES.nameTooLong;
				break;
			}
			case 'company': {
				const result = checkCompany(value);
				if (result === 'empty') message = MESSAGES.company;
				else if (result === 'too_long') message = MESSAGES.companyTooLong;
				break;
			}
			case 'mobile':
				if (!toE164(value)) message = MESSAGES.mobile;
				break;
			case 'email': {
				const result = checkEmail(value);
				if (result === 'empty') message = MESSAGES.emailEmpty;
				else if (result === 'malformed') message = MESSAGES.emailMalformed;
				else if (result === 'personal') message = MESSAGES.emailPersonal;
				break;
			}
			case 'users':
				if (value && parseUsers(value) === null) message = MESSAGES.users;
				break;
			case 'message': {
				const prefix = topicPrefix();
				const result = checkMessage(value, prefix);
				if (result === 'empty') message = MESSAGES.message;
				else if (result === 'too_long') {
					message = `الرسالة أطول من المسموح. الحد الأقصى ${CONTACT_LIMITS.message.max - prefix.length} حرفًا.`;
				}
				break;
			}
			case 'consent':
				if (!(field('consent') as HTMLInputElement).checked) message = MESSAGES.consent;
				break;
			case 'turnstile':
				if (!token) message = MESSAGES.turnstile;
				break;
		}
		setError(name, message);
		return !message;
	}

	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		clearErrors();
		const names = ['name', 'company', 'mobile', 'email', 'users', 'message', 'consent', 'turnstile'];
		const results = names.map(validate);
		if (results.includes(false)) {
			const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
			first?.focus();
			return;
		}

		const params = new URLSearchParams(window.location.search);
		const rawMessage = field('message').value.trim();
		const message = `${topicPrefix()}${rawMessage}`;
		const payload: Record<string, unknown> = {
			name: field('name').value.trim(),
			company: field('company').value.trim(),
			mobile: toE164(field('mobile').value),
			email: field('email').value.trim(),
			message,
			lang: 'ar',
			consent: true,
			turnstile_token: token,
		};
		const users = parseUsers(field('users').value);
		if (users !== null) payload.users = users;
		for (const key of UTM_KEYS) {
			const value = params.get(key);
			if (value) payload[key] = value.slice(0, 200);
		}

		submit.disabled = true;
		status.textContent = 'نرسل رسالتك...';
		status.dataset.kind = 'info';
		try {
			const response = await fetch(ENDPOINT, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				signal: AbortSignal.timeout(15000),
				body: JSON.stringify(payload),
			});
			if (response.ok) {
				form.hidden = true;
				if (success) {
					success.hidden = false;
					success.focus();
				}
				return;
			}
			const body = (await response.json().catch(() => null)) as { error?: string | { code?: string }; code?: string } | null;
			const code = typeof body?.error === 'string' ? body.error : (body?.error?.code ?? body?.code ?? '');
			// An unknown refusal (404, 5xx) means the endpoint itself is wrong or down: say so where it can be seen.
			if (!Object.hasOwn(ERROR_TEXT, code) && response.status !== 429) {
				console.error(`[contact] ${ENDPOINT} answered HTTP ${response.status}`, body);
			}
			showFailure(code, response.status);
		} catch (error) {
			console.error(`[contact] ${ENDPOINT} unreachable`, error);
			setStatusError(NETWORK_ERROR, true);
		} finally {
			submit.disabled = false;
			// A Turnstile token is single-use.
			token = '';
			if (widgetId !== undefined) window.turnstile?.reset(widgetId);
		}
	});

	function showFailure(code: string, httpStatus: number): void {
		const fieldFor: Record<string, string> = {
			invalid_email: 'email',
			business_email_required: 'email',
			invalid_mobile: 'mobile',
			consent_required: 'consent',
		};
		const hasErrorText = Object.hasOwn(ERROR_TEXT, code);
		const known = hasErrorText || httpStatus === 429;
		const text = hasErrorText ? ERROR_TEXT[code] : httpStatus === 429 ? ERROR_TEXT.rate_limited : GENERIC_ERROR;
		if (Object.hasOwn(fieldFor, code)) setError(fieldFor[code], text);
		setStatusError(text, !known);
	}

	// Last step: only now may the visitor type. Without a site key the form stays disabled.
	if (siteKey) form.querySelector('fieldset')!.disabled = false;
}
