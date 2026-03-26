import { Transaction } from "@/types";
import { Pressable, StyleSheet, View } from "react-native";
import { MonoText } from "@/components/StyledText";
import { BasicCard, CardTitle, InsetCard, PaddedCard } from "../Card";
import { useRouter } from "expo-router";

const Transactions = ({ transactions }: { transactions: Transaction[] }) => {
  const router = useRouter();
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
            TRANSACTIONS
          </MonoText>
        </CardTitle>
        <View style={{ gap: 10 }}>
          {transactions.map((tx, i) => {
            const onPress = () => {
              router.navigate({
                params: {
                  txid: tx.txid,
                },
                pathname: "/tx/[txid]",
              });
            };
            return (
              <InsetCard key={i}>
                <Pressable onPress={onPress}>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <MonoText>{`${tx.txid.substring(
                      0,
                      10
                    )}...${tx.txid.substring(59)}`}</MonoText>
                    <MonoText>{tx.rate.toFixed(1)} sat/vB</MonoText>
                  </View>
                </Pressable>
              </InsetCard>
            );
          })}
        </View>
      </PaddedCard>
    </BasicCard>
  );
};

export default Transactions;

const styles = StyleSheet.create({
  label: {
    fontSize: 20,
  },
  fastestFee: {
    fontSize: 50,
    fontWeight: "bold",
  },
  mediumFee: {
    fontSize: 30,
  },
  lowFee: {
    fontSize: 30,
  },
});
