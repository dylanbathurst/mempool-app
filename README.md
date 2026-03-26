# mempool-app

Mempool app is a mobile bitcoin mempool explorer and Nostr app built with React Native.

## App Store links

### iOS

- [Bitbybit: mempool explorer](https://apps.apple.com/us/app/bitbybit-mempool-explorer/id6479184653)

## Stack

- Expo + React Native + Expo Router
- TypeScript
- React Query for data fetching/cache lifecycle
- `@mempool/mempool.js` for mempool data
- Nostr via `@nostr-dev-kit/*` and `nostr-tools`

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm (project uses `package-lock.json`)
- Xcode (for iOS local builds)
- Android Studio (for Android local builds)

## Getting Started

```bash
npm install
cp .env.example .env
npm run start
```

Then launch a platform:

- iOS: `npm run ios`
- Android: `npm run android`
- Web: `npm run web`

## Environment Variables

Create a `.env` file in the project root:

```bash
EXPO_PUBLIC_API_URL=https://your-api.example.com/api
```

- `EXPO_PUBLIC_API_URL`: Base URL for the notifications API used by `utils/api.ts`.
- Expo public env vars are bundled into the client. Do not place secrets in `EXPO_PUBLIC_*` variables.

## Project Structure

- `app/`: Expo Router routes and screens
- `components/`: Shared UI components
- `providers/`: App-wide providers (auth, socket, settings, etc.)
- `utils/`: Utilities and API helpers
- `themes/`: Theming and styles
- `shims/`: Runtime shims for React Native compatibility

## Notes for Contributors

- Entry ordering matters in `entrypoint.js` (polyfills must load before `expo-router/entry`).
- `metro.config.js` includes important aliases/deduping for React Native compatibility:
  - `ws` is shimmed for RN/browser websocket behavior.
  - React Navigation packages are deduped to avoid provider/context issues.
- Avoid introducing Node-only networking dependencies unless RN-compatible shims are provided.

## Scripts

- `npm run start`: Start Expo dev server
- `npm run ios`: Run iOS app
- `npm run android`: Run Android app
- `npm run web`: Run web app

