import { ar } from '../../i18n/ar';
import { t, type Locale, type DictKey } from '../../i18n';
export function demoCopy(locale: Locale): Record<string, string> {
  return Object.fromEntries(Object.keys(ar).filter(key => key.startsWith('demo.')).map(key => [key.slice(5), t(locale, key as DictKey)]));
}
