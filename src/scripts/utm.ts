// Pass only supported campaign parameters, and retain the quote page's language-switch context.
// No storage or personal query data.
import { campaignHref } from './campaign-links';
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-app-link], a[data-campaign-link]')) {
  link.href = campaignHref(link.href, window.location.href);
}
