import { ScrollView, StyleSheet, View } from "react-native";

import useMempoolData from "../../components/useMempoolData";
import BlocksList from "@/components/BlocksList";
import MempoolFees from "@/components/MempoolFees";
import Transactions from "@/components/Transactions";
import { DashboardShimmer } from "@/components/Loading";
import Difficulty from "@/components/Difficulty";

export default function TabOneScreen() {
  const { blocks, mempoolBlocks, fees, transactions } = useMempoolData();

  const loading = !blocks || !mempoolBlocks || !fees;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {loading ? (
        <DashboardShimmer />
      ) : (
        <>
          <BlocksList mempoolBlocks={[...blocks, ...mempoolBlocks]} />
          <View style={styles.bottomContainer}>
            <MempoolFees fees={fees} />
            <Difficulty />
            {transactions && <Transactions transactions={transactions} />}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bottomContainer: {
    paddingHorizontal: 16,
    gap: 20,
  },
  container: {
    justifyContent: "flex-start",
    gap: 20,
    paddingBottom: 20,
    paddingTop: 20,
  },
});
