# AGENTS.md

This file is the **project-specific working agreement** for AI agents (and humans) operating in this repo. Prefer following this over generic defaults.

## Project overview

- **App type**: Expo + React Native app using **Expo Router** (`app/` directory)
- **Data**: `@tanstack/react-query` for caching/fetch lifecycle
- **Domain libs**: `@mempool/mempool.js` (Bitcoin/mempool) and Nostr (`@nostr-dev-kit/ndk`, `nostr-tools`)
- **Entry**: `entrypoint.js` (polyfills) → `expo-router/entry`

## Quick commands

- **Install deps**: `npm install`
  - This repo includes `package-lock.json`; prefer npm so installs are reproducible.
- **Run (dev)**: `npm run start` (Expo dev server)
- **Run (iOS)**: `npm run ios`
- **Run (Android)**: `npm run android`
- **Run (web)**: `npm run web`

## Architecture map (where things live)

- **Routing / screens**: `app/`**
  - Root layout: `app/_layout.tsx`
  - Tabs: `app/(tabs)/`**
  - Dynamic routes: `app/block/[hash].tsx`, `app/tx/[txid].tsx` (and similar)
- **Providers**: `providers/`**
  - `MempoolSocketProvider`, `AuthProvider`, `UserSettingsProvider`, etc.
- **Shared UI / hooks**: `components/`**
- **Theme**: `themes/`** (e.g. `themes/Bit`)

## Important runtime constraints (don’t break these)

### `ws` shim for React Native

Some dependencies (notably `@mempool/mempool.js`) pull in Node’s `ws` package, which assumes Node stdlib modules. In React Native we rely on the global `WebSocket`, so:

- `metro.config.js` aliases `ws` to `shims/ws.js`
- `shims/ws.js` provides a minimal `ws`-compatible wrapper over the RN/browser `WebSocket`

When adding/updating networking libs, **avoid introducing new Node-only dependencies** (e.g. `net`, `tls`, `stream`) unless you also provide compatible shims/resolver config.

### React Navigation deduping

`metro.config.js` also **forces a single copy** of React Navigation packages to avoid context/provider bugs that occur when multiple copies resolve (often via `expo-router` nesting). If you upgrade navigation/router packages and start seeing navigation context errors, check this file first.

### Entry ordering matters

`entrypoint.js` loads polyfills before `expo-router/entry`. Keep polyfills first; don’t move the router import above them.

## TypeScript conventions

- **Strict mode** is enabled in `tsconfig.json`.
- Path alias: `@/`* maps to repo root (`./`*).
- Prefer typed navigation with Expo Router; this project enables `typedRoutes` in `app.json`.

## Environment/secrets

- Treat `.env` and any `*.json` credentials as **sensitive**.
- Before committing, scan for API keys, relay credentials, or tokens in config and logs.

## PR / change hygiene (what good looks like here)

- Keep changes small and scoped to one feature/bug.
- If you touch data fetching, ensure cache keys and invalidation behavior remain correct (React Query).
- If you touch sockets/providers, ensure cleanup happens on unmount (avoid leaks + duplicated listeners).
- If you change routing, verify the relevant routes render on native and web (Expo Router can differ).

