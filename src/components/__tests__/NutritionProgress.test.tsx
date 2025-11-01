/**
 * TDD RED 단계: NutritionProgress 컴포넌트 테스트
 *
 * Kids Mode 영양 진행률 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 프로그레스 바 렌더링
 * - 색상 코딩 (green/yellow/red)
 * - 아이콘 표시
 * - 피드백 메시지
 * - 진행률 업데이트
 */

import { render, screen } from '@/test-utils';
import { NutritionProgress } from '../NutritionProgress';

describe('NutritionProgress', () => {
  describe('프로그레스 바 렌더링', () => {
    it('프로그레스 바가 렌더링되어야 한다', () => {
      render(<NutritionProgress current={50} target={100} label="칼로리" />);

      // 프로그레스 바 확인
      const progressBar = screen.getByRole('progressbar');
      expect(progressBar).toBeInTheDocument();
    });

    it('라벨이 표시되어야 한다', () => {
      render(<NutritionProgress current={50} target={100} label="단백질" />);

      expect(screen.getByText(/단백질/i)).toBeInTheDocument();
    });

    it('현재 값과 목표 값이 표시되어야 한다', () => {
      render(<NutritionProgress current={50} target={100} label="칼로리" />);

      expect(screen.getByText(/50\.0 \/ 100\.0/)).toBeInTheDocument();
    });
  });

  describe('색상 코딩', () => {
    it('80% 이상일 때 초록색이어야 한다', () => {
      const { container } = render(<NutritionProgress current={80} target={100} label="칼로리" />);

      const progressBar = container.querySelector('[role="progressbar"]');
      expect(progressBar).toHaveClass('bg-green-500');
    });

    it('60-79%일 때 노란색이어야 한다', () => {
      const { container } = render(<NutritionProgress current={70} target={100} label="칼로리" />);

      const progressBar = container.querySelector('[role="progressbar"]');
      expect(progressBar).toHaveClass('bg-yellow-500');
    });

    it('60% 미만일 때 빨간색이어야 한다', () => {
      const { container } = render(<NutritionProgress current={50} target={100} label="칼로리" />);

      const progressBar = container.querySelector('[role="progressbar"]');
      expect(progressBar).toHaveClass('bg-red-500');
    });
  });

  describe('피드백 메시지', () => {
    it('80% 이상일 때 "잘하고 있어요!" 메시지가 표시되어야 한다', () => {
      render(<NutritionProgress current={90} target={100} label="칼로리" />);

      expect(screen.getByText(/잘하고 있어요!/i)).toBeInTheDocument();
    });

    it('60-79%일 때 "조금만 더!" 메시지가 표시되어야 한다', () => {
      render(<NutritionProgress current={70} target={100} label="칼로리" />);

      expect(screen.getByText(/조금만 더!/i)).toBeInTheDocument();
    });

    it('60% 미만일 때 "더 필요해요" 메시지가 표시되어야 한다', () => {
      render(<NutritionProgress current={50} target={100} label="칼로리" />);

      expect(screen.getByText(/더 필요해요/i)).toBeInTheDocument();
    });
  });

  describe('아이콘', () => {
    it('아이콘이 표시되어야 한다', () => {
      const { container } = render(<NutritionProgress current={80} target={100} label="칼로리" />);

      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe('진행률 계산', () => {
    it('진행률이 정확하게 계산되어야 한다', () => {
      render(<NutritionProgress current={75} target={100} label="칼로리" />);

      expect(screen.getByText(/75%/i)).toBeInTheDocument();
    });

    it('100%를 초과하면 100%로 표시되어야 한다', () => {
      render(<NutritionProgress current={120} target={100} label="칼로리" />);

      expect(screen.getByText(/100%/i)).toBeInTheDocument();
    });
  });

  describe('레이아웃', () => {
    it('큰 아이콘을 가져야 한다', () => {
      const { container } = render(<NutritionProgress current={80} target={100} label="칼로리" />);

      const largeIcon = container.querySelector('.w-12.h-12, .w-16.h-16');
      expect(largeIcon).toBeInTheDocument();
    });
  });
});
