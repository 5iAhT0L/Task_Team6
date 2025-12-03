import axios from "axios";

import { AudioResponse } from "@/DTO/audioDTO";
import { ChaptersResponse } from "@/DTO/chapterDTO";
import { RecitersResponse } from "@/DTO/reciterDTO";
import { VersesResponse } from "@/DTO/versesDTO";

const BASE = "https://api.quran.com/api/v4";
const AUDIO_BASE = "https://api.qurancdn.com/api/qdc/audio/reciters";

// 📌 Get all surahs
export async function getChapters(): Promise<ChaptersResponse> {
  const res = await axios.get<ChaptersResponse>(`${BASE}/chapters`);
  return res.data;
}

// 📌 Get verses by surah
export async function getSurahVerses(surahId: number): Promise<VersesResponse> {
  const res = await axios.get<VersesResponse>(
    `${BASE}/verses/by_chapter/${surahId}`,
    {
      params: {
        per_page: 300,
        language: "id",
        fields: "text_uthmani,translation",
      },
    }
  );

  return res.data;
}

// 📌 Get all reciters
export async function getReciters(): Promise<RecitersResponse> {
  const res = await axios.get<RecitersResponse>(`${AUDIO_BASE}?language=en`);
  return res.data;
}

// 📌 Get audio files by reciter ID
export async function getAudioByReciter(
  reciterId: number
): Promise<AudioResponse> {
  const res = await axios.get<AudioResponse>(
    `${AUDIO_BASE}/${reciterId}/audio_files`
  );
  return res.data;
}
