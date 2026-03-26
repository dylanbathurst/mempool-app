const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { resolve } = require("metro-resolver");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Some dependencies depend on the Node `ws` package, which transitively depends
// on Node stdlib modules like `stream`. React Native provides a global WebSocket,
// so we alias `ws` to a small RN-compatible shim.
const wsShim = path.resolve(__dirname, "shims/ws.js");
const ndkWalletShim = path.resolve(__dirname, "shims/nostr-dev-kit-wallet.js");
const ndkSyncShim = path.resolve(__dirname, "shims/nostr-dev-kit-sync.js");
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  ws: wsShim,
  "@nostr-dev-kit/wallet": ndkWalletShim,
  "@nostr-dev-kit/sync": ndkSyncShim,
};

// `extraNodeModules` isn't always sufficient to override an installed `ws`
// package, so we also hard-map the resolver for this one module.
const previousResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "ws") {
    return { type: "sourceFile", filePath: wsShim };
  }
  if (moduleName === "@nostr-dev-kit/wallet") {
    return { type: "sourceFile", filePath: ndkWalletShim };
  }
  if (moduleName === "@nostr-dev-kit/sync") {
    return { type: "sourceFile", filePath: ndkSyncShim };
  }

  if (typeof previousResolveRequest === "function") {
    return previousResolveRequest(context, moduleName, platform);
  }

  return resolve(context, moduleName, platform);
};

module.exports = config;

