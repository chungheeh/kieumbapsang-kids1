/**
 * TDD RED 단계: StorePage 컴포넌트 테스트
 *
 * Kids Mode 가맹점 찾기 페이지 테스트
 *
 * 테스트 범위:
 * - 페이지 헤더
 * - 검색 바
 * - 카테고리 필터
 * - 현재 위치 버튼
 * - 가게 목록
 * - 정렬 기능
 * - 이용 팁
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { StorePage } from '../StorePage';

describe('StorePage', () => {
  describe('페이지 헤더', () => {
    it('페이지 제목이 렌더링되어야 한다', () => {
      render(<StorePage />);

      expect(screen.getByText(/가맹점 찾기/i)).toBeInTheDocument();
    });

    it('페이지 설명이 렌더링되어야 한다', () => {
      render(<StorePage />);

      expect(screen.getByText(/급식카드를 쓸 수 있는 곳을 찾아봐요/i)).toBeInTheDocument();
    });
  });

  describe('검색 바', () => {
    it('검색 입력 필드가 렌더링되어야 한다', () => {
      render(<StorePage />);

      expect(screen.getByPlaceholderText(/가맹점 이름이나 주소를 검색하세요/i)).toBeInTheDocument();
    });

    it('필터 버튼이 렌더링되어야 한다', () => {
      const { container } = render(<StorePage />);

      // Filter 아이콘이 있는 버튼
      const filterButton = container.querySelector('.bg-green-500.hover\\:bg-green-600');
      expect(filterButton).toBeInTheDocument();
    });
  });

  describe('카테고리 필터', () => {
    it('4개의 카테고리 버튼이 렌더링되어야 한다', () => {
      const { container } = render(<StorePage />);

      // 카테고리 버튼 그리드 영역에서 확인
      const categoryGrid = container.querySelector('.grid.grid-cols-4');
      expect(categoryGrid).toBeInTheDocument();
      expect(categoryGrid?.textContent).toContain('전체');
      expect(categoryGrid?.textContent).toContain('식당');
      expect(categoryGrid?.textContent).toContain('편의점');
      expect(categoryGrid?.textContent).toContain('카페');
    });

    it('카테고리 버튼이 4열 그리드로 배치되어야 한다', () => {
      const { container } = render(<StorePage />);

      const grid = container.querySelector('.grid.grid-cols-4');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('현재 위치 버튼', () => {
    it('현재 위치 찾기 버튼이 렌더링되어야 한다', () => {
      render(<StorePage />);

      expect(screen.getByText(/현재 위치에서 찾기/i)).toBeInTheDocument();
    });
  });

  describe('가게 목록', () => {
    it('가까운 가맹점 제목이 렌더링되어야 한다', () => {
      render(<StorePage />);

      expect(screen.getByText(/가까운 가맹점/i)).toBeInTheDocument();
    });

    it('정렬 버튼이 렌더링되어야 한다', () => {
      render(<StorePage />);

      // 기본 정렬은 거리순
      expect(screen.getByText(/거리순/i)).toBeInTheDocument();
    });

    it('가게 카드가 렌더링되어야 한다', () => {
      render(<StorePage />);

      // 시안에서 첫 번째 가게 이름
      expect(screen.getByText(/행복한 밥상/i)).toBeInTheDocument();
    });
  });

  describe('이용 팁', () => {
    it('가맹점 이용 팁 섹션이 렌더링되어야 한다', () => {
      render(<StorePage />);

      expect(screen.getByText(/💡 가맹점 이용 팁/i)).toBeInTheDocument();
    });

    it('3개의 팁이 표시되어야 한다', () => {
      const { container } = render(<StorePage />);

      // 팁 섹션 영역에서 확인
      const tipsSection = container.querySelector('.from-orange-50.to-yellow-50');
      expect(tipsSection).toBeInTheDocument();
      expect(tipsSection?.textContent).toContain('급식카드');
      expect(tipsSection?.textContent).toContain('최대 9,000원');
      expect(tipsSection?.textContent).toContain('영양 균형을 위해');
    });
  });

  describe('레이아웃', () => {
    it('수직 레이아웃을 사용해야 한다', () => {
      const { container } = render(<StorePage />);

      const layout = container.querySelector('.space-y-6');
      expect(layout).toBeInTheDocument();
    });
  });

  describe('검색 기능', () => {
    it('검색어 입력 시 필터링되어야 한다', async () => {
      render(<StorePage />);

      const searchInput = screen.getByPlaceholderText(/가맹점 이름이나 주소를 검색하세요/i);
      await userEvent.type(searchInput, 'GS25');

      expect(screen.getByText(/GS25 역삼점/i)).toBeInTheDocument();
    });
  });
});
