import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Colors from "@/constants/Colors";
import { MonoText } from "@/components/StyledText";
import { useCallback, useState } from "react";
import { BasicCard, InsetCard, PaddedCard } from "@/components/Card";
import { NDKEvent, NDKPrivateKeySigner } from "@nostr-dev-kit/ndk";
import { useNDK, useCurrentUserProfile, useNDKSessionLogout, useNDKSessionLogin } from "@nostr-dev-kit/react";
import { generateSecretKey, nip19 } from "nostr-tools";
import { makeProfileEvent } from "@/utils/nostr-account";
import BookmarksCard from "@/components/Bookmarks/Card";

export enum LoginMethod {
  Extension = "extension",
  Remote = "remote",
  SecretKey = "secret-key",
}

export default function TabTwoScreen() {
  const { ndk } = useNDK();
  const sessionLogin = useNDKSessionLogin();
  const sessionLogout = useNDKSessionLogout();
  const currentUserProfile = useCurrentUserProfile();

  const [secretKey, setSecretKey] = useState<string>();
  const [generatedKey, setGeneratedKey] = useState<string>();

  const logUserIn = useCallback(async () => {
    if (!ndk || !secretKey) return;
    try {
      const signer = new NDKPrivateKeySigner(secretKey);
      await signer.user();
      await sessionLogin(signer, true);

      if (generatedKey === secretKey) {
        const profileEvent = new NDKEvent(ndk);
        const { content, created_at, kind, tags } = makeProfileEvent({
          name: "bitbybit",
          picture:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAYAAACohjseAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAOKADAAQAAAABAAAAOAAAAAANV2hTAAAIuElEQVRoBe1av28TWRAeQxAGjNgDJFvopCwiSKY5fNJJUCDFqXCZ6+jwdZTJX4BTXkVOoj+no7iCdKHKpgtVvBJFkIKylkBspCA2yMjOKSff983yfF6z3jghNhzKSM+7++b9mHkzb755LxE5puMV+KZXIJUkXQWUxN+H56F7dZ82Q2eP7TPDw334SWwHzGpSg1HwYhXEyj/C5IX79+8fWoZ3794V0HkZZeFrWjJWQSqHUrRtG49Dk4WeRZSVQ49wBB1Pdo+Bla4Ui8VlWM6enp4GKyVBsCjPn9/A+5xY1q/iuj/Iy5e7YttXE3nU68yZBxy+WCgUOO6K4zgeK0ZJqiD0siDA7StXrkxevHixkM/vSibzGgq40mrlZG8vI+m0r3Lxe2ysod+D8HZ3WxgjLalUyr1z50561EoaF9X9cv36dYGiUGQKxYG1HLlwoSaFwox4Xhnf83Lz5gwsWZOVlcF4llVG+7LUarVHzWaTi5QYudngKGmMbnn+/PnxS5cucZWhiIfxiyg2isjubk6V29nhGohsbZVg2fD9ILxcLgdFLeF8OtDwfhxM4ZjhU/hoc2LsE1M31CdcdKjjY/A56FQxk6iLZjIZuN5NUzfU5/j4+FDHX1hYILZNosyi1FTBsbExdZ+hzvxpcHrLkMnG+Cw60Qm8dNEc3lMIJn8giKzoexD8rO+e99v/gmfbntBBbVuTjPZJRM2K2YOt1ro0Gm8UGg4CBYeFEBEP8zXkzZtf5MOHs4CeVdne/lHevv1JdnZq8vr1C0DShJw9+/fAsMR+29sbiNqCYCiiLgrTKPl+Ser1GweGgsNCiOMU4R1lzN1AqUEovpNq4jg+CnK95ceALqQNA8ISlVpf5xghaRS1YU/mnUHwFGXR8Ib+dF0LSlka4OhF9Xod3tMS36dyjpYnT0py61ZuYFlclwtVk2oV/uGJRPagZbnw3Srco4DJyvpOUOc76ah5Bk8JUUwwbCw08bKbQq8aXBYzphmjx0XvAsgtyWaXZHy8qpkL9xezF3ZkJnOUvGYzj1XOy6tXr7CoO0amyPPatceYPzOwLM2mr5Yzg0QsyNySilApWo7vzSYzEOxY0FHzTHBioAm4eWIok9k4kCxmTDNUxIK2vQA3qehquW5BJieLqhQ3OC3K72q1DJedRn8HE1tY+XgeJ1hcrPAB4n5in7Afa/7j8as/0WtSqXhZyOuVs16vYjCWkCIKtlpZbPKCnD7ta5JNi9GqTLi5+T3PhlI2eobZyKlTp3Tl0+k06qK8cPjkXwYVD5Egn8/3bXju3AbmD73HyMLGlC1OzkQLJsGECemMtgwGJAqH1AhvDAxljcSGR/5+NDc3B4+oah7cG1xM34mJx+CPACZcNwzpRkEqZ0K6EYZChtY0NclPhnPXdRUWOFa5XNZFo9LMSFju3i19FlmTRu2FiYiLEiYsK4yedAGzB+nrQeBhXJaQ6F4X4DsM74Yo7NbWlvnc90l44M3B1NSUYh4VZLBxgIGVisjDh4IFYPIRlYXxgJAVyhXlBUEV89Y6c0eA3vdXIeBzhQL6MvGPT0LD6moeVxd5walcLl++rIIcxoK0miFamyWbzepzdnZWU7eNjQ158KCkhXP3ysLFJ1bH8VZXfcjpw/VjgD4JJszm7Q7pYeDx1K2Myxrh+z1pIVOYsbAfgww9gcpTOVKSLORTScrUC2dGTrYhRVw0CSbqdQ/NPRWCHUkUjvvFEF3M/hSATALPNiyGus6ipkr5pp+ppAtOToZu2AsFBrKOFCYAeYp7XGFakdRq+Vj5cLW54qw3ypioSGuZOvbhvuNJhQDOPr392IYUWjAXCwXk04KDwAQ2c6UNK7RJm5ubbWzw9vv3BXyJvq+tzev75mZZvyFgG+NrgXJ9eWzHsWDVTnv2Y13SmGZs9ttPljg5l5eljQDVhiPpvBEXDVOyRV0drhBdgcTjEInf09MFtQJdKJvlhVTpM1632yoTP6VSGO7jxrx9m+lgUd2b+3JpaUn3FttSjn6yxPF4HuyOoieMAHwOcpqggtxrDOH37uUiJw3D6x7TvFNB9uPCcCG7Tyg8DjHIkM92JLZh24OebKh0N0Us6PtHc5ronsC8J50KPn7knt4zTfXJrIoYeNDTy0hOExFJP30knQp4c95LYZCJhwK2paUGgYmIixImmL3QfVZWHH2nm/CdNChPG/f8MKT3G5PJfC9x3kHnYzsjp3F9M17ERZNOE+zAVYsLzb08ERuQcRmYGSDPDE8a58697nsq+OcNXBRYGQDo9wBDNgZMA0KC4MthIqJg0mniIBdLIhVkJCIzM7RMeNKYmOCpwYu9PGr8NYPAh7sUrhSojJLTPVg+8AUYYHd4l07PnvmwGM+NZfGRYy7lsjzraimXZ+FGNRypKH5I9RUYzoEyOVgK7euwYhowkQVMuIWC1FAQWAFPnzoM8HDd6KVTBOjb7YoCd602ryBLsCeYEnAJ9PxO4hWLBPWKtp9fW0Nr9MCQwHeUIorWdMasAswrqNtcXkbLtvZbm0digTrWs/08vjk/Kjv9kmTBjUN/oP9SmAhTuD2Zwd85Gi/g/VMQ0aPjuSg+Co8/8xr9eJHVzCHZZuUsiiVyM5iRbaR7C/g07poEL3EQMlSYMOG+hsR1g6HfgaQeNoWq0cIzDFTmIquT+VMbBzpiH45h83psh0JKgpeRw0SY6oWC9fuNhHTs1f0oCV7i4GyoMGEsmCQ0oYYgTuzrWDChw8gunQaBiUaDvmacK15qWsT8WRwwJ+vxzTq1I7t06syY8LKwUABEWGL/6UlrPSv+7yUkzYsoTwEfPPulNUk3QxDYA4T1nP8EwH4LMHJVfFj3GTAwsMBD+dJLpyOFiSQIGRWvFyb00imdDgC2dC9PS6Mxof86wqDBfcVv7heWb53HWwaWahXaQB1VMFQMNd8RGQWNSkW8aObwHT2pU+dWjaHPYcV3RMnh/DtS9FiV4xU4XoGvuAL/AuFP7c8exWoQAAAAAElFTkSuQmCC",
        });
        profileEvent.kind = kind;
        profileEvent.tags = tags;
        profileEvent.content = content;
        profileEvent.created_at = created_at;
        
        await profileEvent.publish();
      }
    } catch (error) {
      console.log("login failed", error);
    }
  }, [secretKey, ndk, sessionLogin]);

  const logUserOut = () => {
    sessionLogout();
    setSecretKey(undefined);
    setGeneratedKey(undefined);
  };

  const handleGenerateKey = async () => {
    const newSecKey = generateSecretKey();
    const hexKey = nip19.nsecEncode(newSecKey);
    setGeneratedKey(hexKey);
    setSecretKey(hexKey);
  };

  return (
    <ScrollView
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="always"
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {!currentUserProfile ? (
        <>
          <InsetCard
            contentContainerStyle={{ paddingHorizontal: 0, paddingVertical: 0 }}
          >
            <TextInput
              style={{
                backgroundColor: "white",
                textAlign: "right",
                fontSize: 26,
                padding: 16,
              }}
              autoComplete="current-password"
              autoCapitalize="none"
              autoFocus
              onChange={(e) => setSecretKey(e.nativeEvent.text)}
              value={secretKey}
            />
          </InsetCard>
          <BasicCard>
            <Pressable disabled={!secretKey} onPress={logUserIn}>
              <MonoText
                style={[
                  styles.title,
                  styles.accountButton,
                  !secretKey ? { color: "#A0A0A0" } : {},
                ]}
              >
                <MonoText
                  style={[
                    { textDecorationLine: "underline" },
                    !secretKey ? { color: "#A0A0A0" } : {},
                  ]}
                >
                  L
                </MonoText>
                ogin with Private Key
              </MonoText>
            </Pressable>
          </BasicCard>
          <BasicCard>
            <Pressable onPress={handleGenerateKey}>
              <MonoText style={[styles.title, styles.accountButton]}>
                <MonoText style={{ textDecorationLine: "underline" }}>
                  C
                </MonoText>
                reate New Private Key
              </MonoText>
            </Pressable>
          </BasicCard>
        </>
      ) : (
        <>
          <BasicCard>
            <PaddedCard>
              <View style={{ gap: 20 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <InsetCard
                      style={{
                        width: 50,
                        height: 50,
                      }}
                      contentContainerStyle={{
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        justifyContent: "flex-start",
                      }}
                    >
                      <Image
                        height={50}
                        width={50}
                        source={{
                          uri: currentUserProfile?.picture ?? "",
                        }}
                      />
                    </InsetCard>
                    <View
                      style={{
                        alignItems: "flex-start",
                        justifyContent: "center",
                      }}
                    >
                      <MonoText style={[styles.title]}>
                        @{currentUserProfile?.name}
                      </MonoText>
                      <MonoText style={[styles.title]}>
                        {currentUserProfile?.displayName}
                      </MonoText>
                    </View>
                  </View>
                  <BasicCard contentContainerStyle={styles.buttonContainer}>
                    <Pressable onPress={logUserOut}>
                      <View style={styles.authButton}>
                        <Image
                          source={require("../../assets/images/Medium/Settings.png")}
                        />
                        <MonoText>Logout</MonoText>
                      </View>
                    </Pressable>
                  </BasicCard>
                </View>
                <InsetCard>
                  <MonoText style={[styles.title]}>
                    {currentUserProfile?.about}
                  </MonoText>
                  <MonoText style={[styles.title]}>
                    {currentUserProfile?.lud16}
                  </MonoText>
                </InsetCard>
              </View>
            </PaddedCard>
          </BasicCard>
          <BookmarksCard />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    alignItems: "center",
  },
  accountButton: {
    paddingVertical: 16,
  },
  authButton: {
    flex: 1,
    gap: 5,
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  contentContainer: {
    justifyContent: "flex-start",
    gap: 20,
    paddingBottom: 20,
    paddingTop: 20,
    paddingHorizontal: 16,
  },
  title: {
    color: Colors.light.text,
    fontSize: 16,
    fontWeight: "light",
    textAlign: "center",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
});
