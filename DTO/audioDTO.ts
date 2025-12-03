export interface AudioFile {
  id: number;
  chapter_id: number;
  file_size: number;
  format: string;
  audio_url: string;
  duration: number;
}

export interface AudioResponse {
  audio_files: AudioFile[];
}
