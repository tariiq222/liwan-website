import { z } from 'zod';

export const PROGRESS_KEY = 'liwan.demo.progress';
// A code challenge has a short local lifetime; the server remains authoritative.
export const PROGRESS_TTL = 30 * 60 * 1000;
export const CODE_TTL = 10 * 60 * 1000;
const timestamp = z.number().finite().nonnegative();
const progressSchema = z.discriminatedUnion('stage', [
  z.strictObject({ version: z.literal(2), stage: z.literal('code'), channel: z.enum(['email', 'sms']), sent: z.boolean(), challenge_id: z.uuid(), resend_at: timestamp, expires_at: timestamp }).refine(value => value.channel !== 'email' || value.sent),
  z.strictObject({ version: z.literal(2), stage: z.literal('preparing'), session_id: z.uuid(), status_secret: z.string().regex(/^[A-Za-z0-9_-]{43}$/), next_poll_at: timestamp, expires_at: timestamp }),
]);
export type Progress = z.infer<typeof progressSchema>;
export type ProgressStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export function clearProgress(storage: ProgressStore): void { try { storage.removeItem(PROGRESS_KEY); } catch { /* Private browsing can deny storage. Continue in memory. */ } }
export function saveProgress(storage: ProgressStore, progress: Progress): void { try { storage.setItem(PROGRESS_KEY, JSON.stringify(progressSchema.parse(progress))); } catch { /* Storage is optional; never include visitor details. */ } }
export function restoreProgress(storage: ProgressStore, now: number): Progress | null {
  try {
    const value = progressSchema.safeParse(JSON.parse(storage.getItem(PROGRESS_KEY) ?? 'null'));
    if (value.success && value.data.expires_at > now && value.data.expires_at <= now + PROGRESS_TTL) return value.data;
  } catch { /* Malformed or unavailable storage must never trigger a new reservation. */ }
  clearProgress(storage); return null;
}
export function pollDelay(now: number, lastPoll?: number): number {
  return lastPoll === undefined ? 5000 : Math.min(5000, Math.max(0, lastPoll + 5000 - now));
}
export function canStart(configured: boolean, token: string, pending: boolean): boolean { return configured && token.length > 0 && !pending; }
export function canResend(now: number, resendAt: number, pending: boolean): boolean { return now >= resendAt && !pending; }
export function createRequestGate() {
  let pending = false;
  return async <T>(work: () => Promise<T>): Promise<T | undefined> => {
    if (pending) return undefined;
    pending = true;
    try { return await work(); } finally { pending = false; }
  };
}
