import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { FC, useRef, useState } from "react";
import UnConfirmedBlock from "./UnConfirmedBlock";
import ConfirmedBlock from "./ConfirmedBlock";
import { BasicCard } from "../Card";
import { MonoText } from "../StyledText";
import { BlockLoader } from "../Loading";

const viewabilityConfig = {
  viewAreaCoveragePercentThreshold: 65,
};
const BlocksList: FC<{ mempoolBlocks: any[] }> = ({ mempoolBlocks }) => {
  const flatListRef = useRef<FlatList>(null);
  const [pagination, setPagination] = useState(8);
  return (
    <>
      <View style={styles.blockNav}>
        <BasicCard style={{ flex: 1 }}>
          <Pressable
            onPress={() => {
              flatListRef.current?.scrollToIndex({
                animated: true,
                index: Math.max(pagination - 1, 0),
              });
            }}
          >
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
          <Pressable
            onPress={() => {
              flatListRef.current?.scrollToIndex({
                animated: true,
                index: Math.min(pagination + 1, mempoolBlocks.length - 1),
              });
            }}
          >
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

      <FlatList
        ref={flatListRef}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={({ changed }) => {
          const currentIndex = changed.find((item) => item.isViewable === true);
          if (currentIndex && currentIndex.index !== null) {
            setPagination(currentIndex.index);
          }
        }}
        getItemLayout={(data, index) => {
          return {
            length: Dimensions.get("screen").width - 16,
            offset: Dimensions.get("screen").width * index,
            index,
          };
        }}
        pagingEnabled
        initialScrollIndex={8}
        showsHorizontalScrollIndicator={false}
        snapToInterval={Dimensions.get("screen").width}
        snapToAlignment="center"
        decelerationRate={"fast"}
        horizontal
        style={styles.blockChain}
        data={mempoolBlocks}
        ListEmptyComponent={() => {
          return <BlockLoader />;
        }}
        keyExtractor={(item, i) => String(item.height || item.blockSize + i)}
        renderItem={({ item, index }) => {
          return (
            <View style={styles.blockContainer}>
              <View style={[styles.blockContent]}>
                {item.height ? (
                  <ConfirmedBlock block={item} />
                ) : (
                  <UnConfirmedBlock block={item} index={index} />
                )}
              </View>
            </View>
          );
        }}
      />
    </>
  );
};

export default BlocksList;

const styles = StyleSheet.create({
  blockChain: {
    flex: 1,
    width: "100%",
  },
  blockNav: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
  },
  blockContent: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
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
  blockContainer: {
    gap: 10,
    flex: 1,
    width: Dimensions.get("screen").width,
  },
});
