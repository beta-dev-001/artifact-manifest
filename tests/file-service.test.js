'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { manifestKey, buildManifest } = require('../src/file-service');
const root = path.resolve('sample-export');
const item = (file, bytes = 10) => ({ file: path.join(root, file), bytes });

test('returns a portable key for a nested artifact', () => {
  assert.equal(manifestKey(root, path.join(root, 'reports', 'daily.json')), 'reports/daily.json');
});

test('rejects paths outside the export root and the root itself', () => {
  assert.throws(() => manifestKey(root, path.join(root, '..', 'secret.json')), RangeError);
  assert.throws(() => manifestKey(root, root + '-other/report.json'), RangeError);
  assert.throws(() => manifestKey(root, root), RangeError);
});

test('builds a stable sorted manifest with portable keys', () => {
  assert.deepEqual(buildManifest(root, [item('z.json', 18), item('assets/logo.svg', 24)]), [
    { key: 'assets/logo.svg', bytes: 24 },
    { key: 'z.json', bytes: 18 }
  ]);
});

test('excludes empty files unless configured to include them', () => {
  assert.deepEqual(buildManifest(root, [item('empty.txt', 0)]), []);
  assert.deepEqual(buildManifest(root, [item('empty.txt', 0)], { includeEmpty: true }), [{ key: 'empty.txt', bytes: 0 }]);
});

test('rejects oversized artifacts', () => {
  assert.throws(() => buildManifest(root, [item('large.json', 51)], { maxBytes: 50 }), RangeError);
});

test('rejects duplicate artifact keys', () => {
  assert.throws(() => buildManifest(root, [item('a.json'), item('a.json')]), /duplicate artifact/);
});
