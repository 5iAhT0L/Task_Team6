import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";


import { Chapter } from "@/DTO/chapterDTO";
import { ReciterItem } from "@/DTO/reciterDTO";
import { VerseDTO } from "@/DTO/versesDTO";
import {
  getAudioByReciter,
  getChapters,
  getReciters,
  getSurahVerses,
} from "@/services/quranAPI";
import { useAudioPlayer } from "expo-audio";

export default function Index() {
  const [surahs, setSurahs] = useState<Chapter[]>([]);
  const [reciters, setReciters] = useState<ReciterItem[]>([]);
  const [verses, setVerses] = useState<VerseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const player = useAudioPlayer("");

  useEffect(() => {
    async function loadData() {
      try {
        const s = await getChapters();
        const r = await getReciters();
        const v = await getSurahVerses(1);

        setSurahs(s.chapters);
        setReciters(r.reciters);
        setVerses(v.verses);
      } catch (err) {
        console.log("❌ Error loading data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();

    return () => {
      if (player) player.play();
    };
  }, []);

  // 🎧 FIXED — PLAY AUDIO
  const playSurahAudio = async () => {
    try {
      if (reciters.length === 0) return;

      const reciter = reciters[0]; // ambil reciter pertama
      const reciterId = reciter.id;
      const surahId = 1; // Al-Fatihah

      const audioResponse = await getAudioByReciter(reciterId);

      const audioFile = audioResponse.audio_files.find(
        (file) => file.chapter_id === surahId
      );

      if (!audioFile) {
        console.log("❌ Audio for surah not found");
        return;
      }

      const url = audioFile.audio_url;

      // Stop previous audio
      if (player) {
        await player.play();
        await player.play();
      }

      



    } catch (err) {
      console.log("❌ Error playing audio:", err);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading Quran data...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.profileCircle} />

        <View style={styles.menuRow}>
          <View style={[styles.menuBtn, styles.menuActive]} />
          <View style={styles.menuBtn} />
          <View style={styles.menuBtn} />
          <View style={styles.menuBtn} />
        </View>
      </View>

      <View style={styles.grid}>
        {[...Array(6)].map((_, i) => (
          <View key={i} style={styles.gridItem} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Picked for you</Text>

      <View style={styles.featureCard}>
        <View style={styles.featureLeft} />

        <TouchableOpacity style={styles.featureRight} onPress={playSurahAudio}>
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>
            {/* {isPlaying ? "⏸" : "▶"} */}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Popular radio</Text>

      <View style={styles.radioRow}>
        <View style={styles.radioCard} />
        <View style={styles.radioCard} />
        <View style={styles.radioCard} />
      </View>

      <Text style={{ marginTop: 20, color: "#444" }}>
        Reciters loaded: {reciters.length}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 20,
  },

  profileCircle: {
    width: 60,
    height: 60,
    backgroundColor: "#ddd",
    borderRadius: 30,
  },

  menuRow: {
    flexDirection: "row",
    marginLeft: 15,
    gap: 10,
  },

  menuBtn: {
    width: 60,
    height: 15,
    backgroundColor: "#ccc",
    borderRadius: 10,
  },

  menuActive: {
    backgroundColor: "#2f6f6f",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },

  gridItem: {
    width: "47%",
    height: 55,
    backgroundColor: "#ddd",
    borderRadius: 10,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginVertical: 10,
  },

  featureCard: {
    width: "100%",
    height: 120,
    backgroundColor: "#eee",
    borderRadius: 12,
    flexDirection: "row",
    marginBottom: 20,
  },

  featureLeft: {
    width: "50%",
    backgroundColor: "#bbb",
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },

  featureRight: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
  },

  radioRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  radioCard: {
    width: "31%",
    height: 110,
    backgroundColor: "#ccc",
    borderRadius: 10,
  },
});
