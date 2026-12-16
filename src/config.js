'use strict';

function readConfig(options = {}) {
  const maxBytes = options.maxBytes ?? 10 * 1024 * 1024;
  const includeEmpty = options.includeEmpty ?? false;
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) {
    throw new TypeError('maxBytes must be a positive safe integer');
  }
  if (typeof includeEmpty !== 'boolean') {
    throw new TypeError('includeEmpty must be a boolean');
  }
  return { maxBytes, includeEmpty };
}

module.exports = { readConfig };
