/**
 * TDD RED 단계: MealRecords 컴포넌트 테스트
 *
 * Kids Mode 식사 기록 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 오늘의 식사 섹션 (아침, 점심, 저녁, 간식)
 * - 식사 기록 상태 (기록됨/기록 안함)
 * - 총 칼로리 표시
 * - 최근 식사 기록 목록
 * - 더보기/접기 기능
 * - 영양 점수 표시
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { MealRecords } from '../MealRecords';

describe('MealRecords', () => {
  describe('오늘의 식사 섹션', () => {
    it('오늘의 식사 제목이 표시되어야 한다', () => {
      render(<MealRecords />);

      expect(screen.getByText(/오늘의 식사/i)).toBeInTheDocument();
    });

    it('4개의 식사 타입이 렌더링되어야 한다 (아침, 점심, 저녁, 간식)', () => {
      render(<MealRecords />);

      // getAllByText를 사용하여 모든 매칭 확인
      const meals = screen.getAllByText(/^아침$|^점심$|^저녁$|^간식$/);
      expect(meals.length).toBeGreaterThanOrEqual(4);
    });

    it('총 칼로리가 배지로 표시되어야 한다', () => {
      const { container } = render(<MealRecords />);

      // 시안: 기록된 식사의 칼로리 합계 (오늘의 식사 섹션의 배지)
      const calorieBadges = screen.getAllByText(/kcal/i);
      expect(calorieBadges.length).toBeGreaterThanOrEqual(1);

      // bg-green-100 클래스를 가진 배지 확인
      const greenBadge = container.querySelector('.bg-green-100.text-green-700');
      expect(greenBadge).toBeInTheDocument();
    });
  });

  describe('식사 기록 상태', () => {
    it('기록된 식사는 흰색 배경을 가져야 한다', () => {
      const { container } = render(<MealRecords />);

      const breakfast = screen.getByText(/^아침$/).closest('div');
      expect(breakfast?.className).toMatch(/bg-white/);
    });

    it('기록되지 않은 식사는 회색 배경과 점선 테두리를 가져야 한다', () => {
      const { container } = render(<MealRecords />);

      const dinner = screen.getByText(/^저녁$/).closest('div');
      expect(dinner?.className).toMatch(/bg-gray-50/);
      expect(dinner?.className).toMatch(/border-dashed/);
    });

    it('기록된 식사는 시간과 음식 정보를 표시해야 한다', () => {
      render(<MealRecords />);

      // 시안: 아침 - 08:30, 우유, 식빵, 계란
      expect(screen.getByText(/08:30/)).toBeInTheDocument();
      expect(screen.getByText(/우유, 식빵, 계란/i)).toBeInTheDocument();
    });

    it('기록되지 않은 식사는 "기록 안함"을 표시해야 한다', () => {
      render(<MealRecords />);

      expect(screen.getByText(/기록 안함/i)).toBeInTheDocument();
    });
  });

  describe('최근 식사 기록', () => {
    it('최근 식사 기록 제목이 표시되어야 한다', () => {
      render(<MealRecords />);

      expect(screen.getByText(/최근 식사 기록/i)).toBeInTheDocument();
    });

    it('초기에는 1개의 최근 기록만 표시되어야 한다', () => {
      const { container } = render(<MealRecords />);

      // 시안: 처음에는 recentMeals.slice(0, 1)만 표시
      const recentMealCards = container.querySelectorAll('.hover\\:border-green-200');
      expect(recentMealCards.length).toBe(1);
    });

    it('최근 기록에 영양 점수 배지가 표시되어야 한다', () => {
      render(<MealRecords />);

      // 시안: 좋아요/보통/개선필요
      const scoreBadges = screen.queryAllByText(/(좋아요|보통|개선필요)/i);
      expect(scoreBadges.length).toBeGreaterThanOrEqual(1);
    });

    it('최근 기록에 식사 타입 배지가 표시되어야 한다', () => {
      render(<MealRecords />);

      // 시안: 점심, 아침, 저녁 등
      const mealTypeBadges = screen.queryAllByText(/(^점심$|^아침$|^저녁$)/);
      expect(mealTypeBadges.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('더보기/접기 기능', () => {
    it('더보기 버튼이 표시되어야 한다', () => {
      render(<MealRecords />);

      const moreButton = screen.getByRole('button', { name: /더보기/i });
      expect(moreButton).toBeInTheDocument();
    });

    it('더보기 클릭 시 모든 기록이 표시되어야 한다', async () => {
      const { container } = render(<MealRecords />);

      const moreButton = screen.getByRole('button', { name: /더보기/i });
      await userEvent.click(moreButton);

      // 모든 기록 표시 확인
      const recentMealCards = container.querySelectorAll('.hover\\:border-green-200');
      expect(recentMealCards.length).toBeGreaterThan(1);
    });

    it('더보기 클릭 후 "접기" 버튼이 표시되어야 한다', async () => {
      render(<MealRecords />);

      const moreButton = screen.getByRole('button', { name: /더보기/i });
      await userEvent.click(moreButton);

      const collapseButton = screen.getByRole('button', { name: /접기/i });
      expect(collapseButton).toBeInTheDocument();
    });

    it('접기 클릭 시 1개 기록만 표시되어야 한다', async () => {
      const { container } = render(<MealRecords />);

      // 더보기 클릭
      const moreButton = screen.getByRole('button', { name: /더보기/i });
      await userEvent.click(moreButton);

      // 접기 클릭
      const collapseButton = screen.getByRole('button', { name: /접기/i });
      await userEvent.click(collapseButton);

      // 1개만 표시 확인
      const recentMealCards = container.querySelectorAll('.hover\\:border-green-200');
      expect(recentMealCards.length).toBe(1);
    });
  });

  describe('스타일링', () => {
    it('카드 컴포넌트를 사용해야 한다', () => {
      const { container } = render(<MealRecords />);

      const card = container.querySelector('.p-5.border-2');
      expect(card).toBeInTheDocument();
    });

    it('구분선이 있어야 한다', () => {
      const { container } = render(<MealRecords />);

      const divider = container.querySelector('.border-t-2.border-gray-100');
      expect(divider).toBeInTheDocument();
    });

    it('오늘의 식사가 그리드 레이아웃을 사용해야 한다', () => {
      const { container } = render(<MealRecords />);

      const grid = container.querySelector('.grid-cols-2');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('반응형', () => {
    it('중간 크기 화면에서 4열 그리드를 사용해야 한다', () => {
      const { container } = render(<MealRecords />);

      const grid = container.querySelector('.md\\:grid-cols-4');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('접근성', () => {
    it('더보기 버튼이 키보드로 접근 가능해야 한다', () => {
      render(<MealRecords />);

      const moreButton = screen.getByRole('button', { name: /더보기/i });
      moreButton.focus();
      expect(moreButton).toHaveFocus();
    });

    it('최근 기록 카드가 호버 효과를 가져야 한다', () => {
      const { container } = render(<MealRecords />);

      const card = container.querySelector('.hover\\:border-green-200');
      expect(card).toBeInTheDocument();
    });
  });
});
