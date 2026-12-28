import { UTM_KEYS, UTM_MAX_LENGTH } from './contact-limits.ts';
const expiredPath = /^\/(?:en\/)?demo-expired\/$/;
export function campaignHref(target: string, source: string): string {
  const url = new URL(target), current = new URL(source);
  for (const key of UTM_KEYS) { const value = current.searchParams.get(key); if (value) url.searchParams.set(key, value.slice(0, UTM_MAX_LENGTH)); }
  if (url.origin === current.origin && expiredPath.test(url.pathname) && expiredPath.test(current.pathname) && current.searchParams.get('request') === 'quote') {
    url.searchParams.set('request', 'quote');
    if (current.hash === '#quote') url.hash = '#quote';
  }
  return url.href;
}
