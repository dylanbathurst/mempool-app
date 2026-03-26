import React from "react";
import { Tabs } from "expo-router";

import { useClientOnlyValue } from "@/components/useClientOnlyValue";
import PrimaryHeader from "@/components/PrimaryHeader";
import TabBar from "@/components/TabBar";
import { Image } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: "transparent",
        },
        headerTitle: "",
        headerShadowVisible: false,
        headerShown: useClientOnlyValue(false, true),
        header: () => <PrimaryHeader />,
      }}
    >
      <Tabs.Screen
        name="blockStats"
        options={{
          title: "Mempool",
          tabBarIcon: () => (
            <Image source={require("../../assets/images/Small/Stats.png")} />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications/index"
        options={{
          title: "Notifs",
          tabBarIcon: () => (
            <Image source={require("../../assets/images/Small/Sound.png")} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: () => (
            <Image source={require("../../assets/images/Small/About.png")} />
          ),
        }}
      />
    </Tabs>
  );
}
