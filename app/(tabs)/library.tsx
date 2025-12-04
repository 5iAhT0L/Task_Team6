// app/(tabs)/library.tsx
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
} from "react-native";
import { useEffect, useState } from "react";
import { saveItem, getItem } from "../../utils/storage";

export default function LibraryScreen() {
  const [collections, setCollections] = useState<any[]>([]);
  const [newName, setNewName] = useState("");

  useEffect(() => {
    loadCollections();
  }, []);

  async function loadCollections() {
    const data = await getItem("library");
    setCollections(data || []);
  }

  async function createCollection() {
    if (!newName.trim()) return;

    const newCollection = {
      id: Date.now().toString(),
      name: newName,
      items: [],
    };

    const updated = [...collections, newCollection];
    setCollections(updated);
    await saveItem("library", updated);
    setNewName("");
  }

  async function deleteCollection(id: string) {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = collections.filter((c) => c.id !== id);
          setCollections(updated);
          await saveItem("library", updated);
        },
      },
    ]);
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#13312A", // DARK GREEN BACKGROUND
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 15,
          color: "#F6E9CA", // LIGHT CREAM TEXT
        }}
      >
        Library
      </Text>

      <TextInput
        value={newName}
        onChangeText={setNewName}
        placeholder="New collection name"
        placeholderTextColor="#C69A72" // BROWN-GOLD
        style={{
          borderWidth: 1,
          borderColor: "#155446", // MED GREEN
          backgroundColor: "#F6E9CA", // LIGHT CREAM
          borderRadius: 10,
          padding: 12,
          marginBottom: 10,
          color: "#13312A", // DARK GREEN TEXT
        }}
      />

      <TouchableOpacity
        onPress={createCollection}
        style={{
          backgroundColor: "#155446", // MED GREEN
          padding: 14,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: "#F6E9CA", // LIGHT CREAM
            textAlign: "center",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          Create Collection
        </Text>
      </TouchableOpacity>

      <FlatList
        data={collections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 15,
              borderWidth: 1,
              borderColor: "#C69A72", // MED GREEN
              backgroundColor: "#155446", // BROWN-GOLD CARD
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#F6E9CA", // DARK TEXT
              }}
            >
              {item.name}
            </Text>

            <Text style={{ color: "#F6E9CA", marginTop: 4 }}>
              {item.items.length} items
            </Text>

            <TouchableOpacity
              onPress={() => deleteCollection(item.id)}
              style={{ marginTop: 10 }}
            >
              <Text
                style={{
                  color: "#F6E9CA", // LIGHT CREAM
                  fontWeight: "600",
                  textDecorationLine: "underline",
                }}
              >
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
