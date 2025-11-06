import React, { useState, useMemo } from 'react';
import { Character } from '../components/Character';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';
import { getRandomTip } from '../utils/randomTips';
import { RecentMeals, MealRecord } from '../components/RecentMeals';
// import { AchievementSection } from '../components/AchievementSection';
import { ManualInputModal } from '../components/modals/ManualInputModal';

/**
 * HomePage Props 인터페이스
 */
export interface HomePageProps {
  onNavigateToStore?: () => void;
}

/**
 * HomePage 컴포넌트 - 키즈모드 메인 페이지
 * 
 * 새 디자인 적용:
 * - 캐릭터와 랜덤 팁
 * - 직접 추가 버튼
 * - RecentMeals (식사 기록)
 * - AchievementSection (성취 배지)
 */
const initialMeals: MealRecord[] = [
  {
    id: "1",
    time: "12:20",
    foodName: "김밥",
    calories: 320,
    grams: 250,
  },
  {
    id: "2",
    time: "08:30",
    foodName: "우유",
    calories: 130,
    grams: 200,
  },
  {
    id: "3",
    time: "19:00",
    foodName: "라면",
    calories: 500,
    grams: 400,
  },
  {
    id: "4",
    time: "14:15",
    foodName: "사과",
    calories: 95,
    grams: 180,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigateToStore }) => {
  const [isManualInputOpen, setIsManualInputOpen] = useState(false);
  const [meals, setMeals] = useState<MealRecord[]>(initialMeals);
  const randomTip = useMemo(() => getRandomTip(), []);

  const handleAddMeal = (meal: MealRecord) => {
    setMeals([meal, ...meals]);
  };

  const handleUpdateMeal = (updatedMeal: MealRecord) => {
    setMeals(meals.map(meal => meal.id === updatedMeal.id ? updatedMeal : meal));
  };

  const handleDeleteMeal = (id: string) => {
    setMeals(meals.filter(meal => meal.id !== id));
  };

  return (
    <div className="space-y-6 pb-4">
      {/* Welcome Character & Add Meal Button */}
      <div className="flex items-center justify-between gap-4">
        <Character 
          name="bunny"
          message={randomTip}
        />
        <Button
          onClick={() => setIsManualInputOpen(true)}
          className="gradient-green text-white rounded-2xl h-11 px-6 shadow-lg btn-animation flex-shrink-0"
        >
          <Plus className="w-5 h-5 mr-1" />
          직접추가
        </Button>
      </div>

      {/* Recent Meals */}
      <RecentMeals 
        meals={meals}
        onAddMeal={handleAddMeal}
        onUpdateMeal={handleUpdateMeal}
        onDeleteMeal={handleDeleteMeal}
      />

      {/* Achievement Badges - 임시 배지 섹션 */}
      <div className="card-rounded p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">나의 배지 🏆</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">⭐</span>
            </div>
            <p className="mt-2 text-sm text-gray-600">첫 식사</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-3xl opacity-30">🎯</span>
            </div>
            <p className="mt-2 text-sm text-gray-400">7일 연속</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-3xl opacity-30">💪</span>
            </div>
            <p className="mt-2 text-sm text-gray-400">건강 챔피언</p>
          </div>
        </div>
      </div>

      {/* Health Tip Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 오늘의 건강 팁</h3>
        <p className="text-gray-700">{randomTip}</p>
      </div>

      {/* Manual Input Modal */}
      <ManualInputModal
        open={isManualInputOpen}
        onOpenChange={setIsManualInputOpen}
        onSave={handleAddMeal}
      />
    </div>
  );
};