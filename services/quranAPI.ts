import axios from "axios";

const BASE = "https://api.quran.com/api/v4";
const AUDIO_BASE = "https://api.qurancdn.com/api/qdc/audio/reciters";

// 📌 Get all surahs
export const getSurahs = async () => {
  const res = await axios.get(`${BASE}/chapters`);
  return res.data.chapters;
};

// 📌 Get verses of a surah
export const getSurahVerses = async (surahId: number) => {
  const res = await axios.get(`${BASE}/verses/by_chapter/${surahId}`, {
    params: {
      per_page: 300,
      language: "id",
      fields: "text_uthmani,translation",
    },
  });
  return res.data.verses;
};

// 📌 Get reciters list
export const getReciters = async () => {
  const res = await axios.get(`${AUDIO_BASE}?language=en`);
  return res.data.reciters;
};

// 📌 Get audio files by reciter + surah
export const getAudioByReciter = async (reciterId: number, surahId: number) => {
  const res = await axios.get(
    `${AUDIO_BASE}/${reciterId}/audio_files`,
    {
      params: { chapter: surahId }
    }
  );
  return res.data.audio_files;
};
