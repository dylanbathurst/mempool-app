/* eslint-disable */
"use strict";

/**
 * RN/Expo shim for `@nostr-dev-kit/sync` (Node-centric).
 * Present to prevent Metro from trying to bundle Node builtins like `crypto`.
 */
class NDKSync {
  constructor() {
    throw new Error("NDK sync is not enabled in this build");
  }
}

module.exports = { NDKSync };
module.exports.default = module.exports;

