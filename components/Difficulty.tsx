import { StyleSheet, View } from "react-native";
import { BasicCard, CardTitle, InsetCard, PaddedCard } from "./Card";
import useDifficulty from "./useDifficulty";
import { MonoText } from "./StyledText";
import { formatDistance } from "date-fns";

const Difficulty = () => {
  const { data } = useDifficulty();
  if (!data) return null;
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
            DIFFICULTY
          </MonoText>
        </CardTitle>
        <View style={styles.contentContainer}>
          <InsetCard>
            <View style={styles.row}>
              <MonoText>Progress</MonoText>
              <MonoText>{Math.round(data?.progressPercent || 0)}%</MonoText>
            </View>
          </InsetCard>
          <InsetCard>
            <View style={styles.row}>
              <MonoText>Next Adjustment</MonoText>
              <MonoText>
                {formatDistance(data?.estimatedRetargetDate, new Date())}
              </MonoText>
            </View>
          </InsetCard>
          <InsetCard>
            <View style={styles.row}>
              <MonoText>Estimated Adjustment</MonoText>
              <MonoText>{data.difficultyChange.toFixed(2)}%</MonoText>
            </View>
          </InsetCard>
          <InsetCard>
            <View style={styles.row}>
              <MonoText>Last Adjustment</MonoText>
              <MonoText>{data.previousRetarget.toFixed(2)}%</MonoText>
            </View>
          </InsetCard>
          <InsetCard>
            <View style={styles.row}>
              <MonoText>Blocks until adjustment</MonoText>
              <MonoText>{data.remainingBlocks}</MonoText>
            </View>
          </InsetCard>
        </View>
      </PaddedCard>
    </BasicCard>
  );
};

export default Difficulty;

const styles = StyleSheet.create({
  contentContainer: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
