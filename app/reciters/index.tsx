import { ReciterItem } from "@/DTO/reciterDTO";
import { getReciters } from "@/services/quranAPI";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Reciters() {
  const [reciters, setReciters] = useState<ReciterItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load reciters + favorites
  useEffect(() => {
    async function load() {
      try {
        const data = await getReciters();
        setReciters(data.reciters);

        const fav = await AsyncStorage.getItem("favorites");
        if (fav) setFavorites(JSON.parse(fav));
      } catch (err) {
        console.log("Error loading reciters:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  // Toggle favorite reciter
  const toggleFavorite = async (id: number) => {
    let updated: number[] = [];

    if (favorites.includes(id)) {
      updated = favorites.filter((r) => r !== id);
    } else {
      updated = [...favorites, id];
    }

    setFavorites(updated);
    await AsyncStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#C69A72" />
        <Text style={{ marginTop: 10, color: "#F6E9CA" }}>
          Loading reciters...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#13312A" }}>
      {/* HEADER */}
      <View
        style={{
          marginTop: 25,
          flexDirection: "column-reverse",
          gap: 15,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 25,
            fontWeight: "bold",
            color: "#F6E9CA",
          }}
        >
          Reciters
        </Text>

        <TouchableOpacity onPress={() => history.back()}>
          <Text style={{ color: "#C69A72", fontSize: 16 }}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      {reciters.map((reciter) => (
        <View
          key={reciter.id}
          style={{
            marginBottom: 15,
            borderRadius: 12,
            backgroundColor: "#155446",
            borderWidth: 2,
            borderColor: "#C69A72",
            padding: 20,
          }}
        >
          {/* Heart Button */}
          <TouchableOpacity
            onPress={() => toggleFavorite(reciter.id)}
            style={{ position: "absolute", right: 15, top: 15 }}
          >
            <Text style={{ fontSize: 24 }}>
              {favorites.includes(reciter.id) ? "❤️" : "🤍"}
            </Text>
          </TouchableOpacity>

          {/* Open Surahs */}
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/surahs",
                params: { reciterId: reciter.id },
              })
            }
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: "#F6E9CA",
              }}
            >
              {reciter.name}
            </Text>

            <Text style={{ color: "#C69A72", marginTop: 5 }}>
              {reciter.style?.name || "Unknown style"}
            </Text>

            <Text style={{ color: "#F6E9CA", marginTop: 2 }}>
              Qirā’ah: {reciter.qirat?.name || "Unknown"}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}
