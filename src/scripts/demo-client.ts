// Browser copy of the public demo contract. No product imports or server credentials.
import { z } from 'zod';
import { checkEmail, toE164 } from './contact-validate.ts';
import { UTM_KEYS, UTM_MAX_LENGTH } from './contact-limits.ts';

const line = z.string().refine(value => !/[\p{Cc}\p{Cs}\u2028\u2029\u202a-\u202e\u2066-\u2069]/u.test(value));
const display = line.trim().min(1).max(120);
const uuid = z.uuid();
const secret = z.string().regex(/^[A-Za-z0-9_-]{43}$/);
export const detailsSchema = z.strictObject({
  name: display, company: display,
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  mobile: z.string().max(40).transform(toE164).pipe(z.string().regex(/^\+[1-9][0-9]{7,14}$/)),
  lang: z.enum(['ar', 'en']), turnstile_token: z.string().min(1).max(2048),
});
export type DemoDetails = z.infer<typeof detailsSchema>;
export type DetailsInput = z.input<typeof detailsSchema>;
export type DetailsField = 'name' | 'company' | 'email' | 'mobile' | 'turnstile_token';
export function validateDetails(input: DetailsInput): { ok: true; data: DemoDetails } | { ok: false; fields: DetailsField[] } {
  const result = detailsSchema.safeParse(input);
  const fields = result.success ? [] : result.error.issues.map(issue => issue.path[0] as DetailsField);
  if (checkEmail(input.email) === 'personal') fields.push('email');
  return result.success && fields.length === 0 ? { ok: true, data: result.data } : { ok: false, fields: [...new Set(fields)] };
}

export function normalizeCode(raw: string): string | null {
  const value = raw.trim().replace(/[\u0660-\u0669\u06f0-\u06f9]/g, digit => String(digit.charCodeAt(0) - (digit.charCodeAt(0) >= 0x6f0 ? 0x6f0 : 0x660)));
  return /^[0-9]{6}$/.test(value) ? value : null;
}
const startSchema = detailsSchema.extend({ page_url: line.pipe(z.url().max(2048).refine(value => value.startsWith('https://'))).optional() });
const challengeSchema = z.strictObject({ challenge_id: uuid, resend_after_seconds: z.number().int().positive() });
const channelSchema = z.enum(['email', 'sms']);
const verifyAnswer = z.discriminatedUnion('outcome', [
  z.strictObject({ outcome: z.literal('sms_required'), challenge_id: uuid, resend_after_seconds: z.number().int().positive(), sent: z.boolean() }),
  z.strictObject({ outcome: z.literal('preparing'), session_id: uuid, status_secret: secret }),
  z.strictObject({ outcome: z.literal('cooldown') }), z.strictObject({ outcome: z.literal('busy') }),
]);
const statusAnswer = z.discriminatedUnion('status', [
  z.strictObject({ status: z.literal('ready'), enter_url: z.url() }),
  z.strictObject({ status: z.enum(['preparing', 'failed', 'expired']) }),
]);
const requestSchemas = {
  start: startSchema,
  resend: z.strictObject({ challenge_id: uuid, channel: channelSchema }),
  verify: z.strictObject({ challenge_id: uuid, channel: channelSchema, code: z.string().max(20).transform(normalizeCode).pipe(z.string().regex(/^[0-9]{6}$/)) }),
  status: z.strictObject({ session_id: uuid, status_secret: secret }),
};
const responseSchemas = { start: challengeSchema, resend: challengeSchema, verify: verifyAnswer, status: statusAnswer };
export type DemoAction = keyof typeof requestSchemas;
export type DemoRequest<A extends DemoAction> = z.input<(typeof requestSchemas)[A]>;
export type DemoAnswer<A extends DemoAction> = z.infer<(typeof responseSchemas)[A]>;

export function httpsOrigin(raw: string): string | null {
  try { const url = new URL(raw); return url.protocol === 'https:' && url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password ? url.origin : null; }
  catch { return null; }
}

// The app label is replaced with demo-<12hex>; all remaining environment labels must match.
export function isSafeEntry(raw: string, appOrigin: string): boolean {
  try {
    const app = new URL(appOrigin), url = new URL(raw);
    const suffix = app.hostname.split('.').slice(1).join('.');
    return Boolean(suffix.includes('.') && httpsOrigin(appOrigin) &&
      url.protocol === 'https:' && !url.username && !url.password && !url.port &&
      url.hostname.endsWith(`.${suffix}`) && url.hostname.slice(0, -(suffix.length + 1)).match(/^demo-[a-f0-9]{12}$/) &&
      url.pathname === '/demo/enter' && !url.search && /^#token=[A-Za-z0-9_-]{43}$/.test(url.hash));
  } catch { return false; }
}

export function campaignPage(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  try {
    const source = new URL(raw);
    if (source.protocol !== 'https:' || source.username || source.password) return undefined;
    const url = new URL(source.origin + source.pathname);
    for (const key of UTM_KEYS) { const value = source.searchParams.get(key); if (value) url.searchParams.set(key, value.slice(0, UTM_MAX_LENGTH)); }
    return url.href.length <= 2048 ? url.href : undefined;
  } catch { return undefined; }
}
export function buildStartPayload(input: DemoDetails, page?: string, maxBytes = 8192): string | null {
  const base = { ...input };
  const url = campaignPage(page);
  let body = JSON.stringify({ ...base, ...(url ? { page_url: url } : {}) });
  const bytes = (value: string) => new TextEncoder().encode(value).length;
  if (bytes(body) > maxBytes && url) body = JSON.stringify(base);
  return bytes(body) <= maxBytes ? body : null;
}
export class DemoError extends Error {
  code: string; field?: string;
  constructor(code: string, field?: string) { super(code); this.name = 'DemoError'; this.code = code; this.field = field; }
}
export function refusal(body: unknown): { code: string; field?: string } {
  if (!body || typeof body !== 'object') return { code: 'unavailable' };
  const item = body as Record<string, unknown>;
  for (const child of [item.data, item.error]) if (child && typeof child === 'object') { const result = refusal(child); if (result.code !== 'unavailable') return result; }
  return { code: typeof item.code === 'string' ? item.code : 'unavailable', ...(typeof item.field === 'string' ? { field: item.field } : {}) };
}
export async function postDemo<A extends DemoAction>(origin: string, action: A, input: DemoRequest<A>, signal?: AbortSignal, fetcher: typeof fetch = fetch): Promise<DemoAnswer<A>> {
  if (!httpsOrigin(origin)) throw new DemoError('unavailable');
  const parsed = requestSchemas[action].safeParse(input);
  if (!parsed.success) throw new DemoError('validation_failed');
  const body = JSON.stringify(parsed.data);
  if (new TextEncoder().encode(body).length > 8192) throw new DemoError('validation_failed');
  const response = await fetcher(`${origin}/api/commercial/demo/${action}`, {
    method: 'POST', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body, signal,
  });
  const answer: unknown = await response.json().catch(() => null);
  if (!response.ok) { const result = refusal(answer); throw new DemoError(response.status === 429 ? 'rate_limited' : result.code, result.field); }
  const validated = responseSchemas[action].safeParse(answer);
  if (!validated.success) throw new DemoError('unavailable');
  if (action === 'verify') {
    const request = parsed.data as z.infer<typeof requestSchemas.verify>;
    const result = validated.data as DemoAnswer<'verify'>;
    if ((request.channel === 'email') !== (result.outcome === 'sms_required') ||
      (result.outcome === 'sms_required' && result.challenge_id !== request.challenge_id)) throw new DemoError('unavailable');
  }
  if (action === 'resend' && 'challenge_id' in validated.data && 'challenge_id' in parsed.data && validated.data.challenge_id !== parsed.data.challenge_id) throw new DemoError('unavailable');
  if (action === 'status' && 'enter_url' in validated.data && !isSafeEntry(validated.data.enter_url, origin)) throw new DemoError('unavailable');
  return validated.data as DemoAnswer<A>;
}
