import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { BasicCard, CardTitle, PaddedCard } from "../Card";
import { MonoText } from "../StyledText";
import { satToBtc, shorten } from "@/helpers";
import InsetDataRow from "../InsetDataRow";
import { formatDistance, fromUnixTime } from "date-fns";
import _ from "lodash";
import { FC } from "react";
import { Block } from "@mempool/mempool.js/lib/interfaces/bitcoin/blocks";

type BlockMeta = any; // Mempool.js doesn't have a type for this yet
interface BlockHeaderProps {
  block?: Block;
  blockMeta?: BlockMeta;
}
const BlockHeader: FC<BlockHeaderProps> = ({ block, blockMeta }) => {
  const router = useRouter();

  const handleBlockNav = (hashOrHeight: number | string) => {
    router.navigate({
      params: {
        hash: hashOrHeight,
      },
      pathname: `/block/[hash]`,
    });
  };

  if (!block) {
    return null;
  }

  return (
    <View style={styles.header}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          gap: 14,
          flex: 1,
        }}
      >
        <BasicCard style={{ flex: 1 }}>
          <Pressable onPress={() => handleBlockNav(block.previousblockhash)}>
            <View style={styles.prevBlock}>
              <Image
                style={{ height: 16, width: 16 }}
                source={require("../../assets/images/Small/ChevronLeft.png")}
              />
              <MonoText>Previous</MonoText>
            </View>
          </Pressable>
        </BasicCard>
        <BasicCard style={{ flex: 1 }}>
          <Pressable onPress={() => handleBlockNav(block.height + 1)}>
            <View style={styles.nextBlock}>
              <MonoText>Next</MonoText>
              <Image
                style={{ height: 16, width: 16 }}
                source={require("../../assets/images/Small/ChevronRight.png")}
              />
            </View>
          </Pressable>
        </BasicCard>
      </View>
      <BasicCard>
        <PaddedCard>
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
                {block.height}
              </MonoText>
              <MonoText
                style={{
                  color: "black",
                  fontWeight: "400",
                  fontSize: 14,
                  letterSpacing: 2,
                }}
              >
                {block && shorten(block.id, 6)}
              </MonoText>
            </View>
          </CardTitle>
          <View style={{ gap: 10 }}>
            <InsetDataRow
              prefix={"Mined"}
              suffix={formatDistance(
                fromUnixTime(block.timestamp),
                new Date(),
                {
                  addSuffix: true,
                }
              )}
            />
            <InsetDataRow
              prefix={"Fees"}
              suffix={`${satToBtc(blockMeta?.extras.totalFees)} btc`}
            />
            <InsetDataRow
              prefix={"Subsidy + Fees"}
              suffix={`${satToBtc(blockMeta?.extras.reward)} btc`}
            />
            <InsetDataRow
              prefix={"Miner"}
              suffix={blockMeta?.extras.pool.name}
            />
            <InsetDataRow
              prefix={"Fee Span"}
              suffix={`${Math.round(
                _.first(blockMeta?.extras.feeRange)
              )} - ${Math.round(
                _.last(blockMeta?.extras.feeRange) as number
              )} sat/vB`}
            />
            <InsetDataRow
              prefix={"Transactions"}
              suffix={block.tx_count.toLocaleString()}
            />
            <InsetDataRow
              prefix={"Weight"}
              suffix={`${(block.weight / 1_000_000).toFixed(2)} MWU`}
            />
            <InsetDataRow
              prefix={"Size"}
              suffix={`${(block.size / 1_000_000).toFixed(2)} MB`}
            />
          </View>
        </PaddedCard>
      </BasicCard>
    </View>
  );
};

export default BlockHeader;

const styles = StyleSheet.create({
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
  header: { marginTop: 12, gap: 12 },
  address: {
    fontWeight: "600",
  },
});
