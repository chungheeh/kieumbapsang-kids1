/**
 * TDD RED 단계: GrowthCharts 컴포넌트 테스트
 *
 * Kids Mode 성장 차트 슬라이더 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 3개 차트 슬라이더 (키, 체중, BMI)
 * - 차트 네비게이션 버튼
 * - 차트 인디케이터 (점)
 * - Recharts 통합
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { GrowthCharts } from '../GrowthCharts';

describe('GrowthCharts', () => {
  describe('차트 렌더링', () => {
    it('초기에 키 성장 그래프가 표시되어야 한다', () => {
      render(<GrowthCharts />);

      expect(screen.getByText(/키 성장 그래프/i)).toBeInTheDocument();
    });

    it('차트 설명이 렌더링되어야 한다', () => {
      render(<GrowthCharts />);

      // 키 성장 그래프의 설명
      expect(screen.getByText(/지난 6개월 동안/i)).toBeInTheDocument();
    });

    it('3개의 인디케이터 점이 있어야 한다', () => {
      const { container } = render(<GrowthCharts />);

      const indicators = container.querySelectorAll('button[aria-label^="그래프"]');
      expect(indicators.length).toBe(3);
    });
  });

  describe('차트 네비게이션', () => {
    it('다음 버튼 클릭 시 체중 그래프로 이동해야 한다', async () => {
      render(<GrowthCharts />);

      const nextButton = screen.getByRole('button', { name: /chevron-right/i });
      await userEvent.click(nextButton);

      expect(screen.getByText(/체중 변화 그래프/i)).toBeInTheDocument();
    });

    it('이전 버튼 클릭 시 마지막 그래프로 이동해야 한다', async () => {
      render(<GrowthCharts />);

      const prevButton = screen.getByRole('button', { name: /chevron-left/i });
      await userEvent.click(prevButton);

      expect(screen.getByText(/BMI 추이/i)).toBeInTheDocument();
    });

    it('인디케이터 클릭 시 해당 그래프로 이동해야 한다', async () => {
      const { container } = render(<GrowthCharts />);

      const secondIndicator = container.querySelector('button[aria-label="그래프 2로 이동"]');
      if (secondIndicator) {
        await userEvent.click(secondIndicator);
      }

      expect(screen.getByText(/체중 변화 그래프/i)).toBeInTheDocument();
    });
  });

  describe('차트 순환', () => {
    it('마지막 차트에서 다음 버튼 클릭 시 첫 번째 차트로 돌아가야 한다', async () => {
      render(<GrowthCharts />);

      // BMI 차트로 이동
      const nextButton = screen.getByRole('button', { name: /chevron-right/i });
      await userEvent.click(nextButton);
      await userEvent.click(nextButton);

      expect(screen.getByText(/BMI 추이/i)).toBeInTheDocument();

      // 다시 다음 버튼 클릭하면 첫 번째 차트로
      await userEvent.click(nextButton);

      expect(screen.getByText(/키 성장 그래프/i)).toBeInTheDocument();
    });
  });

  describe('차트 아이콘', () => {
    it('각 차트에 적절한 아이콘이 표시되어야 한다', () => {
      const { container } = render(<GrowthCharts />);

      // 아이콘이 있는지 확인 (Lucide React 아이콘)
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe('인디케이터 스타일', () => {
    it('현재 활성화된 인디케이터가 강조되어야 한다', () => {
      const { container } = render(<GrowthCharts />);

      const activeIndicator = container.querySelector('.w-8.bg-green-500');
      expect(activeIndicator).toBeInTheDocument();
    });

    it('비활성화된 인디케이터는 회색이어야 한다', () => {
      const { container } = render(<GrowthCharts />);

      const inactiveIndicators = container.querySelectorAll('.w-2.bg-gray-300');
      expect(inactiveIndicators.length).toBe(2);
    });
  });
});
