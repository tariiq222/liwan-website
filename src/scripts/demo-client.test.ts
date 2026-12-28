import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSafeEntry, postDemo, buildStartPayload, normalizeCode, validateDetails } from './demo-client.ts';

const id = '123e4567-e89b-42d3-a456-426614174000';
const secret = 'a'.repeat(43);
const appOrigin = 'https://app.staging.liwanos.com';
const details = { name: 'Test Visitor', company: 'Example', email: 'test@example.com', mobile: '٠٥٠١٢٣٤٥٦٧', lang: 'ar' as const, turnstile_token: 'human-token' };

test('entry accepts only the exact demo host suffix and one safe fragment token', () => {
  assert.equal(isSafeEntry('https://other.example/demo/enter#token=x', appOrigin), false);
  assert.equal(isSafeEntry(`https://demo-abcdef012345.staging.liwanos.com/demo/enter#token=${secret}`, appOrigin), true);
  for (const url of [
    `http://demo-abcdef012345.staging.liwanos.com/demo/enter#token=${secret}`,
    `https://demo-abcdef012345.liwanos.com/demo/enter#token=${secret}`,
    `https://demo-abcdef012345.staging.liwanos.com.evil.test/demo/enter#token=${secret}`,
    `https://demo-abcdef012345.staging.liwanos.com/demo/enter?x=1#token=${secret}`,
    `https://demo-abcdef012345.staging.liwanos.com/demo/enter#token=${secret}&token=${secret}`,
    `https://user@demo-abcdef012345.staging.liwanos.com/demo/enter#token=${secret}`,
  ]) assert.equal(isSafeEntry(url, appOrigin), false, url);
});

test('details normalize Saudi mobile and reject malformed required fields', () => {
  const result = validateDetails(details);
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.mobile, '+966501234567');
  assert.equal(validateDetails({ ...details, company: 'x'.repeat(121) }).ok, false);
  assert.equal(validateDetails({ ...details, name: 'a\nb' }).ok, false);
  assert.equal(validateDetails({ ...details, email: 'me@gmail.com' }).ok, false);
  assert.equal(validateDetails({ ...details, mobile: '+966123' }).ok, false);
});

test('Arabic and Persian OTP digits normalize; other code shapes are refused', () => {
  assert.equal(normalizeCode(' ١٢٣۴۵۶ '), '123456');
  assert.equal(normalizeCode('12345'), null);
  assert.equal(normalizeCode('123 456'), null);
});

test('start payload retains required fields and drops optional campaign URL at UTF8 limit', () => {
  const input = { ...details, mobile: '+966501234567', name: 'ع'.repeat(120), company: 'ش'.repeat(120), turnstile_token: 'x'.repeat(2048) };
  const body = buildStartPayload(input, 'https://liwanos.com/demo/?utm_source=campaign&email=private#secret');
  assert.ok(body);
  assert.equal(JSON.parse(body!).page_url, 'https://liwanos.com/demo/?utm_source=campaign');
  const withoutCampaign = buildStartPayload(input, 'https://liwanos.com/demo/?utm_campaign=' + 'أ'.repeat(300), 3100);
  assert.ok(withoutCampaign);
  assert.equal(JSON.parse(withoutCampaign!).page_url, undefined);
  assert.equal(JSON.parse(withoutCampaign!).company.length, 120);
  assert.equal(buildStartPayload(input, undefined, 100), null);
});

test('transport posts credentials omitted, checks each action response and never retries', async () => {
  let calls = 0;
  const fetcher: typeof fetch = async (url, options) => {
    calls++;
    assert.equal(url, `${appOrigin}/api/commercial/demo/start`);
    assert.equal(options?.credentials, 'omit');
    assert.equal(options?.method, 'POST');
    return new Response(JSON.stringify({ challenge_id: id, resend_after_seconds: 60 }), { status: 200 });
  };
  assert.deepEqual(await postDemo(appOrigin, 'start', details, undefined, fetcher), { challenge_id: id, resend_after_seconds: 60 });
  assert.equal(calls, 1);
  await assert.rejects(postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'sms', code: '123456' }, undefined, async () => new Response('{"outcome":"preparing"}')));
  await assert.rejects(postDemo(appOrigin, 'status', { session_id: id, status_secret: secret }, undefined, async () => new Response('{"status":"ready","enter_url":"https://other.example/demo/enter#token=x"}')));
  await assert.rejects(postDemo(appOrigin, 'resend', { challenge_id: id, channel: 'email' }, undefined, async () => new Response('{"error":{"code":"invalid_code"}}', { status: 422 })), { code: 'invalid_code' });
});

test('request byte cap is exact after JSON encoding and never removes required registration fields', () => {
  const input = { ...details, mobile: '+966501234567', name: 'ع'.repeat(120), company: 'ش'.repeat(120) };
  const base = buildStartPayload(input)!;
  const bytes = new TextEncoder().encode(base).length;
  assert.equal(buildStartPayload(input, undefined, bytes), base);
  assert.equal(buildStartPayload(input, undefined, bytes - 1), null);
  const campaignDropped = buildStartPayload(input, 'https://liwanos.com/demo/?utm_campaign=campaign', bytes);
  assert.deepEqual(JSON.parse(campaignDropped!), input);
});

test('transport translates nested relay errors and rejects malformed/redirecting ready links', async () => {
  await assert.rejects(postDemo(appOrigin, 'start', details, undefined, async () => new Response('{"data":{"code":"business_email_required","field":"email"}}', { status: 422 })), { code: 'business_email_required', field: 'email' });
  await assert.rejects(postDemo(appOrigin, 'resend', { challenge_id: id, channel: 'email' }, undefined, async () => new Response('<html>Bad gateway</html>', { status: 502 })), { code: 'unavailable' });
  assert.deepEqual(await postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'sms', code: '١٢٣٤٥٦' }, undefined, async (_url, options) => {
    assert.equal(JSON.parse(String(options?.body)).code, '123456');
    return new Response('{"outcome":"busy"}');
  }), { outcome: 'busy' });
});

test('empty proxy rate-limit responses retain the actionable rate limit classification', async () => {
  await assert.rejects(postDemo(appOrigin, 'resend', { challenge_id: id, channel: 'email' }, undefined, async () => new Response('', { status: 429 })), { code: 'rate_limited' });
});


test('verification requires an explicit channel and accepts the independent SMS challenge only after email', async () => {
  const answer = { outcome: 'sms_required', challenge_id: id, resend_after_seconds: 60, sent: false };
  assert.deepEqual(await postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'email', code: '123456' }, undefined, async (_url, options) => {
    assert.deepEqual(JSON.parse(String(options?.body)), { challenge_id: id, channel: 'email', code: '123456' });
    return Response.json(answer);
  }), answer);
  for (const channel of [undefined, 'phone', 'EMAIL']) {
    await assert.rejects(postDemo(appOrigin, 'verify', { challenge_id: id, channel, code: '123456' } as never, undefined, async () => { throw new Error('invalid request reached transport'); }), { code: 'validation_failed' });
    await assert.rejects(postDemo(appOrigin, 'resend', { challenge_id: id, channel } as never, undefined, async () => { throw new Error('invalid request reached transport'); }), { code: 'validation_failed' });
  }
});

test('email cannot unlock preparing, busy or cooldown and SMS cannot move backwards', async () => {
  for (const answer of [{ outcome: 'preparing', session_id: id, status_secret: secret }, { outcome: 'busy' }, { outcome: 'cooldown' }]) {
    await assert.rejects(postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'email', code: '123456' }, undefined, async () => Response.json(answer)), { code: 'unavailable' });
    assert.deepEqual(await postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'sms', code: '123456' }, undefined, async () => Response.json(answer)), answer);
  }
  await assert.rejects(postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'sms', code: '123456' }, undefined, async () => Response.json({ outcome: 'sms_required', challenge_id: id, resend_after_seconds: 60, sent: true })), { code: 'unavailable' });
});

test('SMS challenge response is strict and stays bound to the request', async () => {
  for (const fields of [{}, { sent: 'true' }, { sent: true, unexpected: 1 }, { sent: true, challenge_id: '223e4567-e89b-42d3-a456-426614174000' }]) {
    await assert.rejects(postDemo(appOrigin, 'verify', { challenge_id: id, channel: 'email', code: '123456' }, undefined, async () => Response.json({ outcome: 'sms_required', challenge_id: id, resend_after_seconds: 60, ...fields })), { code: 'unavailable' });
  }
});
