'use strict';

function validateArtifact(artifact) {
  if (!artifact || typeof artifact.file !== 'string' || !artifact.file.trim()) {
    throw new TypeError('artifact file must be a non-empty path');
  }
  if (!Number.isSafeInteger(artifact.bytes) || artifact.bytes < 0) {
    throw new TypeError('artifact bytes must be a non-negative safe integer');
  }
}

module.exports = { validateArtifact };
