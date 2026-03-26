import FontAwesome from "@expo/vector-icons/FontAwesome";
import { ThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { RootSiblingParent } from "react-native-root-siblings";

import Bit from "@/themes/Bit";
import { MempoolSocketProvider } from "../providers/MempoolProvider";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UserSettingsProvider } from "../providers/UserSettingsProvider";
import NDK, { NDKCacheAdapterSqlite, useNDKInit, useNDKStore, useSessionMonitor } from "@nostr-dev-kit/mobile";
const queryClient = new QueryClient();

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const cacheAdapter = new NDKCacheAdapterSqlite('mempool-app');
cacheAdapter.initialize();

export const explicitRelayUrls = [
  "wss://relay.puresignal.news/",
  "wss://relay.damus.io/",
  "wss://nos.lol/",
  "wss://relay.primal.net/",
  "wss://purplepag.es/",
  "wss://purplerelay.com",
  "wss://nostr-01.yakihonne.com/",
];

function createNDK() {
    const ndk = new NDK({
        cacheAdapter,
        explicitRelayUrls,
        autoConnectUserRelays: true,
        clientName: 'mempool-app',
    });
    cacheAdapter.ndk = ndk;

    ndk
    .connect()
    .then(() => console.log("NDK connected"))
    .catch((e) => console.error("NDK connection error:", e));

    return ndk;
}

const ndk = createNDK();

export default function RootLayout() {
  const initializeNDK = useNDKInit();
  const { setNDK } = useNDKStore();

  useSessionMonitor({ profile: true });

  useEffect(() => setNDK(ndk), []);

  useEffect(() => {
    initializeNDK(ndk);
  }, [initializeNDK]);

  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    SFMonoLight: require("../assets/fonts/SF-Mono-Light.otf"),
    SFMonoMedium: require("../assets/fonts/SF-Mono-Medium.otf"),
    SFMonoRegular: require("../assets/fonts/SF-Mono-Regular.otf"),
    SFMonoSemiBold: require("../assets/fonts/SF-Mono-Semibold.otf"),
    SFMonoBold: require("../assets/fonts/SF-Mono-Bold.otf"),
    SFMonoHeavy: require("../assets/fonts/SF-Mono-Heavy.otf"),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      // SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <RootSiblingParent>
      <QueryClientProvider client={queryClient}>
        <MempoolSocketProvider>
            <UserSettingsProvider>
              <StatusBar style="dark" animated />
              <ThemeProvider value={Bit}>
                <Stack>
                  <Stack.Screen
                    name="(tabs)"
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="block/[hash]"
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="tx/[txid]"
                    options={{
                      headerShown: false,
                    }}
                  />
                </Stack>
              </ThemeProvider>
            </UserSettingsProvider>
        </MempoolSocketProvider>
      </QueryClientProvider>
    </RootSiblingParent>
  );
}
