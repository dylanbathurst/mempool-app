import { MempoolFees as MempoolFeesType } from "@/types";
import { StyleSheet, View } from "react-native";
import { MonoText } from "../StyledText";
import { BasicCard, CardTitle, InsetCard, PaddedCard } from "../Card";

const MempoolFees = ({ fees }: { fees: MempoolFeesType }) => {
  return (
    <BasicCard>
      <PaddedCard>
        <CardTitle>
          <MonoText
            style={{
              color: "black",
              fontWeight: "400",
              fontSize: 14,
              letterSpacing: 2,
            }}
          >
            TRANSACTION FEES
          </MonoText>
        </CardTitle>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <InsetCard style={{ flex: 1 }}>
            <View style={styles.priority}>
              <MonoText style={{ fontWeight: "500", opacity: 0.5 }}>
                LOW
              </MonoText>
              <MonoText
                style={{ fontWeight: "500", fontSize: 32, color: "#800000" }}
              >
                {fees.economyFee}
              </MonoText>
              <MonoText style={{ fontWeight: "400", fontSize: 14 }}>
                sat/vB
              </MonoText>
            </View>
          </InsetCard>
          <InsetCard style={{ flex: 1 }}>
            <View style={styles.priority}>
              <MonoText style={{ fontWeight: "500", opacity: 0.5 }}>
                MEDIUM
              </MonoText>
              <MonoText
                style={{ fontWeight: "500", fontSize: 32, color: "#8B4C00" }}
              >
                {fees.halfHourFee}
              </MonoText>
              <MonoText style={{ fontWeight: "400", fontSize: 14 }}>
                sat/vB
              </MonoText>
            </View>
          </InsetCard>
          <InsetCard style={{ flex: 1 }}>
            <View style={styles.priority}>
              <MonoText style={{ fontWeight: "500", opacity: 0.5 }}>
                HIGH
              </MonoText>
              <MonoText
                style={{ fontWeight: "500", fontSize: 32, color: "#008000" }}
              >
                {fees.fastestFee}
              </MonoText>
              <MonoText style={{ fontWeight: "400", fontSize: 14 }}>
                sat/vB
              </MonoText>
            </View>
          </InsetCard>
        </View>
      </PaddedCard>
    </BasicCard>
  );
};

export default MempoolFees;

const styles = StyleSheet.create({
  title: {
    textAlign: "center",
    paddingBottom: 10,
  },
  container: {
    flex: 1,
    gap: 1,
    paddingVertical: 1,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
  },
  fee: {
    flex: 1,
    aspectRatio: 1,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  priority: {
    flex: 1,
    gap: 20,
    alignItems: "center",
    paddingBottom: 5,
  },
  label: {},
  fastestFee: {
    fontSize: 40,
    fontWeight: "700",
  },
  mediumFee: {
    fontSize: 40,
  },
  lowFee: {
    fontSize: 40,
  },
});
