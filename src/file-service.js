'use strict';

const path = require('node:path');
const { readConfig } = require('./config');
const { validateArtifact } = require('./validator');

function manifestKey(root, file) {
  const relative = path.relative(path.resolve(root), path.resolve(file));
  if (!relative || path.isAbsolute(relative) || relative.split(path.sep)[0] === '..') {
    throw new RangeError('artifact must be inside the export root');
  }
  return relative.split(path.sep).join('/');
}

function buildManifest(root, artifacts, options) {
  const config = readConfig(options);
  const entries = new Map();
  for (const artifact of artifacts) {
    validateArtifact(artifact);
    const key = manifestKey(root, artifact.file);
    if (artifact.bytes > config.maxBytes) {
      throw new RangeError(`artifact exceeds size limit: ${key}`);
    }
    if (!config.includeEmpty && artifact.bytes === 0) continue;
    if (entries.has(key)) throw new Error(`duplicate artifact: ${key}`);
    entries.set(key, { key, bytes: artifact.bytes });
  }
  return [...entries.values()].sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
}

module.exports = { manifestKey, buildManifest };
