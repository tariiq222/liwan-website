// The contact form: validates in the browser, enforces the request-size cap, and posts JSON
// straight to the product. The site stores nothing: no cookies, no local storage, no copy of the
// message. utm_* parameters of the page URL travel with the message when they fit within the cap.
import { CONTACT_ENDPOINT, SALES_EMAIL } from '../config/site';
import { CONTACT_LIMITS } from './contact-limits.ts';
import { buildContactPayload, extractUtm, formatTemplate, type ContactLocale } from './contact-payload.ts';
import { extractErrorCode, mapContactFailure, type ContactClientStrings } from './contact-response.ts';
import { checkCompany, checkEmail, checkMessage, checkName, parseUsers, toE164 } from './contact-validate.ts';

const ENDPOINT = CONTACT_ENDPOINT;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=liwanTurnstileReady';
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
	const rawStrings = form.dataset.strings;
	if (!rawStrings) return;
	let strings: ContactClientStrings;
	try {
		strings = JSON.parse(rawStrings) as ContactClientStrings;
	} catch {
		return;
	}
	const locale: ContactLocale = form.dataset.locale === 'en' ? 'en' : 'ar';

	const siteKey = form.dataset.sitekey ?? '';
	const status = form.querySelector<HTMLElement>('[data-status]')!;
	const pendingLoader = form.querySelector<HTMLElement>('[data-pending-loader]')!;
	const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
	const widget = form.querySelector<HTMLElement>('[data-turnstile]');
	const success =
		form.parentElement?.querySelector<HTMLElement>('[data-success]') ?? document.querySelector<HTMLElement>('[data-success]');
	let token = '';
	let widgetId: string | undefined;
	let selectedTopic = '';

	const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
	const errorEl = (name: string) => form.querySelector<HTMLElement>(`[data-error="${name}"]`)!;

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

	const topicPrefix = () => (selectedTopic ? formatTemplate(strings.topicPrefix, { topic: selectedTopic }) : '');

	function setError(name: string, message: string): void {
		const input = name === 'turnstile' ? null : field(name);
		errorEl(name).textContent = message;
		if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
	}

	function setStatusError(message: string, withFallback = false): void {
		status.replaceChildren(document.createTextNode(message));
		if (withFallback && salesEmail) {
			status.append(document.createTextNode(` ${strings.errors.fallbackPrefix} `));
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

	function showLoadError(): void {
		setStatusError(strings.errors.turnstileLoad);
	}

	if (siteKey && widget) {
		window.liwanTurnstileReady = () => {
			widgetId = window.turnstile?.render(widget, {
				sitekey: siteKey,
				language: locale,
				theme: 'light',
				callback: (value: string) => {
					token = value;
					setError('turnstile', '');
				},
				'expired-callback': () => {
					token = '';
				},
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

	// Check one field when the visitor leaves it, so errors appear where they are.
	form.addEventListener('focusout', (event) => {
		const target = event.target as HTMLInputElement;
		if (target.name && target.value !== '') validate(target.name);
	});
	form.addEventListener('input', (event) => {
		const target = event.target as HTMLInputElement;
		if (target.name && target.getAttribute('aria-invalid') === 'true') validate(target.name);
	});

	function validateMobile(): string | null {
		const normalized = toE164(field('mobile').value);
		setError('mobile', normalized ? '' : strings.errors.mobile);
		return normalized;
	}

	function validate(name: string): boolean {
		if (name === 'mobile') return validateMobile() !== null;
		let message = '';
		const value = name === 'consent' || name === 'turnstile' ? '' : field(name).value.trim();
		switch (name) {
			case 'name': {
				const result = checkName(value);
				if (result === 'empty') message = strings.errors.name;
				else if (result === 'too_long') {
					message = formatTemplate(strings.errors.nameTooLong, { max: CONTACT_LIMITS.name.max });
				}
				break;
			}
			case 'company': {
				const result = checkCompany(value);
				if (result === 'empty') message = strings.errors.company;
				else if (result === 'too_long') {
					message = formatTemplate(strings.errors.companyTooLong, { max: CONTACT_LIMITS.company.max });
				}
				break;
			}
			case 'email': {
				const result = checkEmail(value);
				if (result === 'empty') message = strings.errors.emailEmpty;
				else if (result === 'malformed') message = strings.errors.emailMalformed;
				else if (result === 'personal') message = strings.errors.emailPersonal;
				break;
			}
			case 'users':
				if (value && parseUsers(value) === null) {
					message = formatTemplate(strings.errors.users, {
						min: CONTACT_LIMITS.users.min,
						max: CONTACT_LIMITS.users.max,
					});
				}
				break;
			case 'message': {
				const prefix = topicPrefix();
				const result = checkMessage(value, prefix);
				if (result === 'empty') message = strings.errors.message;
				else if (result === 'too_long') {
					message = formatTemplate(strings.errors.messageTooLong, {
						max: CONTACT_LIMITS.message.max - prefix.length,
					});
				}
				break;
			}
			case 'consent':
				if (!(field('consent') as HTMLInputElement).checked) message = strings.errors.consent;
				break;
			case 'turnstile':
				if (!token) message = strings.errors.turnstile;
				break;
		}
		setError(name, message);
		return !message;
	}

	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		clearErrors();
		const mobile = validateMobile();
		const names = ['name', 'company', 'email', 'users', 'message', 'consent', 'turnstile'];
		const results = names.map(validate);
		if (results.includes(false) || !mobile) {
			const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
			first?.focus();
			return;
		}

		const params = new URLSearchParams(window.location.search);
		const rawMessage = field('message').value.trim();
		const message = `${topicPrefix()}${rawMessage}`;
		const built = buildContactPayload({
			name: field('name').value.trim(),
			company: field('company').value.trim(),
			mobile,
			email: field('email').value.trim(),
			message,
			lang: locale,
			consent: true,
			turnstileToken: token,
			users: parseUsers(field('users').value),
			utm: extractUtm(params),
		});
		if (!built.ok) {
			setError('message', strings.errors.payloadTooLarge);
			field('message').focus();
			return;
		}

		submit.disabled = true;
		pendingLoader.hidden = false;
		status.textContent = strings.sending;
		status.dataset.kind = 'info';
		try {
			const response = await fetch(ENDPOINT, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				signal: AbortSignal.timeout(15000),
				body: built.body,
			});
			if (response.ok) {
				form.hidden = true;
				if (success) {
					success.hidden = false;
					success.focus();
				}
				return;
			}
			const body: unknown = await response.json().catch(() => null);
			const code = extractErrorCode(body);
			const failure = mapContactFailure({ kind: 'http', status: response.status, code });
			// An unknown refusal (404, 5xx, unavailable) means the endpoint itself is wrong or down.
			if (failure.logUnexpected) {
				console.error(`[contact] ${ENDPOINT} answered HTTP ${response.status}`, body);
			}
			const text = strings.errors[failure.messageKey];
			if (failure.field) setError(failure.field, text);
			setStatusError(text, failure.showFallback);
		} catch (error) {
			console.error(`[contact] ${ENDPOINT} unreachable`, error);
			const failure = mapContactFailure({ kind: 'network' });
			setStatusError(strings.errors[failure.messageKey], failure.showFallback);
		} finally {
			pendingLoader.hidden = true;
			submit.disabled = false;
			// A Turnstile token is single-use.
			token = '';
			if (widgetId !== undefined) window.turnstile?.reset(widgetId);
		}
	});

	// Last step: only now may the visitor type. Without a site key the form stays disabled.
	if (siteKey) form.querySelector('fieldset')!.disabled = false;
}
