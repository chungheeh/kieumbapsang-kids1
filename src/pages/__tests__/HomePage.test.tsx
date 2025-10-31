/**
 * TDD RED 단계: HomePage 컴포넌트 테스트
 *
 * Kids Mode 홈페이지 통합 테스트
 *
 * 테스트 범위:
 * - MealRecords 컴포넌트 렌더링
 * - AddMealButton 컴포넌트 렌더링
 * - AchievementSection 컴포넌트 렌더링
 * - 건강 팁 렌더링
 * - 레이아웃 및 간격
 */

import { render, screen } from '@/test-utils';
import { HomePage } from '../HomePage';

describe('HomePage', () => {
  describe('컴포넌트 렌더링', () => {
    it('MealRecords 컴포넌트가 렌더링되어야 한다', () => {
      render(<HomePage />);

      // MealRecords의 특징적인 텍스트로 확인
      expect(screen.getByText(/오늘의 식사/i)).toBeInTheDocument();
    });

    it('AddMealButton 컴포넌트가 렌더링되어야 한다', () => {
      render(<HomePage />);

      // AddMealButton의 버튼들로 확인
      expect(screen.getByText(/사진으로 추가/i)).toBeInTheDocument();
      expect(screen.getByText(/직접 입력하기/i)).toBeInTheDocument();
      expect(screen.getByText(/가맹점 찾기/i)).toBeInTheDocument();
    });

    it('AchievementSection 컴포넌트가 렌더링되어야 한다', () => {
      render(<HomePage />);

      // AchievementSection의 특징적인 텍스트로 확인
      expect(screen.getByText(/나의 배지/i)).toBeInTheDocument();
    });

    it('건강 팁이 렌더링되어야 한다', () => {
      render(<HomePage />);

      // 건강 팁 텍스트 확인
      expect(screen.getByText(/오늘의 건강 팁!/i)).toBeInTheDocument();
    });
  });

  describe('레이아웃', () => {
    it('컴포넌트들이 수직으로 배치되어야 한다', () => {
      const { container } = render(<HomePage />);

      // space-y-6 클래스로 간격 확인
      const layout = container.querySelector('.space-y-6');
      expect(layout).toBeInTheDocument();
    });
  });

  describe('Props 전달', () => {
    it('onNavigateToStore가 AddMealButton에 전달되어야 한다', () => {
      const onNavigateToStore = jest.fn();
      render(<HomePage onNavigateToStore={onNavigateToStore} />);

      // 가맹점 찾기 버튼 클릭
      const storeButton = screen.getByText(/가맹점 찾기/i).closest('.cursor-pointer');
      if (storeButton) {
        storeButton.click();
      }

      expect(onNavigateToStore).toHaveBeenCalledTimes(1);
    });
  });

  describe('컴포넌트 순서', () => {
    it('컴포넌트들이 올바른 순서로 렌더링되어야 한다', () => {
      const { container } = render(<HomePage />);

      const parent = container.querySelector('.space-y-6');
      const children = parent?.children;

      expect(children).toBeTruthy();
      expect(children!.length).toBeGreaterThanOrEqual(4);

      // 순서: MealRecords, AddMealButton, AchievementSection, 건강 팁
      // 첫 번째: MealRecords (오늘의 식사 포함)
      expect(children![0].textContent).toContain('오늘의 식사');
    });
  });
});
