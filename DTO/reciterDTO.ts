// DTO untuk translated_name
export interface TranslatedName {
  name: string;
  language_name: string;
}

// DTO untuk style
export interface ReciterStyle {
  name: string;
  language_name: string;
  description: string;
}

// DTO untuk qirat
export interface QiratInfo {
  name: string;
  language_name: string;
}

// DTO utama untuk 1 reciter
export interface ReciterItem {
  id: number;
  reciter_id: number;
  name: string;
  translated_name: TranslatedName;
  style: ReciterStyle;
  qirat: QiratInfo;
}

// DTO untuk seluruh response
export interface RecitersResponse {
  reciters: ReciterItem[];
}
