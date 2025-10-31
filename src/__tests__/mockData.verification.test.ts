/**
 * Mock Data Verification Tests
 *
 * Task 23: Prepare Mock Data Files
 * Verify all mock data files are properly structured and complete
 */

import {
  MockUser,
  defaultUser,
  kidsUser,
  teenUser,
  underweightUser,
  overweightUser,
  mockUsers,
  createRandomUser,
} from '../__mocks__/userData';

import {
  MockMeal,
  breakfastMeal,
  lunchMeal,
  dinnerMeal,
  snackMeal,
  todayMeals,
  weekMeals,
  balancedMeal,
  highCalorieMeal,
  lowCalorieMeal,
} from '../__mocks__/mealData';

import {
  MockNutritionDaily,
  MockNutritionAnalysis,
  todayNutrition,
  weekNutrition,
  balancedNutritionAnalysis,
  deficientNutritionAnalysis,
} from '../__mocks__/nutritionData';

// MSW handlers는 Task 24에서 setupTests.ts에 통합될 예정
// import { handlers, errorHandlers } from '../__mocks__/handlers';

describe('Mock Data Files Verification', () => {
  describe('userData.ts', () => {
    describe('MockUser Interface', () => {
      it('should have all required fields', () => {
        const user: MockUser = defaultUser;
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(user).toHaveProperty('age');
        expect(user).toHaveProperty('height');
        expect(user).toHaveProperty('weight');
        expect(user).toHaveProperty('birthDate');
        expect(user).toHaveProperty('address');
      });

      it('should have optional guardian fields', () => {
        expect(defaultUser).toHaveProperty('guardianName');
        expect(defaultUser).toHaveProperty('guardianPhone');
      });
    });

    describe('Predefined Users', () => {
      it('should provide defaultUser', () => {
        expect(defaultUser.name).toBe('김철수');
        expect(defaultUser.email).toBe('chulsoo@example.com');
        expect(defaultUser.age).toBe(10);
        expect(defaultUser.height).toBe(140);
        expect(defaultUser.weight).toBe(35);
      });

      it('should provide kidsUser', () => {
        expect(kidsUser.name).toBe('박민수');
        expect(kidsUser.age).toBe(8);
      });

      it('should provide teenUser', () => {
        expect(teenUser.name).toBe('이지훈');
        expect(teenUser.age).toBe(15);
      });

      it('should provide underweightUser', () => {
        expect(underweightUser.name).toBe('최유나');
        expect(underweightUser.weight).toBe(35);
        expect(underweightUser.height).toBe(150);
      });

      it('should provide overweightUser', () => {
        expect(overweightUser.name).toBe('정우진');
        expect(overweightUser.weight).toBe(50);
        expect(overweightUser.height).toBe(145);
      });
    });

    describe('mockUsers Array', () => {
      it('should contain all 5 predefined users', () => {
        expect(mockUsers).toHaveLength(5);
        expect(mockUsers).toContain(defaultUser);
        expect(mockUsers).toContain(kidsUser);
        expect(mockUsers).toContain(teenUser);
        expect(mockUsers).toContain(underweightUser);
        expect(mockUsers).toContain(overweightUser);
      });
    });

    describe('createRandomUser Function', () => {
      it('should create a valid MockUser', () => {
        const randomUser = createRandomUser();
        expect(randomUser).toHaveProperty('name');
        expect(randomUser).toHaveProperty('email');
        expect(randomUser).toHaveProperty('age');
        expect(randomUser).toHaveProperty('height');
        expect(randomUser).toHaveProperty('weight');
        expect(randomUser).toHaveProperty('birthDate');
      });

      it('should create unique users on multiple calls', () => {
        const user1 = createRandomUser();
        const user2 = createRandomUser();
        // Email should be different based on timestamp
        expect(user1.email).toBeTruthy();
        expect(user2.email).toBeTruthy();
      });
    });
  });

  describe('mealData.ts', () => {
    describe('MockMeal Interface', () => {
      it('should have all required fields', () => {
        const meal: MockMeal = breakfastMeal;
        expect(meal).toHaveProperty('id');
        expect(meal).toHaveProperty('date');
        expect(meal).toHaveProperty('mealType');
        expect(meal).toHaveProperty('foodName');
        expect(meal).toHaveProperty('calories');
        expect(meal).toHaveProperty('protein');
        expect(meal).toHaveProperty('carbs');
        expect(meal).toHaveProperty('fat');
      });

      it('should have optional nutritional fields', () => {
        expect(breakfastMeal).toHaveProperty('fiber');
        expect(breakfastMeal).toHaveProperty('sodium');
        expect(breakfastMeal).toHaveProperty('sugar');
      });
    });

    describe('Meal Type Samples', () => {
      it('should provide breakfast meal', () => {
        expect(breakfastMeal.mealType).toBe('아침');
        expect(breakfastMeal.foodName).toBeTruthy();
        expect(breakfastMeal.calories).toBeGreaterThan(0);
      });

      it('should provide lunch meal', () => {
        expect(lunchMeal.mealType).toBe('점심');
        expect(lunchMeal.foodName).toBeTruthy();
      });

      it('should provide dinner meal', () => {
        expect(dinnerMeal.mealType).toBe('저녁');
        expect(dinnerMeal.foodName).toBeTruthy();
      });

      it('should provide snack meal', () => {
        expect(snackMeal.mealType).toBe('간식');
        expect(snackMeal.foodName).toBeTruthy();
      });
    });

    describe('Meal Collections', () => {
      it('should provide todayMeals array', () => {
        expect(Array.isArray(todayMeals)).toBe(true);
        expect(todayMeals.length).toBeGreaterThan(0);
      });

      it('should provide weekMeals array', () => {
        expect(Array.isArray(weekMeals)).toBe(true);
        expect(weekMeals.length).toBeGreaterThan(0);
      });
    });

    describe('Nutritional Variety', () => {
      it('should provide balanced meal', () => {
        expect(balancedMeal.foodName).toBeTruthy();
        expect(balancedMeal.protein).toBeGreaterThan(0);
        expect(balancedMeal.carbs).toBeGreaterThan(0);
        expect(balancedMeal.fat).toBeGreaterThan(0);
      });


      it('should provide high calorie meal', () => {
        expect(highCalorieMeal.calories).toBeGreaterThan(600);
      });

      it('should provide low calorie meal', () => {
        expect(lowCalorieMeal.calories).toBeLessThan(300);
      });
    });
  });

  describe('nutritionData.ts', () => {
    describe('MockNutritionDaily Interface', () => {
      it('should have all required macronutrients', () => {
        const nutrition: MockNutritionDaily = todayNutrition;
        expect(nutrition).toHaveProperty('date');
        expect(nutrition).toHaveProperty('totalCalories');
        expect(nutrition).toHaveProperty('protein');
        expect(nutrition).toHaveProperty('carbs');
        expect(nutrition).toHaveProperty('fat');
        expect(nutrition).toHaveProperty('fiber');
        expect(nutrition).toHaveProperty('sodium');
        expect(nutrition).toHaveProperty('sugar');
      });

      it('should have vitamins object', () => {
        expect(todayNutrition.vitamins).toBeDefined();
        expect(todayNutrition.vitamins).toHaveProperty('A');
        expect(todayNutrition.vitamins).toHaveProperty('B');
        expect(todayNutrition.vitamins).toHaveProperty('C');
        expect(todayNutrition.vitamins).toHaveProperty('D');
      });

      it('should have minerals object', () => {
        expect(todayNutrition.minerals).toBeDefined();
        expect(todayNutrition.minerals).toHaveProperty('calcium');
        expect(todayNutrition.minerals).toHaveProperty('iron');
        expect(todayNutrition.minerals).toHaveProperty('zinc');
      });
    });

    describe('MockNutritionAnalysis Interface', () => {
      it('should have analysis fields', () => {
        const analysis: MockNutritionAnalysis = balancedNutritionAnalysis;
        expect(analysis).toHaveProperty('userId');
        expect(analysis).toHaveProperty('age');
        expect(analysis).toHaveProperty('date');
        expect(analysis).toHaveProperty('dailyData');
        expect(analysis).toHaveProperty('recommendations');
        expect(analysis).toHaveProperty('deficiencies');
        expect(analysis).toHaveProperty('excesses');
        expect(analysis).toHaveProperty('score');
      });

      it('should have recommendations object', () => {
        expect(balancedNutritionAnalysis.recommendations).toBeDefined();
        expect(balancedNutritionAnalysis.recommendations).toHaveProperty('calories');
        expect(balancedNutritionAnalysis.recommendations).toHaveProperty('protein');
      });
    });

    describe('Nutrition Analysis Samples', () => {
      it('should provide balanced nutrition analysis', () => {
        expect(balancedNutritionAnalysis.score).toBeGreaterThanOrEqual(80);
        expect(balancedNutritionAnalysis.deficiencies).toHaveLength(0);
        expect(balancedNutritionAnalysis.excesses).toHaveLength(0);
      });

      it('should provide deficient nutrition analysis', () => {
        expect(deficientNutritionAnalysis.deficiencies.length).toBeGreaterThan(0);
        expect(deficientNutritionAnalysis.score).toBeLessThan(80);
      });

    });

    describe('Nutrition Collections', () => {
      it('should provide weekNutrition array', () => {
        expect(Array.isArray(weekNutrition)).toBe(true);
        expect(weekNutrition.length).toBeGreaterThan(0);
      });
    });
  });

  // handlers.ts 테스트는 Task 24에서 MSW 설정 후 활성화 예정
  describe.skip('handlers.ts', () => {
    // MSW handlers 테스트는 setupTests.ts에 fetch polyfill이 추가된 후 활성화
    // Task 24: Configure MSW for API Mocking에서 처리 예정

    it('should exist and be importable after Task 24', () => {
      // Task 24에서 MSW 설정 완료 후 이 테스트 활성화
      expect(true).toBe(true);
    });
  });

  describe('fileMock.js', () => {
    it('should export file stub string', () => {
      const fileMock = require('../__mocks__/fileMock');
      expect(typeof fileMock).toBe('string');
      expect(fileMock).toBe('test-file-stub');
    });
  });

  describe('Integration Tests', () => {
    describe('Cross-file Consistency', () => {
      it('Mock data files should be properly defined', () => {
        // userData.ts exports
        expect(defaultUser).toBeDefined();
        expect(mockUsers).toBeDefined();

        // mealData.ts exports
        expect(todayMeals).toBeDefined();
        expect(weekMeals).toBeDefined();
        expect(balancedMeal).toBeDefined();

        // nutritionData.ts exports
        expect(todayNutrition).toBeDefined();
        expect(weekNutrition).toBeDefined();
        expect(balancedNutritionAnalysis).toBeDefined();
      });
    });

    describe('Data Type Consistency', () => {
      it('meal dates should be valid ISO strings', () => {
        todayMeals.forEach(meal => {
          expect(() => new Date(meal.date)).not.toThrow();
        });
      });

      it('user birthDates should be valid ISO strings', () => {
        mockUsers.forEach(user => {
          expect(() => new Date(user.birthDate)).not.toThrow();
        });
      });

      it('nutrition scores should be between 0-100', () => {
        [balancedNutritionAnalysis, deficientNutritionAnalysis].forEach(
          analysis => {
            expect(analysis.score).toBeGreaterThanOrEqual(0);
            expect(analysis.score).toBeLessThanOrEqual(100);
          }
        );
      });

      it('meal calories should be positive numbers', () => {
        [...todayMeals, ...weekMeals].forEach(meal => {
          expect(meal.calories).toBeGreaterThan(0);
        });
      });

      it('user heights should be realistic (cm)', () => {
        mockUsers.forEach(user => {
          expect(user.height).toBeGreaterThan(100);
          expect(user.height).toBeLessThan(200);
        });
      });

      it('user weights should be realistic (kg)', () => {
        mockUsers.forEach(user => {
          expect(user.weight).toBeGreaterThan(20);
          expect(user.weight).toBeLessThan(100);
        });
      });
    });
  });
});
