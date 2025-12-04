// app/(tabs)/about.tsx
import { Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: "center",
        backgroundColor: "#13312A", // DARK GREEN
      }}
    >
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginBottom: 10,
          color: "#F6E9CA", // LIGHT CREAM
        }}
      >
        Islamic Playlist
      </Text>

      <Text
        style={{
          fontSize: 16,
          lineHeight: 24,
          color: "#C69A72", // GOLD-BROWN TEXT
        }}
      >
        Islamic Playlist is an application designed to bring together various
        Qur'an recitations, surahs, and reciters in a clean, simple, and modern
        interface. Built with love and dedication to help Muslims listen and
        learn with ease.
      </Text>

      <Text
        style={{
          marginTop: 20,
          fontSize: 14,
          color: "#F6E9CA", // MED GREEN FOOTER TEXT
        }}
      >
        © {new Date().getFullYear()} Islamic Playlist. All rights reserved.
      </Text>
    </View>
  );
}
