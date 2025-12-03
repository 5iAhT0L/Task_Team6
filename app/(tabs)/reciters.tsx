import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { getReciters } from "@/services/quranAPI";
import { ReciterItem } from "@/DTO/reciterDTO";
import { useRouter } from "expo-router";

export default function Reciters() {
  const [reciters, setReciters] = useState<ReciterItem[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function load() {
      try {
        const data = await getReciters();
        setReciters(data.reciters);
      } catch (err) {
        console.log("Error loading reciters:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 10 }}>Loading reciters...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold", marginBottom: 20 }}>
        Reciters
      </Text>

      {reciters.map((reciter) => (
        <TouchableOpacity
          key={reciter.id}
          style={{
            padding: 20,
            backgroundColor: "white",
            borderRadius: 10,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "#ddd",
          }}
          onPress={() =>
            router.push({
              pathname: "/(tabs)/surahs",
              params: { reciterId: reciter.id },
            })
          }
        >
          <Text style={{ fontSize: 18, fontWeight: "600" }}>
            {reciter.name}
          </Text>

          <Text style={{ color: "#777", marginTop: 5 }}>
            {reciter.style?.name || "Unknown style"}
          </Text>

          <Text style={{ color: "#888", marginTop: 2 }}>
            Qirā’ah: {reciter.qirat?.name || "Unknown"}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
