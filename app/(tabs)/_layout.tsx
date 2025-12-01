import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="reciters"
        options={{
          title: "Reciters",
          tabBarIcon: () => <Text>🎤</Text>,
        }}
      />

      <Tabs.Screen
        name="surahs"
        options={{
          title: "Surahs",
          tabBarIcon: () => <Text>📖</Text>,
        }}
      />

      <Tabs.Screen
        name="player"
        options={{
          title: "Player",
          tabBarIcon: () => <Text>▶️</Text>,
        }}
      />
    </Tabs>
  );
}
