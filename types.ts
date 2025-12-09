
export enum DivinationMethod {
  TONG_HOP = 'Đại Luận Giải Thiên Cơ (Toàn Năng)',
  TU_VI = 'Tử Vi Đẩu Số',
  TU_TRU = 'Tứ Trụ (Bát Tự)',
  KINH_DICH = 'Kinh Dịch (Gieo quẻ)',
  TAROT = 'Bài Tarot',
  ASTROLOGY = 'Chiêm Tinh (Horoscope)',
  NUMEROLOGY = 'Thần Số Học',
  DAILY = 'Vận Trình Hôm Nay'
}

export interface UserInput {
  name: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  calendarType: 'Dương lịch' | 'Âm lịch'; // New field
  gender?: 'Nam' | 'Nữ';
  question?: string; // For Tarot/I Ching
  zodiacSign?: string;
}

// New Metadata Types for Visualization
export interface FiveElementsData {
  kim: number;
  moc: number;
  thuy: number;
  hoa: number;
  tho: number;
  // Deterministic calculated fields
  canChi: string;      // VD: Giáp Thìn
  napAm: string;       // VD: Phú Đăng Hỏa
  calculatedStar: string; // VD: Tử Vi
}

export interface TarotCardData {
  name: string;
  imageCode: string; // Mã định danh ảnh (vd: ar00, cu01)
  position: string; // Quá khứ/Hiện tại/Tương lai
  keyword: string;
}

export interface IChingData {
  hexagramNumber: number;
  name: string;
  meaning: string;
  structure: number[]; // 0 for Yin (broken), 1 for Yang (solid) - array of 6 lines
}

export interface TuViData {
  mainStar: string;
  description: string;
}

export interface DailyAdvice {
    do: string[];
    dont: string[];
    luckyColor: string;
    luckyTime: string;
    luckyNumbers: string; // New: Con số tài lộc
    direction: string;    // New: Hướng xuất hành
}

export interface ReadingMetadata {
  fiveElements: FiveElementsData;
  tarot: TarotCardData[];
  iching: IChingData;
  tuvi: TuViData;
  daily: DailyAdvice;
}

export enum AppView {
  INPUT = 'INPUT',
  LOADING = 'LOADING',
  RESULT = 'RESULT'
}
