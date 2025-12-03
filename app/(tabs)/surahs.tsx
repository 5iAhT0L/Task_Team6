import { getChapters } from "@/services/quranAPI";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

// DTO untuk 1 Surah
interface Surah {
  id: number;
  name_simple: string;
  translated_name: { name: string };
}

export default function Surahs() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const router = useRouter();
  const { reciterId } = useLocalSearchParams();

  useEffect(() => {
    getChapters()
      .then((res) => setSurahs(res.chapters))
      .catch(console.error);
  }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold", marginBottom: 20 }}>
        Surahs
      </Text>

      {surahs.map((s) => (
        <TouchableOpacity
          key={s.id}
          style={{
            padding: 18,
            backgroundColor: "#fff",
            borderRadius: 10,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "#ddd",
          }}
          onPress={() =>
            router.push({
              pathname: "/(tabs)/player",
              params: { surahId: s.id, reciterId },
            })
          }
        >
          <Text style={{ fontSize: 18, fontWeight: "600" }}>
            {s.id}. {s.name_simple}
          </Text>

          <Text style={{ color: "#666" }}>{s.translated_name?.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
