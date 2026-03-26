/* eslint-disable */
"use strict";

const NativeWebSocket = global.WebSocket || WebSocket;

if (!NativeWebSocket) {
  throw new Error(
    "WebSocket is not available in this runtime. " +
      "This app expects a React Native / Expo environment."
  );
}

/**
 * Minimal subset of the Node `ws` API implemented on top of the
 * React Native / browser WebSocket.
 */
class WS {
  constructor(url, protocols /*, options */) {
    this._ws = new NativeWebSocket(url, protocols);
  }

  // Node `ws` style
  on(event, handler) {
    if (this._ws.addEventListener) {
      this._ws.addEventListener(event, handler);
      return;
    }

    // Fallback for older implementations
    const prop = `on${event}`;
    this._ws[prop] = handler;
  }

  send(data) {
    return this._ws.send(data);
  }

  close(code, reason) {
    return this._ws.close(code, reason);
  }

  // Methods used by some Node codepaths; no-ops in RN.
  ping() {}

  terminate() {
    try {
      this._ws.close();
    } catch (_e) {
      // ignore
    }
  }

  // Forward a few commonly accessed fields
  get readyState() {
    return this._ws.readyState;
  }

  get url() {
    return this._ws.url;
  }
}

module.exports = WS;
module.exports.default = WS;

