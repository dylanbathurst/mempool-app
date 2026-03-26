import _ from "lodash";
import { Image, StyleSheet, Text, View } from "react-native";
import { InsetCard } from "@/components/Card";
import { satToBtc, shorten } from "@/helpers";
import { FC } from "react";
import { Tx } from "@mempool/mempool.js/lib/interfaces/bitcoin/transactions";
import Confirmations from "./Transactions/Confirmations";

const TransactionRow: FC<{ tx: Tx }> = ({ tx }) => {
  return (
    <>
      <View style={styles.txHeader}>
        <Confirmations status={tx.status} />
        <Text style={styles.txId}>{shorten(tx.txid, 8)}</Text>
      </View>
      <InsetCard style={{ flex: 1 }}>
        <View style={styles.addressContainer}>
          <View style={styles.inputs}>
            {tx.vin.length > 0 &&
              tx.vin.map((input, index) => {
                if (input.is_coinbase) {
                  return (
                    <Text key={input.txid + index} style={styles.address}>
                      coinbase tx
                    </Text>
                  );
                }
                return (
                  <Text key={input.txid + index} style={styles.address}>
                    {shorten(input.prevout.scriptpubkey_address, 6)}
                  </Text>
                );
              })}
          </View>
          <View style={styles.arrow}>
            <Image
              source={require("../assets/images/Small/ArrowFilledRight.png")}
            />
          </View>
          <View style={styles.outputs}>
            {tx.vout.length > 0 &&
              tx.vout.map((output, index) => {
                if (!output.scriptpubkey_address) {
                  return (
                    <View
                      key={output.scriptpubkey + index}
                      style={styles.output}
                    >
                      <Text style={styles.address}>
                        {output.scriptpubkey_type}
                      </Text>
                    </View>
                  );
                }
                return (
                  <View
                    key={output.scriptpubkey_address + index}
                    style={styles.output}
                  >
                    <Text style={styles.address}>
                      {shorten(output.scriptpubkey_address, 6)}
                    </Text>
                    <Text style={styles.value}>
                      {satToBtc(output.value)} btc
                    </Text>
                  </View>
                );
              })}
          </View>
        </View>
      </InsetCard>
    </>
  );
};

export default TransactionRow;

const styles = StyleSheet.create({
  txId: {
    fontSize: 12,
  },
  value: {
    fontSize: 12,
  },
  prevBlock: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    gap: 8,
  },
  nextBlock: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 8,
    gap: 8,
  },
  address: {
    fontWeight: "600",
  },
  inputs: {
    flex: 2,
  },
  outputs: {
    flex: 2,
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    gap: 6,
  },
  output: {
    alignItems: "flex-end",
  },
  arrow: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  addressContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  header: {},
  listContainerStyles: {
    gap: 10,
  },
  txHeader: {
    justifyContent: "space-between",
    flexDirection: "row",
  },
});
