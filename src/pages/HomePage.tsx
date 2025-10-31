/**
 * HomePage 컴포넌트 (시안 기반)
 *
 * Kids Mode 메인 페이지
 *
 * **시안 디자인 스펙:**
 * - MealRecords: 오늘의 식사 + 최근 식사 기록
 * - AddMealButton: 3개 추가 방법 버튼
 * - AchievementSection: 배지 시스템
 * - 건강 팁: 랜덤 건강 팁 메시지
 * - 레이아웃: space-y-6 (24px 간격)
 */

import React from 'react';
import { MealRecords } from '../components/MealRecords';
import { AddMealButton } from '../components/AddMealButton';
import { AchievementSection } from '../components/AchievementSection';
import { HealthTipSection } from '../components/HealthTipSection';

/**
 * HomePage Props 인터페이스
 */
export interface HomePageProps {
  /**
   * 가맹점 페이지로 이동하는 콜백
   */
  onNavigateToStore?: () => void;
}

/**
 * HomePage 컴포넌트
 *
 * Kids Mode의 메인 페이지로 다음 섹션들을 포함합니다:
 * 1. MealRecords - 식사 기록
 * 2. AddMealButton - 식사 추가 버튼
 * 3. AchievementSection - 배지 시스템
 * 4. 건강 팁 - 랜덤 건강 팁
 *
 * @param {HomePageProps} props - 컴포넌트 속성
 * @returns {React.ReactElement} HomePage UI
 *
 * @example
 * ```tsx
 * <HomePage onNavigateToStore={() => navigate('/stores')} />
 * ```
 */
export const HomePage: React.FC<HomePageProps> = ({ onNavigateToStore }) => {
  return (
    <div className="space-y-6">
      {/* 식사 기록 (오늘 + 최근) */}
      <MealRecords />

      {/* 식사 추가 버튼 */}
      <AddMealButton onNavigateToStore={onNavigateToStore} />

      {/* 배지 섹션 */}
      <AchievementSection />

      {/* 건강 팁 */}
      <HealthTipSection />
    </div>
  );
};
