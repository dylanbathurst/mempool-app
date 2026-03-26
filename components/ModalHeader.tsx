import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, SafeAreaView, StyleSheet, View } from "react-native";

const ModalHeader = () => {
  const router = useRouter();
  return (
    <>
      <StatusBar style="light" animated />
      <SafeAreaView style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerRow}>
            <Pressable
              onPress={async () => {
                router.back();
              }}
            >
              <Image
                style={styles.close}
                source={require("../assets/images/Close.png")}
              />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

export default ModalHeader;

const styles = StyleSheet.create({
  close: {
    width: 15,
    height: 15,
  },
  header: {
    // height: 40,
    borderBottomColor: "black",
    borderBottomWidth: 1,
  },
  headerContent: {
    justifyContent: "center",
    borderBottomColor: "#818181",
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingTop: 10,
    marginBottom: 2,
  },
});
