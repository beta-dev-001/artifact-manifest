'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readConfig } = require('../src/config');

test('uses default export limits', () => {
  assert.deepEqual(readConfig(), { maxBytes: 10485760, includeEmpty: false });
});

test('accepts explicit export settings', () => {
  assert.deepEqual(readConfig({ maxBytes: 512, includeEmpty: true }), { maxBytes: 512, includeEmpty: true });
});

test('rejects invalid settings', () => {
  for (const maxBytes of [0, -1, 1.2, NaN]) assert.throws(() => readConfig({ maxBytes }), TypeError);
  assert.throws(() => readConfig({ includeEmpty: 'yes' }), TypeError);
});
