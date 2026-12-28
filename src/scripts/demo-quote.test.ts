import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isQuoteReceived, resolveQuoteConfig, postQuote } from './demo-quote.ts';

test('quote success requires actual 202 received; errors and malformed answers never claim delivery', () => {
  assert.equal(isQuoteReceived(202, { status: 'received' }), true);
  for (const status of [200, 404, 422, 429, 500]) assert.equal(isQuoteReceived(status, { status: 'received' }), false);
  for (const body of [null, [], {}, { status: 'ok' }, { status: 'received', lead_id: 1 }]) assert.equal(isQuoteReceived(202, body), false);
});

test('quote config refuses missing settings, server keys and URL paths', () => {
  const key = 'liwan_pk_' + 'a'.repeat(43);
  assert.equal(resolveQuoteConfig('', key), null);
  assert.equal(resolveQuoteConfig('https://crm.example.com', ''), null);
  assert.equal(resolveQuoteConfig('https://crm.example.com', 'liwan_sk_' + 'a'.repeat(43)), null);
  assert.equal(resolveQuoteConfig('https://crm.example.com/path', key), null);
  assert.equal(resolveQuoteConfig('http://crm.example.com', key), null);
  assert.deepEqual(resolveQuoteConfig('https://crm.example.com', key), { origin: 'https://crm.example.com', key });
});

test('unconfigured quote cannot send; configured quote uses browser-safe key without cookies', async () => {
  let calls = 0;
  await assert.rejects(postQuote(null, {}, undefined, async () => { calls++; return new Response(); }));
  assert.equal(calls, 0);
  const config = { origin: 'https://crm.example.com', key: 'liwan_pk_' + 'a'.repeat(43) };
  await postQuote(config, { name: 'Test', company: 'Example', email: 'test@example.com', phone: '+966501234567', human_check_token: 'token' }, undefined, async (url, options) => {
    assert.equal(url, 'https://crm.example.com/api/v1/integration/crm/leads');
    assert.equal(options?.credentials, 'omit');
    assert.equal(new Headers(options?.headers).get('Authorization'), `Bearer ${config.key}`);
    return new Response('{"status":"received"}', { status: 202 });
  });
});

test('quote rejection never reports success for unavailable, invalid, limited or malformed service', async () => {
  const config = { origin: 'https://crm.example.com', key: 'liwan_pk_' + 'a'.repeat(43) };
  const payload = { name: 'Test', company: 'Example', email: 'test@example.com', phone: '+966501234567', human_check_token: 'token' };
  for (const status of [404, 422, 429]) await assert.rejects(postQuote(config, payload, undefined, async () => new Response('{"status":"received"}', { status })));
  await assert.rejects(postQuote(config, payload, undefined, async () => new Response('garbage', { status: 202 })));
});

test('large optional quote campaign is dropped without dropping the human check or contact fields', async () => {
  const config = { origin: 'https://crm.example.com', key: 'liwan_pk_' + 'a'.repeat(43) };
  const payload = { name: 'ع'.repeat(120), company: 'ش'.repeat(120), email: 'test@example.com', phone: '+966501234567', human_check_token: 'x'.repeat(2048), message: 'م'.repeat(2000), page_url: 'https://liwanos.com/demo-expired/?utm_campaign=' + 'x'.repeat(1500) };
  await postQuote(config, payload, undefined, async (_url, options) => {
    const sent = JSON.parse(String(options?.body));
    assert.equal(sent.page_url, undefined);
    assert.equal(sent.human_check_token.length, 2048);
    assert.equal(sent.message.length, 2000);
    assert.equal(sent.email, 'test@example.com');
    assert.ok(new TextEncoder().encode(String(options?.body)).length <= 8192);
    return new Response('{"status":"received"}', { status: 202 });
  });
});
