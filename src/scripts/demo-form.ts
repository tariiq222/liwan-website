import { buildStartPayload, campaignPage, DemoError, normalizeCode, postDemo, validateDetails, type DetailsInput } from './demo-client.ts';
import { canResend, canStart, clearProgress, CODE_TTL, createRequestGate, pollDelay, PROGRESS_KEY, PROGRESS_TTL, restoreProgress, saveProgress, type Progress, type ProgressStore } from './demo-flow.ts';
import { postQuote, resolveQuoteConfig } from './demo-quote.ts';
import { demoPresentation } from './demo-presentation.ts';

declare global { interface Window { liwanDemoTurnstileReady?: () => void; turnstile?: { render(el: HTMLElement, options: Record<string, unknown>): string; reset(id?: string): void; }; } }
const roots = [...document.querySelectorAll<HTMLElement>('[data-demo], [data-quote]')];
for (const root of roots) initialize(root);
const expiryNotice = document.querySelector<HTMLElement>('[data-expiry-notice]');
if (expiryNotice) expiryNotice.hidden = new URLSearchParams(location.search).get('request') === 'quote';

function initialize(root: HTMLElement): void {
  const isDemo = root.hasAttribute('data-demo');
  const form = root.querySelector<HTMLFormElement>(isDemo ? '[data-details]' : '[data-quote-form]');
  if (!form) return;
  let strings: Record<string, string>;
  try { strings = JSON.parse(root.dataset.strings ?? '{}'); } catch { return; }
  const text = (key: string) => strings[key] ?? strings.generic;
  const locale = root.dataset.locale === 'en' ? 'en' : 'ar';
  const sitekey = root.dataset.sitekey ?? '';
  const appOrigin = root.dataset.appOrigin ?? '';
  const quoteConfig = resolveQuoteConfig(root.dataset.quoteOrigin ?? '', root.dataset.publishableKey ?? '');
  const configured = Boolean(sitekey && (isDemo ? root.dataset.enabled === 'true' : quoteConfig));
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const fieldset = form.querySelector<HTMLFieldSetElement>('fieldset')!;
  let token = '', pending = false, stage = 'details';
  let widgetId: string | undefined;
  let progress: Progress | null = null;
  let pollTimer: ReturnType<typeof setTimeout> | undefined;
  let retryAt = 0;
  const gate = createRequestGate();
  const storage: ProgressStore = {
    getItem: key => { try { return sessionStorage.getItem(key); } catch { return null; } },
    setItem: (key, value) => { try { sessionStorage.setItem(key, value); } catch { /* In-memory flow works when storage is disabled. */ } },
    removeItem: key => { try { sessionStorage.removeItem(key); } catch { /* No saved request to remove. */ } },
  };
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
  const error = (name: string, message = '') => {
    const element = root.querySelector<HTMLElement>(`[data-error="${name}"]`);
    if (element) element.textContent = message;
    const control = name === 'code' ? root.querySelector<HTMLInputElement>('[name="code"]') : input(name);
    if (control) control.setAttribute('aria-invalid', String(Boolean(message)));
  };
  const announce = (message = '', kind = 'info') => { status.textContent = message; status.dataset.kind = kind; };
  function persist(): void { if (progress) saveProgress(storage, progress); }
  function terminal(next: string): void { progress = null; clearProgress(storage); showStage(next); }
  function showStage(next: string, focus = true): void {
    stage = next;
    root.dataset.stage = next;
    root.querySelectorAll<HTMLElement>('[data-stage]').forEach(element => { element.hidden = element.dataset.stage !== next; });
    announce();
    if (next === 'code' && progress?.stage === 'code') {
      const channel = progress.channel;
      root.querySelector<HTMLElement>('[data-stage="code"]')!.dataset.codeChannel = channel;
      for (const key of ['codeTitle', 'codeLead', 'codeLabel', 'codeHint', 'verify']) {
        const element = root.querySelector<HTMLElement>(`[data-code-copy="${key}"]`);
        if (element) element.textContent = text(channel === 'sms' ? key === 'codeLead' && !progress.sent ? 'sms.codePendingLead' : `sms.${key}` : key);
      }
      if (!progress.sent) announce(text('sms.sendFailed'), 'error');
    }
    if (focus) {
      const visible = root.querySelector<HTMLElement>(`[data-stage="${next}"]`);
      (visible?.querySelector<HTMLElement>('[tabindex="-1"]') ?? visible)?.focus();
    }
    updateButtons();
  }
  function updateButtons(): void {
    const presentation = demoPresentation(stage, pending);
    const quoteShortcut = root.querySelector<HTMLElement>('[data-quote-shortcut]');
    if (quoteShortcut) quoteShortcut.hidden = !presentation.showQuoteShortcut;
    const pendingLoader = root.querySelector<HTMLElement>('[data-pending-loader]');
    if (pendingLoader) pendingLoader.hidden = !presentation.showPendingLoader;
    submit.disabled = !canStart(configured, token, pending);
    const codeSubmit = root.querySelector<HTMLButtonElement>('[data-code] button[type="submit"]');
    if (codeSubmit) codeSubmit.disabled = pending || progress?.stage !== 'code' || !progress.sent;
    const codeInput = root.querySelector<HTMLInputElement>('[name="code"]');
    if (codeInput) codeInput.disabled = pending || progress?.stage !== 'code' || !progress.sent;
    const resend = root.querySelector<HTMLButtonElement>('[data-resend]');
    const countdown = root.querySelector<HTMLElement>('[data-resend-countdown]');
    if (resend && countdown && progress?.stage === 'code') {
      const seconds = Math.max(0, Math.ceil((progress.resend_at - Date.now()) / 1000));
      resend.disabled = !canResend(Date.now(), progress.resend_at, pending);
      countdown.textContent = seconds > 0 ? text('resendWait').replace('{seconds}', String(seconds)) : '';
    }
    root.querySelectorAll<HTMLButtonElement>('[data-restart]').forEach(button => { button.disabled = pending; });
    const retry = root.querySelector<HTMLButtonElement>('[data-retry-status]');
    if (retry) retry.disabled = pending || Date.now() < retryAt;
  }
  function displayFailure(caught: unknown): void {
    const code = caught instanceof DemoError ? caught.code : 'network';
    if (code === 'invalid_code') { announce(); error('code', text('invalidCode')); root.querySelector<HTMLInputElement>('[name="code"]')?.focus(); return; }
    if (code === 'invalid_handoff' || code === 'not_found') { if (stage !== 'details') { terminal('expired'); return; } }
    const field = caught instanceof DemoError ? caught.field : undefined;
    if (code === 'invalid_email' || code === 'business_email_required' || field === 'email') error('email', text('field.email'));
    else if (code === 'invalid_mobile' || field === 'phone' || field === 'mobile') error('mobile', text('field.mobile'));
    else if (field && ['name', 'company', 'message'].includes(field)) error(field, text(`field.${field}`));
    else if (code.startsWith('turnstile') || field === 'human_check') error('turnstile_token', text('turnstileFailed'));
    announce(text(code === 'rate_limited' ? 'rateLimited' : code === 'network' ? 'network' : 'generic'), 'error');
  }
  function resetHumanCheck(): void { token = ''; window.turnstile?.reset(widgetId); updateButtons(); }
  async function run(work: () => Promise<void>, loading: string): Promise<void> {
    await gate(async () => {
      pending = true; updateButtons(); announce(text(loading));
      try { await work(); }
      catch (caught) { displayFailure(caught); }
      finally { pending = false; updateButtons(); }
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!canStart(configured, token, pending)) return;
    root.querySelectorAll<HTMLElement>('[data-error]').forEach(element => error(element.dataset.error!, ''));
    const details: DetailsInput = { name: input('name').value, company: input('company').value, email: input('email').value, mobile: input('mobile').value, lang: locale, turnstile_token: token };
    const validated = validateDetails(details);
    if (!validated.ok) {
      for (const field of validated.fields) error(field, text(`field.${field}`));
      announce(text('checkFields'), 'error');
      input(validated.fields[0])?.focus(); return;
    }
    const message = !isDemo ? input('message').value.trim() : '';
    if (message.length > 2000 || /(?![\n\r\t])\p{Cc}|\p{Cs}/u.test(message)) { error('message', text('field.message')); input('message').focus(); return; }
    void run(async () => {
      try {
        if (isDemo) {
          const body = buildStartPayload(validated.data, location.href);
          if (!body) { announce(text('tooLarge'), 'error'); return; }
          const result = await postDemo(appOrigin, 'start', JSON.parse(body), AbortSignal.timeout(35000));
          progress = { version: 2, stage: 'code', channel: 'email', sent: true, challenge_id: result.challenge_id, resend_at: Date.now() + result.resend_after_seconds * 1000, expires_at: Date.now() + CODE_TTL };
          persist(); form.reset(); showStage('code'); root.querySelector<HTMLInputElement>('[name="code"]')?.focus();
        } else {
          const page = campaignPage(location.href);
          await postQuote(quoteConfig, { name: validated.data.name, company: validated.data.company, email: validated.data.email, phone: validated.data.mobile, ...(message ? { message } : {}), human_check_token: token, ...(page ? { page_url: page } : {}) }, AbortSignal.timeout(20000));
          form.reset(); root.querySelector<HTMLElement>('[data-quote-content]')!.hidden = true;
          const success = root.querySelector<HTMLElement>('[data-quote-success]')!; success.hidden = false; success.focus(); announce();
        }
      } finally { resetHumanCheck(); }
    }, 'sending');
  });
  root.querySelector<HTMLFormElement>('[data-code]')?.addEventListener('submit', event => {
    event.preventDefault();
    if (pending || progress?.stage !== 'code' || !progress.sent) return;
    if (progress.expires_at <= Date.now()) { terminal('expired'); return; }
    const codeInput = root.querySelector<HTMLInputElement>('[name="code"]')!;
    const code = normalizeCode(codeInput.value);
    error('code');
    if (!code) { error('code', text('field.code')); codeInput.focus(); return; }
    const current = progress;
    const { challenge_id, channel } = current;
    void run(async () => {
      const answer = await postDemo(appOrigin, 'verify', { challenge_id, channel, code }, AbortSignal.timeout(35000));
      if (progress !== current) return;
      codeInput.value = '';
      if (answer.outcome === 'sms_required') {
        progress = { version: 2, stage: 'code', channel: 'sms', sent: answer.sent, challenge_id: answer.challenge_id, resend_at: Date.now() + answer.resend_after_seconds * 1000, expires_at: Date.now() + CODE_TTL };
        persist(); showStage('code');
        if (answer.sent) codeInput.focus();
      } else if (answer.outcome === 'preparing' && channel === 'sms') {
        progress = { version: 2, stage: 'preparing', session_id: answer.session_id, status_secret: answer.status_secret, next_poll_at: Date.now() + 5000, expires_at: Date.now() + PROGRESS_TTL };
        persist(); showStage('preparing'); schedulePoll();
      } else terminal(answer.outcome);
    }, 'verifying');
  });
  root.querySelector<HTMLButtonElement>('[data-resend]')?.addEventListener('click', () => {
    if (progress?.stage !== 'code' || !canResend(Date.now(), progress.resend_at, pending)) return;
    if (progress.expires_at <= Date.now()) { terminal('expired'); return; }
    const current = progress;
    const { challenge_id, channel } = current;
    void run(async () => {
      const answer = await postDemo(appOrigin, 'resend', { challenge_id, channel }, AbortSignal.timeout(35000));
      if (progress !== current) return;
      progress = { version: 2, stage: 'code', channel, sent: true, challenge_id: answer.challenge_id, resend_at: Date.now() + answer.resend_after_seconds * 1000, expires_at: Date.now() + CODE_TTL };
      persist(); showStage('code', false); error('code');
      root.querySelector<HTMLInputElement>('[name="code"]')!.value = '';
      announce(text(channel === 'sms' ? 'sms.resent' : 'resent'));
    }, 'sending');
  });
  root.querySelectorAll<HTMLButtonElement>('[data-restart]').forEach(button => button.addEventListener('click', () => {
    if (pending) return;
    clearTimeout(pollTimer); progress = null; clearProgress(storage); form.reset();
    root.querySelector<HTMLFormElement>('[data-code]')?.reset(); error('code');
    root.querySelector<HTMLElement>('[data-stage="code"]')?.removeAttribute('data-code-channel');
    resetHumanCheck(); showStage('details');
  }));
  function schedulePoll(): void {
    clearTimeout(pollTimer);
    if (progress?.stage !== 'preparing') return;
    // A refresh always waits a full interval; an old screen never creates another reservation.
    const delay = Math.max(5000, pollDelay(Date.now(), progress.next_poll_at - 5000));
    pollTimer = setTimeout(() => void checkStatus(), delay);
  }
  async function checkStatus(): Promise<void> {
    if (progress?.stage !== 'preparing' || pending || Date.now() < retryAt) return;
    if (progress.expires_at <= Date.now()) { terminal('expired'); return; }
    const request = { session_id: progress.session_id, status_secret: progress.status_secret };
    retryAt = Date.now() + 5000; progress.next_poll_at = retryAt; persist();
    const retry = root.querySelector<HTMLButtonElement>('[data-retry-status]')!;
    retry.hidden = true;
    await run(async () => {
      try {
        const answer = await postDemo(appOrigin, 'status', request, AbortSignal.timeout(20000));
        announce();
        if (answer.status === 'ready') {
          clearProgress(storage); progress = null;
          const enter = root.querySelector<HTMLAnchorElement>('[data-entry]')!;
          enter.href = answer.enter_url; enter.hidden = false;
          announce(text('ready')); location.assign(answer.enter_url);
        } else if (answer.status === 'preparing') schedulePoll();
        else terminal(answer.status);
      } catch (caught) { retry.hidden = false; throw caught; }
    }, 'preparing');
  }
  root.querySelector<HTMLButtonElement>('[data-retry-status]')?.addEventListener('click', () => { void checkStatus(); });
  const onTick = () => {
    updateButtons();
    if (progress?.stage === 'code' && progress.expires_at <= Date.now()) { terminal('expired'); announce(text('codeExpired'), 'error'); }
  };
  let tick = setInterval(onTick, 1000);
  window.addEventListener('pagehide', () => { clearTimeout(pollTimer); clearInterval(tick); });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    clearInterval(tick); tick = setInterval(onTick, 1000);
    if (progress && progress.expires_at <= Date.now()) terminal('expired');
    else if (progress?.stage === 'preparing') schedulePoll();
    if (stage === 'details') resetHumanCheck();
    updateButtons();
  });
  if (isDemo && configured) {
    const previous = storage.getItem(PROGRESS_KEY);
    progress = restoreProgress(storage, Date.now());
    if (progress) { showStage(progress.stage, false); announce(text(progress.stage === 'code' && !progress.sent ? 'sms.sendFailed' : 'resume'), progress.stage === 'code' && !progress.sent ? 'error' : 'info'); if (progress.stage === 'preparing') schedulePoll(); }
    else if (previous) { showStage('expired', false); announce(text('codeExpired'), 'error'); }
  }
  if (!configured) return;
  const widget = root.querySelector<HTMLElement>('[data-turnstile]')!;
  let loaded = false;
  const loadError = () => { token = ''; announce(text('turnstileLoad'), 'error'); updateButtons(); };
  const timer = setTimeout(() => { if (!loaded) loadError(); }, 15000);
  window.liwanDemoTurnstileReady = () => {
    if (!window.turnstile) { loadError(); return; }
    try {
      widgetId = window.turnstile.render(widget, {
        sitekey, language: locale, theme: 'light',
        callback: (value: string) => { loaded = true; clearTimeout(timer); token = value; fieldset.disabled = false; error('turnstile_token'); updateButtons(); },
        'expired-callback': () => { token = ''; updateButtons(); },
        'error-callback': loadError,
      });
    } catch { loadError(); }
  };
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=liwanDemoTurnstileReady';
  script.async = true; script.defer = true; script.onerror = loadError; document.head.append(script);
}
