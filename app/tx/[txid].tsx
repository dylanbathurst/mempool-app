import { BasicCard, CardTitle, InsetCard } from "@/components/Card";
import PrimaryHeader from "@/components/PrimaryHeader";
import { MonoText } from "@/components/StyledText";
import TransactionRow from "@/components/TransactionRow";
import useTransaction from "@/components/useTransaction";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useMemo } from "react";
import { Image, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useSettings } from "@/providers/UserSettingsProvider";
import InsetDataRow from "@/components/InsetDataRow";
import { satToBtc } from "../../helpers";

const Transaction = () => {
  const { txid } = useLocalSearchParams<{
    txid: string;
  }>();
  const { data } = useTransaction(txid!);
  const { settings, updateSettings } = useSettings();

  const isBookmarked = useMemo(() => {
    return settings.bookmarks.txids.find((tx) => tx.txid === txid);
  }, [settings.bookmarks.txids]);

  const handleBookmark = useCallback(async () => {
    if (!isBookmarked) {
      settings.bookmarks.txids.unshift({ txid, createdAt: Date.now() });
      await updateSettings({
        ...settings,
        bookmarks: {
          ...settings.bookmarks,
          txids: settings.bookmarks.txids,
        },
      });
    } else {
      const newBookmarks = settings.bookmarks.txids.filter(
        (tx) => tx.txid !== txid
      );
      await updateSettings({
        ...settings,
        bookmarks: {
          ...settings.bookmarks,
          txids: newBookmarks,
        },
      });
    }
  }, [settings.bookmarks.txids, txid]);
  return (
    <>
      <PrimaryHeader />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          justifyContent: "flex-start",
          gap: 20,
          paddingHorizontal: 16,
        }}
      >
        <BasicCard contentContainerStyle={styles.txContainer}>
          <CardTitle>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                justifyContent: "space-between",
              }}
            >
              <MonoText
                style={{
                  color: "black",
                  fontWeight: "400",
                  fontSize: 14,
                  letterSpacing: 2,
                }}
              >
                TRANSACTION
              </MonoText>
              <Pressable hitSlop={20} onPress={handleBookmark}>
                <MonoText
                  style={{
                    color: "black",
                    fontWeight: "400",
                    fontSize: 14,
                    letterSpacing: 2,
                  }}
                >
                  {isBookmarked ? (
                    <Image
                      style={styles.bookmark}
                      source={require("../../assets/images/Medium/MyDocuments.png")}
                    />
                  ) : (
                    <Image
                      style={styles.bookmark}
                      source={require("../../assets/images/Small/Folder.png")}
                    />
                  )}
                </MonoText>
              </Pressable>
            </View>
          </CardTitle>
          {data ? (
            <TransactionRow tx={data} />
          ) : (
            <MonoText>No Transaction Found</MonoText>
          )}
        </BasicCard>
        <BasicCard contentContainerStyle={styles.txContainer}>
          <InsetDataRow
            prefix={"Fees"}
            suffix={`${satToBtc(data?.fee || 0)} btc`}
          />
          <InsetDataRow prefix={"Locktime"} suffix={`${data?.locktime}`} />
          <InsetDataRow prefix={"Size"} suffix={`${data?.size} B`} />
          <InsetDataRow
            prefix={"Status"}
            suffix={`${data?.status.confirmed ? "Confirmed" : "Unconfirmed"}`}
          />
          <InsetDataRow prefix={"Version"} suffix={`${data?.version}`} />
          <InsetDataRow prefix={"Weight"} suffix={`${data?.weight} WU`} />
        </BasicCard>
      </ScrollView>
    </>
  );
};

export default Transaction;

const styles = StyleSheet.create({
  bookmark: {
    height: 22,
    width: 22,
  },
  container: {
    paddingTop: 20,
  },
  txContainer: {
    padding: 10,
    gap: 8,
  },
});
