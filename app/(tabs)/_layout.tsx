import { Tabs, useRouter } from "expo-router";
import React from "react";

import IconButton from "@/components/UI/IconButton";
import { GlobalStyles } from "@/constants/styles";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  const router = useRouter();
  return (
    <Tabs
      screenOptions={{
        headerTintColor: "red",
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        tabBarStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        tabBarActiveTintColor: GlobalStyles.colors.accent500,
        headerRight: ({ tintColor }) => (
          <IconButton
            icon="add"
            size={24}
            color={tintColor}
            onPress={() =>
              router.push({
                pathname: "/manage-expance",
              })
            }
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: "Recent Expence",
          title: "Recent Expence",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="all-expence"
        options={{
          headerTitle: "All Expence",
          title: "All Expence",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
