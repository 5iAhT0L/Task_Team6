import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Player() {
  const { surahId, reciterId } = useLocalSearchParams();

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>
        Player Screen
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Surah ID: {surahId}
      </Text>
      <Text style={{ fontSize: 18, marginBottom: 40 }}>
        Reciter ID: {reciterId}
      </Text>

      {/* Play Button */}
      <TouchableOpacity
        style={{
          backgroundColor: "#4CAF50",
          paddingVertical: 20,
          paddingHorizontal: 50,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "white", fontSize: 22 }}>▶ PLAY</Text>
      </TouchableOpacity>
    </View>
  );
}
