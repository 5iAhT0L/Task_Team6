import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { getReciters } from "@/services/quranAPI";
import { useRouter } from "expo-router";

interface Reciter {
  id: number | string;
  name: string;
  style?: string;
}

export default function Reciters() {
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const router = useRouter();

  useEffect(() => {
    getReciters().then(setReciters);
  }, []);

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

          <Text style={{ color: "#777" }}>{reciter.style || "Reciter"}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
