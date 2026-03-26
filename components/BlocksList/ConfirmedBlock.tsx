import { Dimensions, Pressable, StyleSheet, View } from "react-native";
import { MonoText } from "../StyledText";
import { fromUnixTime, formatDistance } from "date-fns";
import { BasicCard, CardTitle, InsetCard, PaddedCard } from "../Card";
import { router } from "expo-router";
const ConfirmedBlock = ({ block }: { block: any }) => {
  const onPress = () => {
    router.navigate({
      pathname: "/block/[hash]",
      params: { hash: block.id as string },
    });
  };
  return (
    <Pressable onPress={onPress}>
      <BasicCard style={styles.blockMetaContainer}>
        <PaddedCard>
          <CardTitle>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                width: "100%",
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
                Block #{block.height}
              </MonoText>
              <MonoText style={styles.blockValue}>
                {block.extras.pool.name}
              </MonoText>
            </View>
          </CardTitle>
          <View style={{ gap: 10 }}>
            <InsetCard>
              <View
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <MonoText style={styles.blockMetaText}>Avg. fee</MonoText>
                <MonoText style={styles.blockValue}>
                  ~{Math.round(block.extras.medianFee)} sat/vB
                </MonoText>
              </View>
            </InsetCard>
            <InsetCard>
              <View
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <MonoText style={styles.blockMetaText}>Fee range</MonoText>
                <MonoText style={styles.blockValue}>
                  {Math.round(block.extras.feeRange[0])} -{" "}
                  <MonoText style={styles.blockValue}>
                    {(block.size / 1000000).toFixed(2)}{" "}
                  </MonoText>
                  sat/vB
                </MonoText>
              </View>
            </InsetCard>
            <InsetCard>
              <View
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <MonoText style={styles.blockMetaText}>Block size</MonoText>
                <MonoText style={styles.blockValue}>
                  {(block.size / 1000000).toFixed(2)} MB
                </MonoText>
              </View>
            </InsetCard>
            <InsetCard>
              <View
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <MonoText style={styles.blockMetaText}># Trxs</MonoText>
                <MonoText style={styles.blockValue}>
                  {block.tx_count.toLocaleString()}
                </MonoText>
              </View>
            </InsetCard>
            <InsetCard>
              <View
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <MonoText style={styles.blockMetaText}>Mined</MonoText>
                <MonoText style={styles.blockValue}>
                  {formatDistance(
                    new Date(),
                    new Date(fromUnixTime(block.timestamp))
                  )}{" "}
                  ago
                </MonoText>
              </View>
            </InsetCard>
          </View>
        </PaddedCard>
      </BasicCard>
    </Pressable>
  );
};

export default ConfirmedBlock;

const styles = StyleSheet.create({
  background: {
    position: "absolute",
    left: 0,
    borderRadius: 30,
    right: 0,
    top: 0,
    height: 300,
  },
  blockMetaContainer: {
    width: Dimensions.get("screen").width - 32,
  },
  blockMetaText: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  blockValue: {
    fontWeight: "500",
    fontSize: 14,
  },
  text: {
    backgroundColor: "transparent",
    fontSize: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
});
