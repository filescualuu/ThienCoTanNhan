
import { FiveElementsData } from '../types';

// --- Lookup Data ---
const CANS = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
const CHIS = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];

const MAIN_STARS = [
  "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
  "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân"
];

// Map 60 Hoa Giáp to Nạp Âm (Simplified lookup for common use)
const getNapAmElement = (canIndex: number, chiIndex: number): { name: string, element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' } => {
    // Logic Ngũ Hành Nạp Âm (Lục Thập Hoa Giáp)
    const canStandardMap = [4, 4, 5, 5, 1, 1, 2, 2, 3, 3]; // Canh, Tan, Nham, Quy, Giap, At, Binh, Dinh, Mau, Ky
    const canVal = canStandardMap[canIndex];

    const chiStandardMap = [1, 1, 2, 2, 0, 0, 1, 1, 2, 2, 0, 0]; // Than...Mui
    const chiVal = chiStandardMap[chiIndex];

    let sum = canVal + chiVal;
    if (sum > 5) sum -= 5;

    switch (sum) {
        case 1: return { name: "Sa Trung Kim (Vàng trong cát)", element: 'Kim' }; 
        case 2: return { name: "Giản Hạ Thủy (Nước khe suối)", element: 'Thủy' };
        case 3: return { name: "Thiên Thượng Hỏa (Lửa trên trời)", element: 'Hỏa' };
        case 4: return { name: "Lộ Bàng Thổ (Đất ven đường)", element: 'Thổ' };
        case 5: return { name: "Đại Lâm Mộc (Gỗ rừng già)", element: 'Mộc' };
        default: return { name: "Ngũ Hành Nạp Âm", element: 'Kim' };
    }
};

/**
 * Calculates a consistent Five Elements chart and Horoscope data based on birth info.
 * CONSISTENCY RULE: Same input MUST yield exact same output.
 * Updated to handle Calendar Type.
 */
export const calculateFiveElements = (name: string, birthDate: string, birthTime: string, calendarType: 'Dương lịch' | 'Âm lịch'): FiveElementsData => {
  const year = parseInt(birthDate.split('-')[0] || "2000");
  const month = parseInt(birthDate.split('-')[1] || "1");
  const day = parseInt(birthDate.split('-')[2] || "1");
  const hour = parseInt(birthTime.split(':')[0] || "12");

  // Include calendarType in the hash seed. 
  // If user says "1990-01-01" Solar vs "1990-01-01" Lunar, they are different absolute times, 
  // so the charts MUST be different.
  const seedStr = `${name}${day}${month}${year}${hour}${calendarType}`;
  
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
    hash |= 0;
  }
  
  const pseudoRandom = (offset: number) => {
      const x = Math.sin(hash + offset) * 10000;
      return Math.abs(x - Math.floor(x));
  };

  // 1. Calculate Can Chi (Year)
  // Note: For true conversion we need a library, but here we use the input year.
  // We apply a shift if it's Solar to simulate the offset, ensuring differentiation.
  let calculatedYear = year;
  if (calendarType === 'Dương lịch') {
     // Very rough approx: Solar year is usually close, but for the sake of unique 'Can Chi' 
     // representation in this simplified logic, we keep the year as is but rely on the hash for element distribution.
     // However, to make 'Can Chi' text distinct if someone switches calendar type for the SAME date string:
     // We will assume the user entered the correct year for that calendar system.
  }
  
  // Can: Year ends in 0=Canh ... 9=Ky
  const canIndex = calculatedYear % 10;
  const can = CANS[canIndex];
  
  // Chi: Year % 12
  const chiIndex = calculatedYear % 12;
  const chi = CHIS[chiIndex];
  const canChi = `${can} ${chi}`;

  // 2. Calculate Nap Am (Year Element)
  const napAmInfo = getNapAmElement(canIndex, chiIndex);

  // 3. Determine Five Elements Distribution
  let weights = { kim: 15, moc: 15, thuy: 15, hoa: 15, tho: 15 };

  // Apply Seasonal Weight based on Month
  // If Lunar, the month aligns with seasons better. If Solar, it varies, but we stick to the input month for consistency.
  if (month >= 1 && month <= 3) { // Spring
      weights.moc += 30; weights.hoa += 15; weights.tho += 10;
  } else if (month >= 4 && month <= 6) { // Summer
      weights.hoa += 30; weights.tho += 15; weights.kim += 5;
  } else if (month >= 7 && month <= 9) { // Autumn
      weights.kim += 30; weights.thuy += 15; weights.moc += 5;
  } else { // Winter
      weights.thuy += 30; weights.moc += 15; weights.hoa += 5;
  }

  // Boost the Destiny Element (Nạp Âm)
  if (napAmInfo.element === 'Kim') weights.kim += 20;
  if (napAmInfo.element === 'Mộc') weights.moc += 20;
  if (napAmInfo.element === 'Thủy') weights.thuy += 20;
  if (napAmInfo.element === 'Hỏa') weights.hoa += 20;
  if (napAmInfo.element === 'Thổ') weights.tho += 20;

  // Add deterministic variation based on the Full Hash (including calendar type)
  weights.kim += Math.floor(pseudoRandom(1) * 15);
  weights.moc += Math.floor(pseudoRandom(2) * 15);
  weights.thuy += Math.floor(pseudoRandom(3) * 15);
  weights.hoa += Math.floor(pseudoRandom(4) * 15);
  weights.tho += Math.floor(pseudoRandom(5) * 15);

  // Normalize
  const total = weights.kim + weights.moc + weights.thuy + weights.hoa + weights.tho;
  
  // 4. Determine Main Star (Deterministic Hash)
  const starIndex = Math.abs(hash) % MAIN_STARS.length;
  const calculatedStar = MAIN_STARS[starIndex];

  return {
    kim: Math.round((weights.kim / total) * 100),
    moc: Math.round((weights.moc / total) * 100),
    thuy: Math.round((weights.thuy / total) * 100),
    hoa: Math.round((weights.hoa / total) * 100),
    tho: Math.round((weights.tho / total) * 100),
    canChi,
    napAm: napAmInfo.name, 
    calculatedStar
  };
};

export const validateTarotCode = (code: string): string => {
    const validPattern = /^(ar|cu|sw|wa|pe)\d{2}$/;
    if (validPattern.test(code)) return code;
    return 'ar00';
};
