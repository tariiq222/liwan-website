import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaignHref } from './campaign-links.ts';

test('language switch keeps quote context and only permitted campaign values', () => {
  const url = new URL(campaignHref('https://liwanos.com/en/demo-expired/', 'https://liwanos.com/demo-expired/?request=quote&utm_source=sample&email=private@example.com#quote'));
  assert.equal(url.searchParams.get('request'), 'quote');
  assert.equal(url.searchParams.get('utm_source'), 'sample');
  assert.equal(url.searchParams.get('email'), null);
  assert.equal(url.hash, '#quote');
});
test('quote context never leaks into the contact or app links', () => {
  const url = new URL(campaignHref('https://app.liwanos.com/login/', 'https://liwanos.com/demo-expired/?request=quote&utm_token=private&utm_campaign=test#token=private'));
  assert.equal(url.search, '?utm_campaign=test');
  assert.equal(url.hash, '');
});
