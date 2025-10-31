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

import React, { useMemo } from 'react';
import { MealRecords } from '../components/MealRecords';
import { AddMealButton } from '../components/AddMealButton';
import { AchievementSection } from '../components/AchievementSection';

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
 * 건강 팁 목록 (시안 기준)
 */
const healthTips = [
  '점심 식사 후 30분 정도 걸으면 소화도 잘 되고 기분도 좋아져요!',
  '하루에 물 6~8잔을 마시면 건강에 좋아요!',
  '아침을 꼭 챙겨 먹으면 하루를 활기차게 시작할 수 있어요!',
  '과일과 채소를 다양한 색깔로 먹으면 영양소를 골고루 섭취할 수 있어요!',
  '식사할 때는 천천히 꼭꼭 씹어 먹는 것이 좋아요!',
  '야식보다는 일찍 저녁을 먹으면 숙면에 도움이 돼요!',
  '간식은 과자보다 과일이나 견과류를 선택하는 게 좋아요!',
  '매일 규칙적인 시간에 식사하면 건강에 도움이 돼요!',
  '단 음료보다는 물이나 우유를 마시는 게 더 건강해요!',
  '식사 전에 손을 깨끗이 씻는 습관을 길러요!',
];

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
  /**
   * 랜덤 건강 팁 선택 (컴포넌트 마운트 시 1회만)
   */
  const randomTip = useMemo(() => {
    return healthTips[Math.floor(Math.random() * healthTips.length)];
  }, []);

  return (
    <div className="space-y-6">
      {/* 식사 기록 (오늘 + 최근) */}
      <MealRecords />

      {/* 식사 추가 버튼 */}
      <AddMealButton onNavigateToStore={onNavigateToStore} />

      {/* 배지 섹션 */}
      <AchievementSection />

      {/* 건강 팁 */}
      <p className="text-gray-700 text-center">
        💡 <span className="font-semibold">오늘의 건강 팁!</span> {randomTip}
      </p>
    </div>
  );
};
