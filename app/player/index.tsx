import { getAudioByReciter } from "@/services/quranAPI";
import Slider from "@react-native-community/slider";
import { useAudioPlayer } from "expo-audio";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Player() {
  const { surahId, reciterId } = useLocalSearchParams();

  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // audio logic untouched
  const player = useAudioPlayer(audioUrl);

  const [, forceRender] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      forceRender((x) => x + 1);
    }, 300);
    return () => clearInterval(interval);
  }, []);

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
          (i) => i.chapter_id === Number(surahId)
        );

        setAudioUrl(audio?.audio_url ?? null);
      } catch (err) {
        console.log("Audio fetch error:", err);
        setAudioUrl(null);
      } finally {
        setLoading(false);
      }
    }

    loadAudio();
  }, [surahId, reciterId]);

  function playAudio() {
    if (!audioUrl) {
      Alert.alert("Error", "No audio selected");
      return;
    }
    player?.play();
  }

  function pauseAudio() {
    if (!audioUrl) {
      Alert.alert("Error", "No audio selected");
      return;
    }
    player?.pause();
  }

  function formatTime(seconds?: number | null) {
    if (!seconds && seconds !== 0) return "0:00";
    const sec = Math.floor(seconds || 0);
    const m = Math.floor(sec / 60);
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  const onSeek = async (value: number) => {
    try {
      await player?.seekTo(value);
    } catch (err) {
      console.log("Seek error:", err);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: "center",
        backgroundColor: "#13312A", // Dark green
      }}
    >
      {/* BACK */}
      <TouchableOpacity
        onPress={() => history.back()}
        style={{ marginBottom: 20, marginTop: -10 }}
      >
        <Text style={{ color: "#C69A72", fontSize: 18 }}>← Back</Text>
      </TouchableOpacity>

      {/* COVER */}
      <View style={{ alignItems: "center", marginBottom: 40 }}>
        <Image
          source={{
            uri: "https://placehold.co/600x600/13312A/FFF?text=Quran+Audio",
          }}
          style={{
            width: 260,
            height: 260,
            borderRadius: 12,
            backgroundColor: "#155446",
            borderWidth: 3,
            borderColor: "#C69A72",
          }}
        />
      </View>

      {/* INFO */}
      <Text
        style={{
          textAlign: "center",
          fontSize: 22,
          fontWeight: "bold",
          color: "#F6E9CA",
        }}
      >
        Surah : {surahId}
      </Text>

      <Text
        style={{
          textAlign: "center",
          color: "#C69A72",
          marginTop: 6,
          fontSize: 16,
        }}
      >
        Reciter ID : {reciterId}
      </Text>

      {/* PROGRESS BAR */}
      <View style={{ marginTop: 20, paddingHorizontal: 8 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <Text style={{ color: "#F6E9CA" }}>
            {formatTime(player?.currentTime ?? 0)}
          </Text>
          <Text style={{ color: "#F6E9CA" }}>
            {formatTime(player?.duration ?? 0)}
          </Text>
        </View>

        <Slider
          minimumValue={0}
          maximumValue={player?.duration ?? 1}
          value={player?.currentTime ?? 0}
          minimumTrackTintColor="#C69A72"
          maximumTrackTintColor="#F6E9CA"
          thumbTintColor="#C69A72"
          onSlidingComplete={onSeek}
        />
      </View>

      {/* LOADING / EMPTY / CONTROLS */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#C69A72"
          style={{ marginTop: 25 }}
        />
      ) : !audioUrl ? (
        <Text
          style={{
            textAlign: "center",
            color: "#F6E9CA",
            marginTop: 40,
            fontSize: 18,
          }}
        >
          You haven't selected an audio yet.
        </Text>
      ) : (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 40,
            gap: 40,
          }}
        >
          <TouchableOpacity
            onPress={player.playing ? pauseAudio : playAudio}
            style={{
              width: 70,
              height: 70,
              borderRadius: 35,
              backgroundColor: player.playing ? "#C69A72" : "#155446",
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 3,
              borderColor: "#C69A72",
            }}
          >
            <Text
              style={{ color: "white", fontSize: player.playing ? 24 : 28 }}
            >
              {player.playing ? "⏸" : "▶"}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
