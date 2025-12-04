// app/(tabs)/favorite.tsx
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { getItem, saveItem } from "../../utils/storage";

export default function FavoriteScreen() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    const data = await getItem("favorites");
    setFavorites(data || []);
  }

  async function removeFavorite(id: string) {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
    await saveItem("favorites", updated);
  }

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#13312A" }}>
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 15,
          color: "#F6E9CA", // GREEN ACCENT
        }}
      >
        Favorites
      </Text>

      {favorites.length === 0 ? (
        <Text style={{ fontSize: 16, color: "#F6E9CA" }}>No favorites yet.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                padding: 15,
                borderWidth: 1,
                borderColor: "#F6E9CA",
                borderRadius: 10,
                marginBottom: 10,
                backgroundColor: "#155446",
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "600", color: "#000" }}>
                {item.title}
              </Text>

              <Text style={{ color: "#555", marginTop: 4 }}>
                {item.reciter}
              </Text>

              <TouchableOpacity
                onPress={() => removeFavorite(item.id)}
                style={{ marginTop: 10 }}
              >
                <Text style={{ color: "#d32f2f", fontWeight: "600" }}>
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}
