import { FC } from "react";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Pressable, SafeAreaView, StyleSheet, View } from "react-native";
import { MonoText } from "../StyledText";
import { BasicCard, InsetCard } from "../Card";
import Checkered from "../Checkered";
import { isAndroid } from "@/helpers";

const TabBar: FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  return (
    <SafeAreaView style={[styles.container]}>
      <View
        style={[styles.innerContainer, { paddingBottom: isAndroid ? 10 : 0 }]}
      >
        {state.routes.map((route, index) => {
          const Icon = descriptors[route.key].options.tabBarIcon;
          const isFocused = state.index === index;
          return (
            <Pressable
              key={route.key}
              style={styles.tab}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={
                descriptors[route.key].options.tabBarAccessibilityLabel
              }
              onPress={() => {
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              }}
            >
              {isFocused ? (
                <InsetCard
                  style={styles.insetCard}
                  contentContainerStyle={styles.insetContent}
                >
                  <Checkered />
                  <View style={styles.textContainer}>
                    {Icon && (
                      <Icon focused={isFocused} size={0} color="black" />
                    )}
                    <MonoText style={{ fontWeight: "500" }}>
                      {descriptors[route.key].options.title ?? route.name}
                    </MonoText>
                  </View>
                </InsetCard>
              ) : (
                <BasicCard
                  style={styles.basicCard}
                  contentContainerStyle={styles.basicContent}
                >
                  <View style={styles.textContainer}>
                    {Icon && (
                      <Icon focused={isFocused} size={0} color="black" />
                    )}
                    <MonoText style={{ fontWeight: "300" }}>
                      {descriptors[route.key].options.title ?? route.name}
                    </MonoText>
                  </View>
                </BasicCard>
              )}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  container: {
    borderTopColor: "#b5b3b3",
    borderTopWidth: 1,
  },
  innerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 5,
    borderTopColor: "#fff",
    borderTopWidth: 1,
    paddingTop: 8,
    paddingHorizontal: 16,
  },
  basicCard: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  basicContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    width: "100%",
  },
  insetCard: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  insetContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    width: "100%",
  },
  tab: {
    flex: 1,
    height: 50,
    flexDirection: "row",
  },
  textContainer: {
    // backgroundColor: "red",
    flex: 1,
    gap: 5,
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
  },
});
