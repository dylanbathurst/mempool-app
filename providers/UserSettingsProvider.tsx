import { useNDK, useSubscribe } from "@nostr-dev-kit/react";

import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { NDKEvent } from "@nostr-dev-kit/ndk";
import _ from "lodash";
import { Settings, UserSettings } from "@/types/userSettings";
import { useNDKCurrentUser } from "@nostr-dev-kit/react";
import { AppState } from "react-native";

export const DEFAULT_USER_SETTINGS: Settings = {
  bookmarks: { txids: [] },
  id: "",
};
export const UserSettingsContext = createContext<{
  settings: Settings;
  loading: boolean;
  updateSettings: (settings: Settings) => void;
}>({
  settings: DEFAULT_USER_SETTINGS,
  loading: true,
  updateSettings: () => {},
});

export const UserSettingsProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [loading, setLoading] = useState(true);
  const { ndk } = useNDK();
  const user = useNDKCurrentUser()
  const [settings, setSettings] = useState<Settings>(DEFAULT_USER_SETTINGS);
  const [appReady, setAppReady] = useState(true);
  const appState = useRef(AppState.currentState);

  const filters = useMemo(
    () => [
      {
        authors: [user?.pubkey || ""],
        kinds: [30078],
        tags: [["d", UserSettings.USER_SETTINGS_V1]],
      },
    ],
    [user?.pubkey]
  );

  const { events: settingsEvents } = useSubscribe<NDKEvent>(
    ndk?.signer && user?.pubkey && appReady ? filters : false,
    { closeOnEose: false },
    [user?.pubkey, appReady, Boolean(ndk?.signer)]
  );

  useEffect(() => {
    AppState.addEventListener("change", async (nextAppState) => {
      if (nextAppState === "active") {
        setAppReady(true);
      }
      if (appState.current.match(/active/) && nextAppState === "background") {
        appReady && setAppReady(false);
      }
      appState.current = nextAppState;
    });
  }, []);

  useEffect(() => {
    const parseBookmarks = async () => {
      const signer = ndk?.signer;
      if (!signer || !user) return;
      let localSettings: Settings = { id: "", bookmarks: { txids: [] } };
      const [setting] = settingsEvents || [];
      if (!setting) {
        setLoading(false);
        return;
      }
      if (
        !setting.tags.some(
          (tag) => tag[0] === "d" && tag[1] === UserSettings.USER_SETTINGS_V1
        )
      ) {
        setLoading(false);
        return;
      }
      const decodedContent = await signer.decrypt(
        user,
        setting.content,
        "nip04"
      );

      const { id } = setting;

      localSettings = {
        id,
        ...JSON.parse(decodedContent),
      };
      setSettings(localSettings);
      setLoading(false);
    };

    setLoading(true);
    parseBookmarks();
  }, [settingsEvents, ndk?.signer, user?.pubkey]);

  const updateSettings = useCallback(
    async (settings: Settings) => {
      const signer = ndk?.signer;
      if (!user || !signer || !ndk) return;

      const note = new NDKEvent(ndk);
      note.content = await signer.encrypt(
        user,
        JSON.stringify(settings),
        "nip04"
      );
      note.tags = [["d", UserSettings.USER_SETTINGS_V1]];
      note.kind = 30078;
      await note.publish();
    },
    [settings, user, ndk]
  );

  return (
    <UserSettingsContext.Provider value={{ settings, loading, updateSettings }}>
      {children}
    </UserSettingsContext.Provider>
  );
};

export const useSettings = () => useContext(UserSettingsContext);
