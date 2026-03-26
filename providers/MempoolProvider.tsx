import { SplashScreen } from "expo-router";
import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from "react";
import { AppState, useColorScheme } from "react-native";

const MEMPOOL_SOCKET_URL = "wss://mempool.space/api/v1/ws";

export const MempoolSocketContext = createContext<{ ws: WebSocket | null }>({
  ws: null,
});

export const MempoolSocketProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [appReady, setAppReady] = useState(false);
  const ws = useRef(new WebSocket(MEMPOOL_SOCKET_URL));
  const appState = useRef(AppState.currentState);

  const onOpenHandler = () => {
    setTimeout(() => {
      setAppReady(true);
      SplashScreen.hideAsync();
    }, 500);
  };

  useEffect(() => {
    ws.current.onopen = onOpenHandler;
    ws.current.onerror = (e) => {
      console.log("websocket error", e);
    };
    AppState.addEventListener("change", async (nextAppState) => {
      if (nextAppState === "active") {
        setAppReady(false);
        if (!ws.current || ws.current.readyState !== 1) {
          ws.current = new WebSocket(MEMPOOL_SOCKET_URL);
          ws.current.onopen = onOpenHandler;
        }
      }
      if (appState.current.match(/active/) && nextAppState === "background") {
        ws.current.removeEventListener("open", onOpenHandler);
        ws.current.close();
        appReady && setAppReady(false);
      }
      appState.current = nextAppState;
    });
  });

  return (
    <MempoolSocketContext.Provider value={{ ws: ws.current }}>
      {children}
    </MempoolSocketContext.Provider>
  );
};
