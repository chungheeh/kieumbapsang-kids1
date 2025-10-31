/**
 * AchievementSection 컴포넌트 (시안 기반)
 *
 * Kids Mode 배지 시스템 컴포넌트
 *
 * **시안 디자인 스펙:**
 * - 그라데이션 배경: from-yellow-50 to-orange-50
 * - 4개 배지: 5일 연속, 영양 균형, 채소 챔피언, 건강 지킴이
 * - 잠금 해제 상태: bg-white, border-gray-200, hover:scale-105, animate-pulse
 * - 잠금 상태: bg-gray-100, opacity-50
 * - 반응형 그리드: grid-cols-2 md:grid-cols-4
 * - 배지 아이콘: Flame, Trophy, Star, Award (lucide-react)
 */

import React from 'react';
import { Card } from './ui/card';
import { Trophy, Award, Star, Flame, LucideIcon } from 'lucide-react';

/**
 * 배지 데이터 인터페이스
 */
interface Achievement {
  /**
   * 고유 ID
   */
  id: number;

  /**
   * 배지 아이콘 컴포넌트
   */
  icon: LucideIcon;

  /**
   * 배지 제목
   */
  title: string;

  /**
   * 배지 설명
   */
  description: string;

  /**
   * 배지 색상 (HEX)
   */
  color: string;

  /**
   * 잠금 해제 여부
   */
  unlocked: boolean;
}

/**
 * 배지 목록 (시안 기준)
 *
 * 4개의 배지:
 * 1. 5일 연속 기록 (Flame, 빨강, 해제됨)
 * 2. 영양 균형 달인 (Trophy, 주황, 해제됨)
 * 3. 채소 챔피언 (Star, 초록, 잠김)
 * 4. 건강 지킴이 (Award, 보라, 잠김)
 */
const achievements: Achievement[] = [
  {
    id: 1,
    icon: Flame,
    title: '5일 연속 기록',
    description: '매일 식사를 기록하고 있어요!',
    color: '#EF4444',
    unlocked: true,
  },
  {
    id: 2,
    icon: Trophy,
    title: '영양 균형 달인',
    description: '일주일간 영양소를 골고루 먹었어요',
    color: '#F59E0B',
    unlocked: true,
  },
  {
    id: 3,
    icon: Star,
    title: '채소 챔피언',
    description: '채소를 충분히 먹었어요',
    color: '#10B981',
    unlocked: false,
  },
  {
    id: 4,
    icon: Award,
    title: '건강 지킴이',
    description: '한 달간 건강하게 식사했어요',
    color: '#8B5CF6',
    unlocked: false,
  },
];

/**
 * AchievementSection 컴포넌트
 *
 * Kids Mode에서 사용자의 달성 배지를 표시하는 섹션입니다.
 * 잠금 해제된 배지는 애니메이션과 호버 효과가 있으며,
 * 잠긴 배지는 회색 톤으로 표시됩니다.
 *
 * @returns {React.ReactElement} AchievementSection UI
 *
 * @example
 * ```tsx
 * <AchievementSection />
 * ```
 */
export const AchievementSection: React.FC = () => {
  return (
    <Card className="p-6 border-2 bg-gradient-to-br from-yellow-50 to-orange-50">
      {/* 섹션 헤더 */}
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-6 h-6 text-yellow-600" />
        <h3 className="text-gray-900">나의 배지</h3>
      </div>

      {/* 배지 그리드 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;

          return (
            <div
              key={achievement.id}
              className={`p-4 rounded-xl border-2 text-center transition-all ${
                achievement.unlocked
                  ? 'bg-white border-gray-200 hover:scale-105 cursor-pointer'
                  : 'bg-gray-100 border-gray-200 opacity-50'
              }`}
            >
              {/* 아이콘 컨테이너 */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  achievement.unlocked ? 'animate-pulse' : ''
                }`}
                style={{
                  backgroundColor: achievement.unlocked
                    ? `${achievement.color}20`
                    : '#E5E7EB',
                }}
              >
                <Icon
                  className="w-8 h-8"
                  style={{
                    color: achievement.unlocked ? achievement.color : '#9CA3AF',
                  }}
                />
              </div>

              {/* 배지 제목 */}
              <p className="text-sm text-gray-900 font-semibold mb-1">
                {achievement.title}
              </p>

              {/* 배지 설명 */}
              <p className="text-xs text-gray-600 mb-2">
                {achievement.description}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
