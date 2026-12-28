import { httpsOrigin, DemoError, refusal } from './demo-client.ts';
export interface QuoteConfig { origin: string; key: string }
export interface QuotePayload { name: string; company: string; email: string; phone: string; message?: string; human_check_token: string; page_url?: string }
export function resolveQuoteConfig(rawOrigin: string, rawKey: string): QuoteConfig | null {
  const origin = httpsOrigin(rawOrigin.trim()); const key = rawKey.trim();
  return origin && /^liwan_pk_[A-Za-z0-9_-]{43}$/.test(key) ? { origin, key } : null;
}
export function isQuoteReceived(status: number, body: unknown): boolean {
  return status === 202 && body !== null && typeof body === 'object' && !Array.isArray(body) && Object.keys(body).length === 1 && (body as Record<string,unknown>).status === 'received';
}
export async function postQuote(config: QuoteConfig | null, payload: QuotePayload, signal?: AbortSignal, fetcher: typeof fetch = fetch): Promise<void> {
  if (!config || !resolveQuoteConfig(config.origin, config.key)) throw new DemoError('unavailable');
  const bytes = (value: string) => new TextEncoder().encode(value).length;
  let body = JSON.stringify(payload);
  if (bytes(body) > 8192 && payload.page_url) {
    const { page_url: _campaign, ...required } = payload;
    body = JSON.stringify(required);
  }
  if (bytes(body) > 8192) throw new DemoError('validation_failed');
  const response = await fetcher(`${config.origin}/api/v1/integration/crm/leads`, {
    method: 'POST', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${config.key}` }, body, signal,
  });
  const answer: unknown = await response.json().catch(() => null);
  if (!isQuoteReceived(response.status, answer)) { const error = refusal(answer); throw new DemoError(response.status === 429 ? 'rate_limited' : error.code, error.field); }
}
