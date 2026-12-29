import { test } from 'node:test';
import assert from 'node:assert/strict';
import { demoPresentation } from './demo-presentation.ts';

test('preparing hides the quote shortcut while details and code retain it', () => {
  assert.equal(demoPresentation('details', false).showQuoteShortcut, true);
  assert.equal(demoPresentation('code', false).showQuoteShortcut, true);
  assert.equal(demoPresentation('preparing', false).showQuoteShortcut, false);
  for (const stage of ['busy', 'cooldown', 'failed', 'expired']) {
    assert.equal(demoPresentation(stage, false).showQuoteShortcut, false);
  }
});

test('pending requests show one loader and the preparing mark replaces the inline loader', () => {
  for (const stage of ['details', 'code']) {
    assert.equal(demoPresentation(stage, true).showPendingLoader, true);
    assert.equal(demoPresentation(stage, false).showPendingLoader, false);
  }
  assert.equal(demoPresentation('preparing', true).showPendingLoader, false);
  assert.equal(demoPresentation('preparing', false).showPendingLoader, false);
});
