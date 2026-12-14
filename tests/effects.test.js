import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareToastMessage } from '../src/effectsLogic.js';

test('accepts valid toast message', () => {
  const res = prepareToastMessage('  Slot confirmed!  ');
  assert.equal(res.valid, true);
  assert.equal(res.text, 'Slot confirmed!');
});

test('edge case: rejects empty toast message', () => {
  const res = prepareToastMessage('   ');
  assert.equal(res.valid, false);
  assert.match(res.error, /cannot be empty/);
});

test('edge case: rejects very large toast message', () => {
  const res = prepareToastMessage('A'.repeat(400));
  assert.equal(res.valid, false);
  assert.match(res.error, /exceeds 120 characters/);
});

test('edge case: rejects wrong-type input without crashing', () => {
  assert.equal(prepareToastMessage(null).valid, false);
  assert.equal(prepareToastMessage(12345).valid, false);
  assert.equal(prepareToastMessage({}).valid, false);
});
