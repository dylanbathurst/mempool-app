import { useLocalSearchParams, useRouter } from "expo-router";
import _ from "lodash";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BasicCard, CardTitle } from "@/components/Card";
import useBlockInfo, {
  fetchBlockTxs,
  QueryKey,
} from "@/components/useBlockInfo";
import { MonoText } from "@/components/StyledText";
import PrimaryHeader from "@/components/PrimaryHeader";
import TransactionRow from "@/components/TransactionRow";
import BlockHeader from "@/components/Blocks/BlockHeader";
import { Block } from "@mempool/mempool.js/lib/interfaces/bitcoin/blocks";

const BlockHash = () => {
  const { hash } = useLocalSearchParams<{
    hash: string;
  }>();
  const router = useRouter();
  const { bottom } = useSafeAreaInsets();
  const { block, blocks } = useBlockInfo(hash);

  const {
    data: txs,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [QueryKey.BlockTxs, block?.id],
    meta: { hash: block?.id },
    queryFn: ({ meta, pageParam }) => fetchBlockTxs({ meta, pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages, lastPageParam) => {
      if (lastPage.length === 0) {
        return undefined;
      }
      return lastPageParam + 1;
    },
  });

  const transactions = txs?.pages.flatMap((page) => page);

  return (
    <View>
      <PrimaryHeader />
      <FlatList
        ListHeaderComponent={
          <BlockHeader block={block} blockMeta={_.first(blocks)} />
        }
        ListFooterComponent={
          <View>{isFetchingNextPage && <ActivityIndicator />}</View>
        }
        data={transactions}
        onEndReached={() => fetchNextPage()}
        onEndReachedThreshold={0.5}
        keyExtractor={(item) => item.txid}
        renderItem={({ item, index }) => {
          const onPress = () => {
            router.navigate({
              pathname: "/tx/[txid]",
              params: {
                txid: item.txid,
              },
            });
          };
          return (
            <Pressable onPress={onPress} key={item.txid}>
              <BasicCard contentContainerStyle={styles.txContainer}>
                {index === 0 && (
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
                        TRANSACTIONS
                      </MonoText>
                    </View>
                  </CardTitle>
                )}
                <TransactionRow tx={item} />
              </BasicCard>
            </Pressable>
          );
        }}
        contentContainerStyle={[
          styles.listContainerStyles,
          { paddingBottom: bottom },
        ]}
      />
    </View>
  );
};

export default BlockHash;

const styles = StyleSheet.create({
  txId: {
    fontSize: 12,
  },
  address: {
    fontWeight: "600",
  },
  listContainerStyles: {
    gap: 10,
    paddingHorizontal: 16,
  },
  txContainer: {
    padding: 10,
    gap: 8,
  },
});
