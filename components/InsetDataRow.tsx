import { StyleSheet, View } from "react-native";
import { InsetCard } from "./Card";
import { MonoText } from "./StyledText";
import { FC } from "react";

interface InsetDateRowProps {
  prefix: string | number;
  suffix: string | number;
}
const InsetDataRow: FC<InsetDateRowProps> = ({ prefix, suffix }) => {
  return (
    <InsetCard>
      <View
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <MonoText>{prefix}</MonoText>
        <MonoText>{suffix}</MonoText>
      </View>
    </InsetCard>
  );
};

export default InsetDataRow;

const styles = StyleSheet.create({});
