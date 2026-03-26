import { BasicCard, CardTitle, InsetCard, PaddedCard } from "@/components/Card";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Platform,
  ScrollView,
} from "react-native";
import NotificationRow from "@/components/NotificationRow";
import { MonoText } from "@/components/StyledText";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import NDK, { NDKEvent, type NDKSigner } from "@nostr-dev-kit/ndk";
import { useNDK } from "@nostr-dev-kit/react";
import type { NostrEvent } from "nostr-tools";
import { QueryKey } from "@/types/queryKeys";
import { ApiRoutes, HttpMethod, makeRequest } from "@/utils/api";
import { NotificationsShimmer } from "@/components/Loading";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowList: true,
  }),
});

export const fetchPushOptions = async (ndk: NDK) => {
  return makeRequest<{
    notifications: {
      _id: string;
      value: number;
      label: string;
      subscribed?: boolean;
    }[];
  }>(ndk.signer!, ApiRoutes.Notifications);
};

export const addUserNotification = async (
  signer: NDKSigner,
  event: NostrEvent
) => {
  return makeRequest<{
    notifications: {
      _id: string;
      value: number;
      label: string;
      subscribed?: boolean;
    }[];
  }>(signer, ApiRoutes.Notifications, {
    method: HttpMethod.POST,
    body: JSON.stringify(event),
  });
};

const NotificationsComponent = () => {
  const [localPushToken, setLocalPushToken] = useState<string>();
  const { ndk } = useNDK();
  const signer = ndk?.signer;

  const { data, isFetching, error, refetch } = useQuery({
    queryKey: [QueryKey.PushOptions],
    enabled: Boolean(signer),
    queryFn: () => fetchPushOptions(ndk!),
  });

  const handleRowPress = (notificationId: string) => async () => {
    if (!ndk || !signer) return;
    const [notification] =
      data?.notifications.filter((notif) => notif._id === notificationId) || [];
    if (!notification) return;
    const note = new NDKEvent(ndk);
    note.content = JSON.stringify({
      pushToken: localPushToken,
      notificationId: notification._id,
      subscribed: notification.subscribed ? false : true,
    });
    note.kind = 1;
    await note.sign();
    const verified = note.verifySignature(true);
    if (!verified) return;

    addUserNotification(signer, note.rawEvent() as unknown as NostrEvent)
      .then(async () => {
        refetch();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  async function registerForPushNotificationsAsync() {
    let pushToken: Notifications.ExpoPushToken;

    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        alert("Failed to get push token for push notification!");
        return;
      }
      pushToken = await Notifications.getExpoPushTokenAsync({
        projectId: "64e73d3d-40a9-4302-aadb-12e39f7e188e",
      });

      if (pushToken) {
        setLocalPushToken(pushToken.data);
      }
    } else {
      // alert("Must use physical device for Push Notifications");
    }
  }

  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <BasicCard
        style={{
          width: Dimensions.get("screen").width - 32,
        }}
      >
        <PaddedCard>
          <FlatList
            scrollEnabled={false}
            style={styles.notifsList}
            keyExtractor={({ label }) => label}
            ListHeaderComponent={() => {
              return (
                <CardTitle>
                  <MonoText style={styles.listHeader}>NOTIFICATIONS</MonoText>
                </CardTitle>
              );
            }}
            data={data?.notifications || []}
            renderItem={({ item }) => (
              <NotificationRow
                onPress={handleRowPress(item._id)}
                label={item.label}
                subscribed={item.subscribed}
                value={item.value}
              />
            )}
            ListEmptyComponent={() => {
              return isFetching ? (
                <InsetCard>
                  <NotificationsShimmer />
                </InsetCard>
              ) : (
                <InsetCard>
                  <BasicCard
                    style={{
                      alignSelf: "center",
                      width: "auto",
                    }}
                    contentContainerStyle={styles.buttonContainer}
                  >
                    <Link href={"/profile"}>
                      <View style={styles.authButton}>
                        <Image
                          source={require("../../../assets/images/Medium/Settings.png")}
                        />
                        <MonoText>Please login</MonoText>
                      </View>
                    </Link>
                  </BasicCard>
                </InsetCard>
              );
            }}
          />
        </PaddedCard>
      </BasicCard>
    </ScrollView>
  );
};

export default NotificationsComponent;

const styles = StyleSheet.create({
  buttonContainer: {},
  container: {
    paddingTop: 20,
  },
  contentContainer: {
    alignItems: "center",
  },
  notifsList: {},
  listHeader: {
    color: "black",
    fontWeight: "400",
    fontSize: 14,
    letterSpacing: 2,
  },
  authButton: {
    flex: 1,
    gap: 5,
    padding: 15,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
});
