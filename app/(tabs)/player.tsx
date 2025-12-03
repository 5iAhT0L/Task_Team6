import { getAudioByReciter } from "@/services/quranAPI";
import { useAudioPlayer } from "expo-audio";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Player() {
  const { surahId, reciterId } = useLocalSearchParams();

  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const player = useAudioPlayer(audioUrl);

  useEffect(() => {
    async function loadAudio() {
      if (!surahId || !reciterId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getAudioByReciter(Number(reciterId));
        const audio = data.audio_files.find(
          (item) => item.chapter_id === Number(surahId)
        );
        if (audio) {
          setAudioUrl(audio.audio_url);
        } else {
          console.log("Audio not found for this surah");
          setAudioUrl(null);
        }
      } catch (err) {
        console.log("Error fetching audio:", err);
        setAudioUrl(null);
      } finally {
        setLoading(false);
      }
    }
    loadAudio();
  }, [surahId, reciterId]);

  function playAudio() {
    if (!audioUrl) {
      Alert.alert("Error", "No audio URL");
      return;
    }
    try {
      player.play();
    } catch (err) {
      console.log("Error calling play:", err);
    }
  }

  function pauseAudio() {
    if (!audioUrl) {
      Alert.alert("Error", "No audio URL");
      return;
    }
    try {
      player.pause();
    } catch (err) {
      console.log("Error calling play:", err);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ textAlign: "center", fontSize: 24, fontWeight: "bold" }}>
        Player Screen
      </Text>

      <Text style={{ textAlign: "center", marginTop: 10 }}>
        Surah ID: {surahId} — Reciter ID: {reciterId}
      </Text>

      <TouchableOpacity
        onPress={pauseAudio}
        style={{
          marginTop: 40,
          backgroundColor: "#1f8",
          padding: 15,
          borderRadius: 10,
          alignSelf: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 18 }}>▶ Pause</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : audioUrl ? (
        <TouchableOpacity
          onPress={playAudio}
          style={{
            marginTop: 40,
            backgroundColor: "#1f8",
            padding: 15,
            borderRadius: 10,
            alignSelf: "center",
          }}
        >
          <Text style={{ color: "white", fontSize: 18 }}>▶ Play</Text>
        </TouchableOpacity>
      ) : (
        <Text style={{ textAlign: "center", marginTop: 40 }}>
          Audio not available
        </Text>
      )}
    </View>
  );
}
