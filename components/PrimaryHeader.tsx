import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PrimaryHeader = () => {
  const { top } = useSafeAreaInsets();
  return (
    <>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={[styles.headerRow, { paddingTop: top }]}>
            <Image source={require("../assets/images/logo.png")} />
          </View>
        </View>
      </View>
    </>
  );
};
export default PrimaryHeader;

const styles = StyleSheet.create({
  header: {
    height: 106,
    borderBottomColor: "black",
    borderBottomWidth: 1,
  },
  headerContent: {
    flex: 1,
    justifyContent: "center",
    borderBottomColor: "#818181",
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 2,
    backgroundColor: "#000080",
    flex: 1,
  },
});
