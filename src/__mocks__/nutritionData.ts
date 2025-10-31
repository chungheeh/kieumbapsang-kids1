// Mock 영양 데이터

export interface MockNutritionDaily {
  date: string;
  totalCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
  sugar: number;
  vitamins: {
    A: number; // 비타민 A (% 권장량)
    B: number; // 비타민 B (% 권장량)
    C: number; // 비타민 C (% 권장량)
    D: number; // 비타민 D (% 권장량)
  };
  minerals: {
    calcium: number; // 칼슘 (% 권장량)
    iron: number; // 철분 (% 권장량)
    zinc: number; // 아연 (% 권장량)
  };
}

export interface MockNutritionAnalysis {
  userId: string;
  age: number;
  date: string;
  dailyData: MockNutritionDaily;
  recommendations: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  deficiencies: string[];
  excesses: string[];
  score: number; // 0-100 영양 균형 점수
}

/**
 * 오늘의 영양 데이터 (균형 잡힌 상태)
 */
export const todayNutrition: MockNutritionDaily = {
  date: new Date().toISOString().split('T')[0],
  totalCalories: 1800,
  protein: 75,
  carbs: 230,
  fat: 50,
  fiber: 28,
  sodium: 1800,
  sugar: 45,
  vitamins: {
    A: 85,
    B: 90,
    C: 95,
    D: 75,
  },
  minerals: {
    calcium: 88,
    iron: 82,
    zinc: 78,
  },
};

/**
 * 어제의 영양 데이터 (단백질 부족)
 */
export const yesterdayNutrition: MockNutritionDaily = {
  date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
  totalCalories: 1650,
  protein: 45, // 부족
  carbs: 245,
  fat: 55,
  fiber: 22,
  sodium: 2100,
  sugar: 55,
  vitamins: {
    A: 70,
    B: 65,
    C: 85,
    D: 60,
  },
  minerals: {
    calcium: 65,
    iron: 58,
    zinc: 62,
  },
};

/**
 * 2일 전 영양 데이터 (과다 섭취)
 */
export const twoDaysAgoNutrition: MockNutritionDaily = {
  date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
  totalCalories: 2400, // 과다
  protein: 95,
  carbs: 310,
  fat: 85, // 과다
  fiber: 18,
  sodium: 3200, // 과다
  sugar: 80, // 과다
  vitamins: {
    A: 95,
    B: 100,
    C: 110,
    D: 85,
  },
  minerals: {
    calcium: 92,
    iron: 95,
    zinc: 88,
  },
};

/**
 * 일주일치 영양 데이터
 */
export const weekNutrition: MockNutritionDaily[] = [
  todayNutrition,
  yesterdayNutrition,
  twoDaysAgoNutrition,
  {
    date: new Date(Date.now() - 259200000).toISOString().split('T')[0],
    totalCalories: 1750,
    protein: 68,
    carbs: 220,
    fat: 58,
    fiber: 25,
    sodium: 1950,
    sugar: 48,
    vitamins: { A: 78, B: 82, C: 88, D: 72 },
    minerals: { calcium: 75, iron: 70, zinc: 68 },
  },
  {
    date: new Date(Date.now() - 345600000).toISOString().split('T')[0],
    totalCalories: 1820,
    protein: 72,
    carbs: 235,
    fat: 52,
    fiber: 30,
    sodium: 1750,
    sugar: 42,
    vitamins: { A: 88, B: 90, C: 92, D: 78 },
    minerals: { calcium: 82, iron: 78, zinc: 75 },
  },
  {
    date: new Date(Date.now() - 432000000).toISOString().split('T')[0],
    totalCalories: 1680,
    protein: 65,
    carbs: 218,
    fat: 48,
    fiber: 26,
    sodium: 1850,
    sugar: 50,
    vitamins: { A: 72, B: 75, C: 80, D: 65 },
    minerals: { calcium: 70, iron: 68, zinc: 65 },
  },
  {
    date: new Date(Date.now() - 518400000).toISOString().split('T')[0],
    totalCalories: 1900,
    protein: 80,
    carbs: 240,
    fat: 55,
    fiber: 32,
    sodium: 1900,
    sugar: 46,
    vitamins: { A: 90, B: 92, C: 95, D: 80 },
    minerals: { calcium: 85, iron: 82, zinc: 78 },
  },
];

/**
 * 영양 분석 데이터 (균형 잡힘)
 */
export const balancedNutritionAnalysis: MockNutritionAnalysis = {
  userId: 'user-1',
  age: 10,
  date: new Date().toISOString().split('T')[0],
  dailyData: todayNutrition,
  recommendations: {
    calories: 1800,
    protein: 70,
    carbs: 230,
    fat: 50,
  },
  deficiencies: [],
  excesses: [],
  score: 92,
};

/**
 * 영양 분석 데이터 (영양 부족)
 */
export const deficientNutritionAnalysis: MockNutritionAnalysis = {
  userId: 'user-2',
  age: 10,
  date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
  dailyData: yesterdayNutrition,
  recommendations: {
    calories: 1800,
    protein: 70,
    carbs: 230,
    fat: 50,
  },
  deficiencies: ['단백질', '칼슘', '비타민 D'],
  excesses: ['나트륨', '당'],
  score: 65,
};

/**
 * 영양 분석 데이터 (과다 섭취)
 */
export const excessiveNutritionAnalysis: MockNutritionAnalysis = {
  userId: 'user-3',
  age: 10,
  date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
  dailyData: twoDaysAgoNutrition,
  recommendations: {
    calories: 1800,
    protein: 70,
    carbs: 230,
    fat: 50,
  },
  deficiencies: ['식이섬유'],
  excesses: ['칼로리', '지방', '나트륨', '당'],
  score: 58,
};

/**
 * 나이별 권장 영양 섭취량
 */
export const recommendedNutritionByAge: Record<
  number,
  {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sodium: number;
    sugar: number;
  }
> = {
  6: { calories: 1400, protein: 50, carbs: 180, fat: 40, fiber: 18, sodium: 1500, sugar: 30 },
  7: { calories: 1500, protein: 55, carbs: 195, fat: 42, fiber: 20, sodium: 1600, sugar: 32 },
  8: { calories: 1600, protein: 60, carbs: 210, fat: 45, fiber: 22, sodium: 1700, sugar: 35 },
  9: { calories: 1700, protein: 65, carbs: 220, fat: 47, fiber: 24, sodium: 1800, sugar: 38 },
  10: { calories: 1800, protein: 70, carbs: 230, fat: 50, fiber: 25, sodium: 1900, sugar: 40 },
  11: { calories: 1900, protein: 75, carbs: 245, fat: 52, fiber: 27, sodium: 2000, sugar: 42 },
  12: { calories: 2000, protein: 80, carbs: 260, fat: 55, fiber: 28, sodium: 2100, sugar: 45 },
  13: { calories: 2200, protein: 85, carbs: 285, fat: 60, fiber: 30, sodium: 2200, sugar: 48 },
  14: { calories: 2400, protein: 90, carbs: 310, fat: 65, fiber: 32, sodium: 2300, sugar: 50 },
  15: { calories: 2600, protein: 95, carbs: 335, fat: 70, fiber: 35, sodium: 2400, sugar: 52 },
};

/**
 * 영양소 부족/과다 판단 기준 (% 기준)
 */
export const nutritionThresholds = {
  deficient: 70, // 70% 미만이면 부족
  excessive: 130, // 130% 초과면 과다
};

/**
 * 랜덤 영양 데이터 생성
 */
export const createRandomNutrition = (age: number = 10): MockNutritionDaily => {
  const recommended = recommendedNutritionByAge[age] || recommendedNutritionByAge[10];

  return {
    date: new Date().toISOString().split('T')[0],
    totalCalories: Math.floor(recommended.calories * (0.8 + Math.random() * 0.4)),
    protein: Math.floor(recommended.protein * (0.8 + Math.random() * 0.4)),
    carbs: Math.floor(recommended.carbs * (0.8 + Math.random() * 0.4)),
    fat: Math.floor(recommended.fat * (0.8 + Math.random() * 0.4)),
    fiber: Math.floor(recommended.fiber * (0.8 + Math.random() * 0.4)),
    sodium: Math.floor(recommended.sodium * (0.8 + Math.random() * 0.4)),
    sugar: Math.floor(recommended.sugar * (0.8 + Math.random() * 0.4)),
    vitamins: {
      A: Math.floor(60 + Math.random() * 40),
      B: Math.floor(60 + Math.random() * 40),
      C: Math.floor(60 + Math.random() * 40),
      D: Math.floor(60 + Math.random() * 40),
    },
    minerals: {
      calcium: Math.floor(60 + Math.random() * 40),
      iron: Math.floor(60 + Math.random() * 40),
      zinc: Math.floor(60 + Math.random() * 40),
    },
  };
};
