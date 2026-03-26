import { Dimensions, StyleSheet, View } from "react-native";
import { MonoText } from "../StyledText";
import { BasicCard, CardTitle, InsetCard, PaddedCard } from "../Card";

const UnConfirmedBlock = ({ block, index }: { block: any; index: number }) => {
  return (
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
              MEMPOOL STATS
            </MonoText>
            <MonoText style={styles.blockValue}>
              {index === 8 ? "next block" : "future blocks"}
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
                ~{Math.round(block.medianFee)} sat/vB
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
                {Math.round(block.feeRange[0])} -{" "}
                {Math.round(block.feeRange[block.feeRange.length - 1])} sat/vB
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
                {(block.blockSize / 1000000).toFixed(2)} MB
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
                {block.nTx.toLocaleString()}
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
              <MonoText style={styles.blockMetaText}>Est. completion</MonoText>
              <MonoText style={styles.blockValue}>
                In ~{(index - 7) * 10} min
              </MonoText>
            </View>
          </InsetCard>
        </View>
      </PaddedCard>
    </BasicCard>
  );
};

export default UnConfirmedBlock;

const styles = StyleSheet.create({
  text: {
    backgroundColor: "transparent",
    fontSize: 15,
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
