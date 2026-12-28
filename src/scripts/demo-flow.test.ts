import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequestGate, pollDelay, saveProgress, restoreProgress, clearProgress, canStart, canResend } from './demo-flow.ts';
const id = '123e4567-e89b-42d3-a456-426614174000';
const secret = 'a'.repeat(43);
function memory() { const map = new Map<string,string>(); return { getItem: (k:string) => map.get(k) ?? null, setItem: (k:string,v:string) => { map.set(k,v); }, removeItem: (k:string) => { map.delete(k); } }; }

test('request gate prevents repeated submissions during slow network and unlocks on failure', async () => {
  const gate = createRequestGate(); let done!: () => void; let calls = 0;
  const pending = gate(async () => { calls++; await new Promise<void>(resolve => { done = resolve; }); return 'sent'; });
  assert.equal(await gate(async () => { calls++; }), undefined);
  done(); assert.equal(await pending, 'sent'); assert.equal(calls, 1);
  await assert.rejects(gate(async () => { throw new Error('offline'); }));
  assert.equal(await gate(async () => 'retry'), 'retry');
});

test('Turnstile must be configured and solved; expired or failed checks fail closed', () => {
  assert.equal(canStart(true, 'token', false), true);
  assert.equal(canStart(true, '', false), false);
  assert.equal(canStart(false, 'token', false), false);
  assert.equal(canStart(true, 'token', true), false);
});

test('resend obeys server wait and never runs while another submission is pending', () => {
  assert.equal(canResend(61000, 60000, false), true);
  assert.equal(canResend(59999, 60000, false), false);
  assert.equal(canResend(61000, 60000, true), false);
});

test('polling waits at least 5000ms, including after reload and clock changes', () => {
  assert.equal(pollDelay(10000, undefined), 5000);
  assert.equal(pollDelay(10000, 9000), 4000);
  assert.equal(pollDelay(10000, 20000), 5000);
  const storage = memory();
  saveProgress(storage, { version: 2, stage: 'preparing', session_id: id, status_secret: secret, next_poll_at: 15000, expires_at: 60000 });
  const restored = restoreProgress(storage, 10000);
  assert.equal(restored?.stage, 'preparing');
  assert.equal(pollDelay(10000, restored?.stage === 'preparing' ? restored.next_poll_at - 5000 : undefined), 5000);
});

test('only temporary follow-up data survives refresh; expired and malformed state is removed', () => {
  const storage = memory();
  saveProgress(storage, { version: 2, stage: 'code', channel: 'email', sent: true, challenge_id: id, resend_at: 60000, expires_at: 70000 });
  assert.equal(restoreProgress(storage, 100)?.stage, 'code');
  assert.equal(restoreProgress(storage, 70000), null);
  storage.setItem('liwan.demo.progress', JSON.stringify({ version: 2, stage: 'code', channel: 'email', sent: true, challenge_id: id, email: 'private@example.com', resend_at: 10, expires_at: 70000 }));
  assert.equal(restoreProgress(storage, 100), null);
  clearProgress(storage); assert.equal(storage.getItem('liwan.demo.progress'), null);
});


test('SMS delivery failure survives reload without personal data and permits timed resend', () => {
  const storage = memory();
  saveProgress(storage, { version: 2, stage: 'code', channel: 'sms', sent: false, challenge_id: id, resend_at: 60000, expires_at: 70000 });
  assert.deepEqual(restoreProgress(storage, 100), { version: 2, stage: 'code', channel: 'sms', sent: false, challenge_id: id, resend_at: 60000, expires_at: 70000 });
  assert.equal(canResend(59999, 60000, false), false);
  assert.equal(canResend(60000, 60000, false), true);
  assert.equal(restoreProgress(storage, 70000), null);
});

test('legacy single-code progress and malformed channels are discarded, including preparing', () => {
  const storage = memory();
  for (const progress of [
    { stage: 'code', challenge_id: id, resend_at: 60000, expires_at: 70000 },
    { stage: 'preparing', session_id: id, status_secret: secret, next_poll_at: 15000, expires_at: 70000 },
    { version: 2, stage: 'code', channel: 'phone', sent: true, challenge_id: id, resend_at: 60000, expires_at: 70000 },
    { version: 2, stage: 'code', channel: 'email', sent: false, challenge_id: id, resend_at: 60000, expires_at: 70000 },
  ]) {
    storage.setItem('liwan.demo.progress', JSON.stringify(progress));
    assert.equal(restoreProgress(storage, 100), null);
    assert.equal(storage.getItem('liwan.demo.progress'), null);
  }
});
