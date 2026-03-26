/* eslint-disable */
"use strict";

/**
 * RN/Expo shim for `@nostr-dev-kit/wallet`.
 *
 * `@nostr-dev-kit/react` imports this package at module top-level, but the real
 * wallet implementation depends on Node-only modules (e.g. `crypto`) via
 * `@nostr-dev-kit/sync`, which breaks Metro bundling for native.
 *
 * This shim intentionally provides minimal placeholders so the app can bundle
 * and run without wallet features. If wallet functionality is needed later,
 * we should replace this shim with a mobile-compatible wallet implementation.
 */

class NDKCashuWallet {
  constructor() {}
}

class NDKNutzapMonitor {
  constructor() {}
  async start() {
    throw new Error("NDK wallet features are not enabled in this build");
  }
  stop() {}
}

module.exports = {
  NDKCashuWallet,
  NDKNutzapMonitor,
};
module.exports.default = module.exports;

