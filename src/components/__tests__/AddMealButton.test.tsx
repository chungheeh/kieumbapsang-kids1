/**
 * TDD RED 단계: AddMealButton 컴포넌트 테스트
 *
 * Kids Mode 식사 추가 버튼 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 3개 버튼 렌더링 (사진으로 추가, 직접 입력하기, 가맹점 찾기)
 * - 버튼 스타일 및 호버 효과
 * - 아이콘 및 색상
 * - 클릭 이벤트
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { AddMealButton } from '../AddMealButton';

describe('AddMealButton', () => {
  describe('버튼 렌더링', () => {
    it('3개의 추가 버튼이 렌더링되어야 한다', () => {
      render(<AddMealButton />);

      expect(screen.getByText(/사진으로 추가/i)).toBeInTheDocument();
      expect(screen.getByText(/직접 입력하기/i)).toBeInTheDocument();
      expect(screen.getByText(/가맹점 찾기/i)).toBeInTheDocument();
    });

    it('각 버튼에 설명 텍스트가 있어야 한다', () => {
      render(<AddMealButton />);

      expect(screen.getByText(/영양성분표를 찍으면 자동으로 입력돼요/i)).toBeInTheDocument();
      expect(screen.getByText(/먹은 음식을 검색하고 선택해요/i)).toBeInTheDocument();
      expect(screen.getByText(/근처에서 급식카드를 쓸 수 있는 곳/i)).toBeInTheDocument();
    });

    it('각 버튼에 아이콘이 있어야 한다', () => {
      const { container } = render(<AddMealButton />);

      const icons = container.querySelectorAll('svg.w-8.h-8');
      expect(icons.length).toBe(3);
    });
  });

  describe('버튼 스타일', () => {
    it('사진으로 추가 버튼이 초록색 아이콘을 가져야 한다', () => {
      const { container } = render(<AddMealButton />);

      const cameraButton = screen.getByText(/사진으로 추가/i).closest('.p-6');
      const iconContainer = cameraButton?.querySelector('.bg-green-100');

      expect(iconContainer).toBeInTheDocument();
      expect(iconContainer?.querySelector('.text-green-600')).toBeInTheDocument();
    });

    it('직접 입력하기 버튼이 파란색 아이콘을 가져야 한다', () => {
      const { container } = render(<AddMealButton />);

      const manualButton = screen.getByText(/직접 입력하기/i).closest('.p-6');
      const iconContainer = manualButton?.querySelector('.bg-blue-100');

      expect(iconContainer).toBeInTheDocument();
      expect(iconContainer?.querySelector('.text-blue-600')).toBeInTheDocument();
    });

    it('가맹점 찾기 버튼이 보라색 아이콘을 가져야 한다', () => {
      const { container } = render(<AddMealButton />);

      const storeButton = screen.getByText(/가맹점 찾기/i).closest('.p-6');
      const iconContainer = storeButton?.querySelector('.bg-purple-100');

      expect(iconContainer).toBeInTheDocument();
      expect(iconContainer?.querySelector('.text-purple-600')).toBeInTheDocument();
    });

    it('모든 버튼이 호버 효과를 가져야 한다', () => {
      const { container } = render(<AddMealButton />);

      const buttons = container.querySelectorAll('.hover\\:shadow-lg');
      expect(buttons.length).toBe(3);
    });

    it('아이콘 컨테이너가 호버 시 확대되어야 한다', () => {
      const { container } = render(<AddMealButton />);

      const iconContainers = container.querySelectorAll('.group-hover\\:scale-110');
      expect(iconContainers.length).toBe(3);
    });
  });

  describe('레이아웃', () => {
    it('그리드 레이아웃을 사용해야 한다', () => {
      const { container } = render(<AddMealButton />);

      const grid = container.querySelector('.grid.grid-cols-1');
      expect(grid).toBeInTheDocument();
    });

    it('중간 크기 화면에서 3열 그리드를 사용해야 한다', () => {
      const { container } = render(<AddMealButton />);

      const grid = container.querySelector('.md\\:grid-cols-3');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('클릭 이벤트', () => {
    it('가맹점 찾기 버튼 클릭 시 콜백이 호출되어야 한다', async () => {
      const onNavigateToStore = jest.fn();
      render(<AddMealButton onNavigateToStore={onNavigateToStore} />);

      const storeButton = screen.getByText(/가맹점 찾기/i).closest('.cursor-pointer');
      if (storeButton) {
        await userEvent.click(storeButton);
      }

      expect(onNavigateToStore).toHaveBeenCalledTimes(1);
    });

    it('사진으로 추가 버튼 클릭 시 모달이 열려야 한다', async () => {
      render(<AddMealButton />);

      // 모달이 처음에는 보이지 않아야 함
      expect(screen.queryByText(/식사 추가/i)).not.toBeInTheDocument();

      // 사진으로 추가 버튼 클릭
      const cameraButton = screen.getByText(/사진으로 추가/i).closest('.cursor-pointer');
      if (cameraButton) {
        await userEvent.click(cameraButton);
      }

      // 모달이 열려야 함
      expect(screen.getByText(/식사 추가/i)).toBeInTheDocument();
    });

    it('직접 입력하기 버튼 클릭 시 모달이 열려야 한다', async () => {
      render(<AddMealButton />);

      // 모달이 처음에는 보이지 않아야 함
      expect(screen.queryByText(/식사 추가/i)).not.toBeInTheDocument();

      // 직접 입력하기 버튼 클릭
      const manualButton = screen.getByText(/직접 입력하기/i).closest('.cursor-pointer');
      if (manualButton) {
        await userEvent.click(manualButton);
      }

      // 모달이 열려야 함
      expect(screen.getByText(/식사 추가/i)).toBeInTheDocument();
    });
  });

  describe('접근성', () => {
    it('모든 버튼이 클릭 가능한 커서를 가져야 한다', () => {
      const { container } = render(<AddMealButton />);

      const buttons = container.querySelectorAll('.cursor-pointer');
      expect(buttons.length).toBeGreaterThanOrEqual(3);
    });
  });
});
