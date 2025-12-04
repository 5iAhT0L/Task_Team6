import { getChapters } from "@/services/quranAPI";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Surah {
  id: number;
  name_simple: string;
  translated_name: { name: string };
}

export default function Surahs() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const router = useRouter();
  const { reciterId } = useLocalSearchParams();

  // Load surahs + favorites
  useEffect(() => {
    async function load() {
      try {
        const res = await getChapters();
        setSurahs(res.chapters);

        const fav = await AsyncStorage.getItem("favorite_surahs");
        if (fav) setFavorites(JSON.parse(fav));
      } catch (e) {
        console.error(e);
      }
    }

    load();
  }, []);

  const toggleFavoriteSurah = async (id: number) => {
    let updated = [];

    if (favorites.includes(id)) {
      updated = favorites.filter((s) => s !== id);
    } else {
      updated = [...favorites, id];
    }

    setFavorites(updated);
    await AsyncStorage.setItem("favorite_surahs", JSON.stringify(updated));
  };

  return (
    <ScrollView
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#13312A", // 🌑 Dark background
      }}
    >
      {/* HEADER */}
      <View
        style={{
          marginTop: 25,
          flexDirection: "column",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => history.back()}
          style={{ marginBottom: 20, marginTop: -10 }}
        >
          <Text style={{ color: "#C69A72", fontSize: 18 }}>← Back</Text>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 26,
            fontWeight: "bold",
            marginBottom: 20,
            color: "#F6E9CA", // Cream
          }}
        >
          Surahs
        </Text>
      </View>

      {/* LIST */}
      {surahs.map((s) => (
        <View
          key={s.id}
          style={{
            backgroundColor: "#155446", // Deep Green
            padding: 18,
            borderRadius: 12,
            marginBottom: 15,
            borderWidth: 2,
            borderColor: "#C69A72", // Brown/Gold border
          }}
        >
          {/* Favorite Button */}
          <TouchableOpacity
            onPress={() => toggleFavoriteSurah(s.id)}
            style={{ position: "absolute", top: 15, right: 15 }}
          >
            <Text style={{ fontSize: 24 }}>
              {favorites.includes(s.id) ? "❤️" : "🤍"}
            </Text>
          </TouchableOpacity>

          {/* Navigate to Player */}
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/player",
                params: { surahId: s.id, reciterId },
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
              {s.id}. {s.name_simple}
            </Text>

            <Text style={{ color: "#C69A72", marginTop: 4 }}>
              {s.translated_name?.name}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}
