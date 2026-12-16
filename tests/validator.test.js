'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateArtifact } = require('../src/validator');

test('accepts valid artifact metadata', () => {
  assert.doesNotThrow(() => validateArtifact({ file: 'report.json', bytes: 12 }));
});

test('rejects missing paths and invalid sizes', () => {
  for (const item of [null, { file: '', bytes: 1 }, { file: 'a', bytes: -1 }, { file: 'a', bytes: 1.5 }]) {
    assert.throws(() => validateArtifact(item), TypeError);
  }
});
