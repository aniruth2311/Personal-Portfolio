import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCRAMBLE_CHARS,
  SCRAMBLE_MAX_DURATION_MS,
  SCRAMBLE_MIN_DURATION_MS,
  clampScrambleDurationMs,
  computeScrambleFrame,
} from './scrambleLogic';

test('clampScrambleDurationMs keeps durations strictly within 250ms–400ms', () => {
  assert.equal(clampScrambleDurationMs(0.1), SCRAMBLE_MIN_DURATION_MS);
  assert.equal(clampScrambleDurationMs(0.25), 250);
  assert.equal(clampScrambleDurationMs(0.32), 320);
  assert.equal(clampScrambleDurationMs(0.4), 400);
  assert.equal(clampScrambleDurationMs(0.9), SCRAMBLE_MAX_DURATION_MS);
  assert.equal(clampScrambleDurationMs(Number.NaN), 320);
});

test('computeScrambleFrame preserves exact string length, spaces, and punctuation', () => {
  const input = 'Full-Stack, AI & 3D.';
  const frame = computeScrambleFrame(input, 0.25, () => 0.5);
  const combined = frame.resolved + frame.iceEdge + frame.cobaltTail;

  assert.equal(frame.isComplete, false);
  assert.equal(combined.length, input.length);
  for (let i = 0; i < input.length; i++) {
    if (/[\s.,&\-]/.test(input[i])) {
      assert.equal(combined[i], input[i], `expected preserved char at index ${i}`);
    }
  }
});

test('computeScrambleFrame uses only allowed scramble alphabet characters', () => {
  const input = 'RescueNet';
  let step = 0;
  const deterministic = () => {
    step = (step + 0.13) % 1;
    return step;
  };
  const frame = computeScrambleFrame(input, 0, deterministic);
  const scrambled = frame.iceEdge + frame.cobaltTail;
  assert.equal(scrambled.length, input.length);
  for (const ch of scrambled) {
    assert.ok(SCRAMBLE_CHARS.includes(ch), `unexpected scramble character: ${ch}`);
  }
});

test('computeScrambleFrame resolves completely to exact original text at progress 1', () => {
  const input = 'Featured Projects · 2026';
  const frame = computeScrambleFrame(input, 1);
  assert.equal(frame.isComplete, true);
  assert.equal(frame.resolved, input);
  assert.equal(frame.iceEdge, '');
  assert.equal(frame.cobaltTail, '');
});

test('computeScrambleFrame progresses monotonically left to right', () => {
  const input = 'Programming Languages';
  const early = computeScrambleFrame(input, 0.2, () => 0);
  const mid = computeScrambleFrame(input, 0.6, () => 0);
  assert.ok(mid.resolved.length > early.resolved.length);
  assert.ok(input.startsWith(early.resolved));
  assert.ok(input.startsWith(mid.resolved));
});
