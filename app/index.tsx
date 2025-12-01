import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { getReciters, getSurahs, getSurahVerses } from "@/services/quranAPI";

export default function Index() {
  const [surahs, setSurahs] = useState([]);
  const [reciters, setReciters] = useState([]);
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const s = await getSurahs();
        const r = await getReciters();
        const v = await getSurahVerses(1);

        setSurahs(s);
        setReciters(r);
        setVerses(v);
      } catch (err) {
        console.log("Error fetching Quran data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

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
      {/* Profile + Top Menu */}
      <View style={styles.topRow}>
        <View style={styles.profileCircle} />

        <View style={styles.menuRow}>
          <View style={[styles.menuBtn, styles.menuActive]} />
          <View style={styles.menuBtn} />
          <View style={styles.menuBtn} />
          <View style={styles.menuBtn} />
        </View>
      </View>

      {/* Grid Cards */}
      <View style={styles.grid}>
        <View style={styles.gridItem} />
        <View style={styles.gridItem} />
        <View style={styles.gridItem} />
        <View style={styles.gridItem} />
        <View style={styles.gridItem} />
        <View style={styles.gridItem} />
      </View>

      {/* Picked for you */}
      <Text style={styles.sectionTitle}>Picked for you</Text>
      <View style={styles.featureCard}>
        <View style={styles.featureLeft} />
        <View style={styles.featureRight}>
          <Text style={{ fontSize: 12, color: "#444" }}>▶</Text>
        </View>
      </View>

      {/* Popular Radio */}
      <Text style={styles.sectionTitle}>Popular radio</Text>
      <View style={styles.radioRow}>
        <View style={styles.radioCard} />
        <View style={styles.radioCard} />
        <View style={styles.radioCard} />
      </View>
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
