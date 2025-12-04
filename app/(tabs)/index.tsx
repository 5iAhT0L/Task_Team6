import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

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
import { useRouter } from "expo-router";

export default function Index() {
  const [surahs, setSurahs] = useState<Chapter[]>([]);
  const [reciters, setReciters] = useState<ReciterItem[]>([]);
  const [verses, setVerses] = useState<VerseDTO[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const player = useAudioPlayer("");

  const [favorites, setFavorites] = useState<number[]>([]);
  const [history, setHistory] = useState<number[]>([]);

  const [favoriteSurahs, setFavoriteSurahs] = useState<number[]>([]);

  /* ---------------- MINI PLAYER STATES ---------------- */
  const [miniAudioUrl, setMiniAudioUrl] = useState<string | null>(null);
  const [miniLoading, setMiniLoading] = useState(false);

  // EXPO AUDIO PLAYER INSTANCE
  const miniPlayer = useAudioPlayer(miniAudioUrl);

  // Make mini-player update smoothly like player.tsx
  const [, forceRenderMini] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      forceRenderMini((x) => x + 1);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  /* ---------------- LOAD ALL HOME DATA ---------------- */
  useEffect(() => {
    async function loadData() {
      try {
        const s = await getChapters();
        const r = await getReciters();
        const v = await getSurahVerses(1);

        setSurahs(s.chapters);
        setReciters(r.reciters);
        setVerses(v.verses);

        const fav = await AsyncStorage.getItem("favorites");
        if (fav) setFavorites(JSON.parse(fav));

        const hist = await AsyncStorage.getItem("recent_history");
        if (hist) setHistory(JSON.parse(hist));

        const favSurahs = await AsyncStorage.getItem("favorite_surahs");
        if (favSurahs) setFavoriteSurahs(JSON.parse(favSurahs));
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

  /* ---------------- MINI PLAYER AUDIO FETCH ---------------- */
  const loadMiniAudio = async (surahId: number, reciterId: number) => {
    try {
      setMiniLoading(true);

      const data = await getAudioByReciter(reciterId);

      const audio = data.audio_files.find(
        (i) => i.chapter_id === Number(surahId)
      );

      setMiniAudioUrl(audio?.audio_url ?? null);
    } catch (error) {
      console.log("Mini audio error:", error);
      setMiniAudioUrl(null);
    } finally {
      setMiniLoading(false);
    }
  };

  // AUTO LOAD MINI-PLAYER AUDIO WHEN HISTORY CHANGES
  useEffect(() => {
    if (history.length === 0) return;

    const surahId = history[0];
    const reciterId = reciters[0]?.id; // default first reciter

    if (reciterId) loadMiniAudio(surahId, reciterId);
  }, [history, reciters]);

  /* ---------------- MINI PLAYER CONTROLS ---------------- */
  const miniPlay = async () => {
    if (!miniAudioUrl) return;
    miniPlayer?.play();
  };

  const miniPause = async () => {
    if (!miniAudioUrl) return;
    miniPlayer?.pause();
  };

  /* ---------------- MAIN PLAYER PLAY (UNCHANGED) ---------------- */
  const playSurahAudio = async () => {
    try {
      if (reciters.length === 0) return;

      const reciter = reciters[0];
      const reciterId = reciter.id;
      const surahId = 1;

      const audioResponse = await getAudioByReciter(reciterId);

      const audioFile = audioResponse.audio_files.find(
        (file) => file.chapter_id === surahId
      );

      if (!audioFile) return;

      if (player) {
        await player.play();
      }

      const updated = [...new Set([surahId, ...history])].slice(0, 10);
      setHistory(updated);
      await AsyncStorage.setItem("recent_history", JSON.stringify(updated));
    } catch (err) {
      console.log("❌ Error playing audio:", err);
    }
  };

  /* ---------------- FAVORITES ---------------- */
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

  const toggleFavoriteSurah = async (id: number) => {
    let updated: number[] = [];

    if (favoriteSurahs.includes(id)) {
      updated = favoriteSurahs.filter((s) => s !== id);
    } else {
      updated = [...favoriteSurahs, id];
    }

    setFavoriteSurahs(updated);
    await AsyncStorage.setItem("favorite_surahs", JSON.stringify(updated));
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading Quran data...</Text>
      </View>
    );
  }

  const popularReciters = reciters.slice(0, 3);
  const pickedSurah = surahs.find((s) => s.id === history[0]);

  return (
    <ScrollView style={styles.container}>
      {/* TOP ROW */}
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.profileCircle}>
          <Text style={styles.profileIcon}>AT</Text>
        </TouchableOpacity>

        <View style={styles.menuRow}>
          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => router.push("/reciters")}
          >
            <Text style={styles.menuText}>🎤</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => router.push("/surahs")}
          >
            <Text style={styles.menuText}>📖</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => router.push("/player")}
          >
            <Text style={styles.menuText}>▶️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* MINI PLAYER */}
      <View>
        <Text style={styles.sectionTitle}>Picked for you</Text>

        <View style={styles.miniPlayer}>
          <View style={styles.miniLeft}>
            {pickedSurah ? (
              <>
                <Text style={styles.miniTitle}>{pickedSurah.name_simple}</Text>
                <Text style={styles.miniSubtitle}>
                  Surah {pickedSurah.id}
                </Text>
              </>
            ) : (
              <Text style={styles.miniTitle}>No history yet</Text>
            )}
          </View>

          <View style={styles.miniRight}>
            <TouchableOpacity disabled>
              <Text style={styles.miniIcon}>⏮</Text>
            </TouchableOpacity>

            {miniLoading ? (
              <ActivityIndicator color="#fff" />
            ) : miniPlayer?.playing ? (
              <TouchableOpacity onPress={miniPause}>
                <Text style={styles.miniIcon}>⏸</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={miniPlay}>
                <Text style={styles.miniIcon}>▶</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity disabled>
              <Text style={styles.miniIcon}>⏭</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* POPULAR RECITERS */}
      <Text style={styles.sectionTitle}>Popular Reciter</Text>

      <View style={styles.radioRow}>
        {popularReciters.map((r) => (
          <TouchableOpacity
            key={r.id}
            style={styles.radioCard}
            onPress={() => toggleFavorite(r.id)}
          >
            <Text style={styles.radioName}>{r.name}</Text>
            <Text style={styles.radioFav}>
              {favorites.includes(r.id) ? "❤️" : "🤍"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* FAVORITE RECITER LIST */}
      <Text style={styles.sectionTitle}>Your Favorite Reciters</Text>

      <View style={{ marginBottom: 20 }}>
        {favorites.length === 0 ? (
          <Text style={{ color: "#F6E9CA" }}>No favorite reciters yet.</Text>
        ) : (
          favorites.map((id) => {
            const rec = reciters.find((r) => r.id === id);
            if (!rec) return null;

            return (
              <TouchableOpacity
                key={id}
                style={styles.favCard}
                onPress={() =>
                  router.push(`/player?surahId=1&reciterId=${id}`)
                }
              >
                <Text style={styles.favText}>{rec.name}</Text>
                <Text style={{ fontSize: 20, color: "#F6E9CA" }}>▶</Text>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      {/* FAVORITE SURAHS */}
      <Text style={styles.sectionTitle}>Your Favorite Surahs</Text>

      <View style={{ marginBottom: 30 }}>
        {favoriteSurahs.length === 0 ? (
          <Text style={{ color: "#F6E9CA" }}>No favorite surahs yet.</Text>
        ) : (
          favoriteSurahs.map((id) => {
            const surah = surahs.find((s) => s.id === id);
            if (!surah) return null;

            return (
              <TouchableOpacity
                key={id}
                style={styles.favCard}
                onPress={() =>
                  router.push(`/player?surahId=${id}&reciterId=1`)
                }
              >
                <Text style={styles.favText}>{surah.name_simple}</Text>

                <TouchableOpacity onPress={() => toggleFavoriteSurah(id)}>
                  <Text style={{ fontSize: 22 }}>❤️</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

/* ======================== STYLES ========================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#13312A",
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
    backgroundColor: "#155446",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#C69A72",
  },

  profileIcon: {
    fontSize: 28,
    color: "#F6E9CA",
  },

  menuRow: {
    flexDirection: "row",
    marginLeft: 20,
    gap: 12,
  },

  menuBtn: {
    width: 50,
    height: 50,
    backgroundColor: "#155446",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#C69A72",
  },

  menuText: {
    fontSize: 22,
    color: "#F6E9CA",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F6E9CA",
    marginVertical: 10,
  },

  /* MINI PLAYER */
  miniPlayer: {
    width: "100%",
    height: 90,
    backgroundColor: "#155446",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#C69A72",
    flexDirection: "row",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    alignItems: "center",
  },

  miniLeft: {
    flexDirection: "column",
  },

  miniTitle: {
    color: "#F6E9CA",
    fontSize: 18,
    fontWeight: "700",
  },

  miniSubtitle: {
    color: "#C69A72",
    marginTop: 3,
  },

  miniRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  miniIcon: {
    fontSize: 26,
    color: "#F6E9CA",
  },

  radioRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  radioCard: {
    width: "31%",
    height: 120,
    backgroundColor: "#155446",
    borderRadius: 12,
    padding: 10,
    justifyContent: "space-between",
    borderWidth: 1.5,
    borderColor: "#C69A72",
  },

  radioName: {
    color: "#F6E9CA",
    fontWeight: "700",
    fontSize: 14,
  },

  radioFav: {
    fontSize: 22,
    textAlign: "right",
    color: "#C69A72",
  },

  favCard: {
    width: "100%",
    height: 60,
    backgroundColor: "#155446",
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  favText: {
    color: "#F6E9CA",
    fontSize: 16,
    fontWeight: "600",
  },
});
