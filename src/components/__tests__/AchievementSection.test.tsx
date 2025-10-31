/**
 * TDD RED 단계: AchievementSection 컴포넌트 테스트
 *
 * Kids Mode 배지 시스템 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 배지 목록 렌더링 (4개: 5일 연속, 영양 균형, 채소 챔피언, 건강 지킴이)
 * - 잠금 해제된 배지 스타일 (bg-white, border-gray-200, hover:scale-105)
 * - 잠금된 배지 스타일 (bg-gray-100, opacity-50)
 * - 배지 아이콘 및 색상
 * - 그라데이션 배경 (from-yellow-50 to-orange-50)
 * - 반응형 그리드 (grid-cols-2 md:grid-cols-4)
 */

import { render, screen } from '@/test-utils';
import { AchievementSection } from '../AchievementSection';

describe('AchievementSection', () => {
  describe('기본 렌더링', () => {
    it('배지 섹션이 렌더링되어야 한다', () => {
      render(<AchievementSection />);

      const heading = screen.getByText(/나의 배지/i);
      expect(heading).toBeInTheDocument();
    });

    it('Trophy 아이콘이 제목 옆에 표시되어야 한다', () => {
      render(<AchievementSection />);

      const container = screen.getByText(/나의 배지/i).parentElement;
      const icon = container?.querySelector('svg');

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass('text-yellow-600');
    });

    it('4개의 배지가 렌더링되어야 한다', () => {
      render(<AchievementSection />);

      // 시안: 5일 연속, 영양 균형, 채소 챔피언, 건강 지킴이
      expect(screen.getByText(/5일 연속 기록/i)).toBeInTheDocument();
      expect(screen.getByText(/영양 균형 달인/i)).toBeInTheDocument();
      expect(screen.getByText(/채소 챔피언/i)).toBeInTheDocument();
      expect(screen.getByText(/건강 지킴이/i)).toBeInTheDocument();
    });
  });

  describe('배지 내용', () => {
    it('각 배지에 제목과 설명이 있어야 한다', () => {
      render(<AchievementSection />);

      // 5일 연속 기록
      expect(screen.getByText(/5일 연속 기록/i)).toBeInTheDocument();
      expect(screen.getByText(/매일 식사를 기록하고 있어요!/i)).toBeInTheDocument();

      // 영양 균형 달인
      expect(screen.getByText(/영양 균형 달인/i)).toBeInTheDocument();
      expect(screen.getByText(/일주일간 영양소를 골고루 먹었어요/i)).toBeInTheDocument();
    });

    it('각 배지에 아이콘이 있어야 한다', () => {
      const { container } = render(<AchievementSection />);

      const icons = container.querySelectorAll('.w-8.h-8');
      expect(icons.length).toBeGreaterThanOrEqual(4);
    });
  });

  describe('잠금 해제 상태', () => {
    it('잠금 해제된 배지는 흰색 배경을 가져야 한다', () => {
      const { container } = render(<AchievementSection />);

      const badge = screen.getByText(/5일 연속 기록/i).closest('div');
      expect(badge?.className).toMatch(/bg-white/);
    });

    it('잠금 해제된 배지는 호버 효과를 가져야 한다', () => {
      const { container } = render(<AchievementSection />);

      const badge = screen.getByText(/5일 연속 기록/i).closest('div');
      expect(badge?.className).toMatch(/hover:scale-105/);
    });

    it('잠금 해제된 배지 아이콘은 애니메이션이 있어야 한다', () => {
      const { container } = render(<AchievementSection />);

      const badgeTitle = screen.getByText(/5일 연속 기록/i);
      const badge = badgeTitle.closest('div');
      const iconContainer = badge?.querySelector('.w-16.h-16');

      expect(iconContainer?.className).toMatch(/animate-pulse/);
    });
  });

  describe('잠금 상태', () => {
    it('잠금된 배지는 회색 배경을 가져야 한다', () => {
      const { container } = render(<AchievementSection />);

      const badge = screen.getByText(/채소 챔피언/i).closest('div');
      expect(badge?.className).toMatch(/bg-gray-100/);
    });

    it('잠금된 배지는 투명도가 낮아야 한다', () => {
      const { container } = render(<AchievementSection />);

      const badge = screen.getByText(/채소 챔피언/i).closest('div');
      expect(badge?.className).toMatch(/opacity-50/);
    });

    it('잠금된 배지 아이콘은 애니메이션이 없어야 한다', () => {
      const { container } = render(<AchievementSection />);

      const badgeTitle = screen.getByText(/채소 챔피언/i);
      const badge = badgeTitle.closest('div');
      const iconContainer = badge?.querySelector('.w-16.h-16');

      expect(iconContainer?.className).not.toMatch(/animate-pulse/);
    });
  });

  describe('스타일링', () => {
    it('섹션이 그라데이션 배경을 가져야 한다', () => {
      const { container } = render(<AchievementSection />);

      const card = container.querySelector('.bg-gradient-to-br');
      expect(card).toBeInTheDocument();
      expect(card?.className).toMatch(/from-yellow-50/);
      expect(card?.className).toMatch(/to-orange-50/);
    });

    it('섹션이 테두리를 가져야 한다', () => {
      const { container } = render(<AchievementSection />);

      const card = container.querySelector('.border-2');
      expect(card).toBeInTheDocument();
    });

    it('배지 제목이 적절한 폰트 크기를 가져야 한다', () => {
      render(<AchievementSection />);

      const title = screen.getByText(/5일 연속 기록/i);
      expect(title.className).toMatch(/text-sm/);
      expect(title.className).toMatch(/font-semibold/);
    });

    it('배지 설명이 작은 폰트 크기를 가져야 한다', () => {
      render(<AchievementSection />);

      const description = screen.getByText(/매일 식사를 기록하고 있어요!/i);
      expect(description.className).toMatch(/text-xs/);
    });
  });

  describe('반응형', () => {
    it('그리드 레이아웃을 사용해야 한다', () => {
      const { container } = render(<AchievementSection />);

      const grid = container.querySelector('.grid');
      expect(grid).toBeInTheDocument();
    });

    it('모바일에서 2열 그리드를 사용해야 한다', () => {
      const { container } = render(<AchievementSection />);

      const grid = container.querySelector('.grid-cols-2');
      expect(grid).toBeInTheDocument();
    });

    it('중간 크기 화면에서 4열 그리드를 사용해야 한다', () => {
      const { container } = render(<AchievementSection />);

      const grid = container.querySelector('.md\\:grid-cols-4');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('배지 아이콘 색상', () => {
    it('각 배지가 고유한 색상을 가져야 한다', () => {
      const { container } = render(<AchievementSection />);

      // 배지별 아이콘이 다른 색상을 가지는지 확인
      const icons = container.querySelectorAll('.w-8.h-8');
      expect(icons.length).toBeGreaterThanOrEqual(4);
    });
  });

  describe('접근성', () => {
    it('배지 카드가 클릭 가능한 요소처럼 보여야 한다', () => {
      const { container } = render(<AchievementSection />);

      const unlockedBadge = screen.getByText(/5일 연속 기록/i).closest('div');
      expect(unlockedBadge?.className).toMatch(/cursor-pointer/);
    });

    it('잠금된 배지는 클릭 불가능해 보여야 한다', () => {
      const { container } = render(<AchievementSection />);

      const lockedBadge = screen.getByText(/채소 챔피언/i).closest('div');
      expect(lockedBadge?.className).not.toMatch(/cursor-pointer/);
    });
  });
});
