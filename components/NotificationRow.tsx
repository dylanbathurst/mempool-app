import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { InsetCard } from "./Card";
import { MonoText } from "./StyledText";
import { FC, useEffect, useState } from "react";

const NotificationRow: FC<{
  value: number;
  label: string;
  subscribed?: boolean;
  onPress: () => void;
}> = ({ label, subscribed, onPress }) => {
  const [selected, setSelected] = useState(subscribed || false);
  useEffect(() => {
    setSelected(subscribed || false);
  }, [subscribed]);
  return (
    <InsetCard>
      <TouchableOpacity
        onPress={onPress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <MonoText>{label}</MonoText>

          <View style={styles.checkboxContainer}>
            <InsetCard
              style={{
                flex: 1,
                paddingVertical: 0,
                paddingHorizontal: 0,
              }}
              contentContainerStyle={styles.checkbox}
            >
              {selected && (
                <Image
                  style={styles.check}
                  source={require("../assets/images/Check.png")}
                />
              )}
            </InsetCard>
          </View>
        </View>
      </TouchableOpacity>
    </InsetCard>
  );
};

export default NotificationRow;

const styles = StyleSheet.create({
  checkboxContainer: {
    width: 18,
    height: 18,
    alignSelf: "flex-end",
    padding: 0,
    margin: 0,
  },
  checkbox: {
    backgroundColor: "white",
    padding: 0,
    margin: 0,
    paddingVertical: 0,
    paddingHorizontal: 0,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  check: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
  },
});
