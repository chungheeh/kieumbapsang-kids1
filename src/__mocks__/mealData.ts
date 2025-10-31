// Mock 식사 데이터

export interface MockMeal {
  id: string;
  date: string;
  mealType: '아침' | '점심' | '저녁' | '간식';
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sodium?: number;
  sugar?: number;
  rating?: number;
  imageUrl?: string;
  notes?: string;
}

/**
 * 오늘 아침 식사
 */
export const breakfastMeal: MockMeal = {
  id: '1',
  date: new Date().toISOString().split('T')[0],
  mealType: '아침',
  foodName: '시리얼과 우유',
  calories: 350,
  protein: 12,
  carbs: 55,
  fat: 8,
  fiber: 5,
  sodium: 250,
  sugar: 12,
  rating: 4,
  imageUrl: '/images/meals/cereal.jpg',
  notes: '신선한 과일 추가',
};

/**
 * 오늘 점심 식사
 */
export const lunchMeal: MockMeal = {
  id: '2',
  date: new Date().toISOString().split('T')[0],
  mealType: '점심',
  foodName: '김치찌개와 밥',
  calories: 520,
  protein: 28,
  carbs: 68,
  fat: 15,
  fiber: 8,
  sodium: 1200,
  sugar: 5,
  rating: 5,
  imageUrl: '/images/meals/kimchi-stew.jpg',
  notes: '반찬: 시금치나물, 계란말이',
};

/**
 * 오늘 저녁 식사
 */
export const dinnerMeal: MockMeal = {
  id: '3',
  date: new Date().toISOString().split('T')[0],
  mealType: '저녁',
  foodName: '닭가슴살 샐러드',
  calories: 380,
  protein: 35,
  carbs: 25,
  fat: 12,
  fiber: 10,
  sodium: 450,
  sugar: 8,
  rating: 4,
  imageUrl: '/images/meals/chicken-salad.jpg',
  notes: '올리브 오일 드레싱',
};

/**
 * 간식
 */
export const snackMeal: MockMeal = {
  id: '4',
  date: new Date().toISOString().split('T')[0],
  mealType: '간식',
  foodName: '사과와 견과류',
  calories: 180,
  protein: 6,
  carbs: 28,
  fat: 8,
  fiber: 6,
  sodium: 10,
  sugar: 18,
  rating: 5,
  imageUrl: '/images/meals/apple-nuts.jpg',
  notes: '아몬드 10개',
};

/**
 * 어제 식사들
 */
export const yesterdayMeals: MockMeal[] = [
  {
    id: '5',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    mealType: '아침',
    foodName: '토스트와 계란',
    calories: 320,
    protein: 18,
    carbs: 35,
    fat: 12,
    rating: 4,
  },
  {
    id: '6',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    mealType: '점심',
    foodName: '된장찌개',
    calories: 480,
    protein: 22,
    carbs: 62,
    fat: 14,
    rating: 5,
  },
  {
    id: '7',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    mealType: '저녁',
    foodName: '생선구이',
    calories: 420,
    protein: 38,
    carbs: 30,
    fat: 15,
    rating: 4,
  },
];

/**
 * 오늘의 모든 식사
 */
export const todayMeals: MockMeal[] = [
  breakfastMeal,
  lunchMeal,
  dinnerMeal,
  snackMeal,
];

/**
 * 일주일치 식사 데이터
 */
export const weekMeals: MockMeal[] = [
  ...todayMeals,
  ...yesterdayMeals,
  // 2일 전
  {
    id: '8',
    date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
    mealType: '아침',
    foodName: '오트밀',
    calories: 280,
    protein: 10,
    carbs: 45,
    fat: 6,
    rating: 3,
  },
  // 3일 전
  {
    id: '9',
    date: new Date(Date.now() - 259200000).toISOString().split('T')[0],
    mealType: '점심',
    foodName: '비빔밥',
    calories: 550,
    protein: 25,
    carbs: 75,
    fat: 18,
    rating: 5,
  },
];

/**
 * 영양소 균형이 좋은 식사
 */
export const balancedMeal: MockMeal = {
  id: '10',
  date: new Date().toISOString().split('T')[0],
  mealType: '점심',
  foodName: '연어 덮밥',
  calories: 520,
  protein: 35,
  carbs: 55,
  fat: 18,
  fiber: 8,
  sodium: 600,
  sugar: 4,
  rating: 5,
  imageUrl: '/images/meals/salmon-bowl.jpg',
  notes: '브로콜리, 당근, 아보카도 포함',
};

/**
 * 고칼로리 식사
 */
export const highCalorieMeal: MockMeal = {
  id: '11',
  date: new Date().toISOString().split('T')[0],
  mealType: '저녁',
  foodName: '피자',
  calories: 850,
  protein: 32,
  carbs: 95,
  fat: 38,
  fiber: 4,
  sodium: 1800,
  sugar: 8,
  rating: 4,
  imageUrl: '/images/meals/pizza.jpg',
  notes: '치즈 피자 2조각',
};

/**
 * 저칼로리 식사
 */
export const lowCalorieMeal: MockMeal = {
  id: '12',
  date: new Date().toISOString().split('T')[0],
  mealType: '아침',
  foodName: '샐러드',
  calories: 150,
  protein: 8,
  carbs: 18,
  fat: 5,
  fiber: 6,
  sodium: 200,
  sugar: 6,
  rating: 3,
  imageUrl: '/images/meals/salad.jpg',
  notes: '발사믹 드레싱',
};

/**
 * 랜덤 식사 생성
 */
export const createRandomMeal = (): MockMeal => {
  const foods = [
    '김치찌개',
    '된장찌개',
    '불고기',
    '비빔밥',
    '냉면',
    '갈비탕',
    '삼계탕',
    '제육볶음',
  ];
  const mealTypes: ('아침' | '점심' | '저녁' | '간식')[] = [
    '아침',
    '점심',
    '저녁',
    '간식',
  ];

  const randomFood = foods[Math.floor(Math.random() * foods.length)];
  const randomType = mealTypes[Math.floor(Math.random() * mealTypes.length)];

  return {
    id: `meal-${Date.now()}-${Math.random()}`,
    date: new Date().toISOString().split('T')[0],
    mealType: randomType,
    foodName: randomFood,
    calories: Math.floor(Math.random() * 500) + 200,
    protein: Math.floor(Math.random() * 30) + 10,
    carbs: Math.floor(Math.random() * 60) + 20,
    fat: Math.floor(Math.random() * 20) + 5,
    rating: Math.floor(Math.random() * 2) + 4, // 4 or 5
  };
};

/**
 * 날짜 범위에 해당하는 식사 생성
 */
export const createMealsForDateRange = (
  startDate: Date,
  endDate: Date
): MockMeal[] => {
  const meals: MockMeal[] = [];
  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    // 하루에 3끼 생성
    meals.push({
      ...createRandomMeal(),
      date: currentDate.toISOString().split('T')[0],
      mealType: '아침',
    });
    meals.push({
      ...createRandomMeal(),
      date: currentDate.toISOString().split('T')[0],
      mealType: '점심',
    });
    meals.push({
      ...createRandomMeal(),
      date: currentDate.toISOString().split('T')[0],
      mealType: '저녁',
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return meals;
};
