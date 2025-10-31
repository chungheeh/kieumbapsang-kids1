/**
 * TDD RED 단계: GrowthPage 컴포넌트 테스트
 *
 * Kids Mode 성장기록 페이지 테스트
 *
 * 테스트 범위:
 * - 페이지 헤더
 * - 현재 측정값 (키, 체중, BMI)
 * - 새로운 측정 기록 버튼 및 다이얼로그
 * - GrowthCharts 컴포넌트
 * - 성장 마일스톤
 * - 건강 팁
 */

import { render, screen, waitFor } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { GrowthPage } from '../GrowthPage';

describe('GrowthPage', () => {
  describe('페이지 헤더', () => {
    it('페이지 제목이 렌더링되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/성장 기록/i)).toBeInTheDocument();
    });

    it('페이지 설명이 렌더링되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/내가 얼마나 자랐는지 확인해봐요/i)).toBeInTheDocument();
    });
  });

  describe('현재 측정값 카드', () => {
    it('현재 키 정보가 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/현재 키/i)).toBeInTheDocument();
      expect(screen.getByText(/145cm/i)).toBeInTheDocument();
    });

    it('현재 체중 정보가 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/현재 체중/i)).toBeInTheDocument();
      expect(screen.getByText(/38kg/i)).toBeInTheDocument();
    });

    it('BMI 정보가 표시되어야 한다', () => {
      const { container } = render(<GrowthPage />);

      expect(screen.getAllByText(/BMI/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText(/18.1/i)).toBeInTheDocument();

      // BMI 카드에서 "정상" 배지 확인
      const bmiCard = container.querySelector('.from-green-50.to-green-100');
      expect(bmiCard?.textContent).toContain('정상');
    });

    it('변화량 배지가 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/\+2cm/i)).toBeInTheDocument();
      expect(screen.getByText(/\+1kg/i)).toBeInTheDocument();
    });
  });

  describe('새로운 측정 기록', () => {
    it('기록하기 버튼이 렌더링되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/새로운 측정 기록하기/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /기록하기/i })).toBeInTheDocument();
    });

    it('기록하기 버튼 클릭 시 다이얼로그가 열려야 한다', async () => {
      render(<GrowthPage />);

      const button = screen.getByRole('button', { name: /기록하기/i });
      await userEvent.click(button);

      await waitFor(() => {
        // 다이얼로그 제목 확인 (DialogTitle로 렌더링된 h2 태그)
        expect(screen.getByRole('heading', { name: /새로운 측정 기록하기/i })).toBeInTheDocument();
        expect(screen.getByText(/키와 체중을 입력해주세요/i)).toBeInTheDocument();
      });
    });

    it('다이얼로그에 키 입력 필드가 있어야 한다', async () => {
      render(<GrowthPage />);

      const button = screen.getByRole('button', { name: /기록하기/i });
      await userEvent.click(button);

      await waitFor(() => {
        expect(screen.getByLabelText(/키 \(cm\)/i)).toBeInTheDocument();
      });
    });

    it('다이얼로그에 체중 입력 필드가 있어야 한다', async () => {
      render(<GrowthPage />);

      const button = screen.getByRole('button', { name: /기록하기/i });
      await userEvent.click(button);

      await waitFor(() => {
        expect(screen.getByLabelText(/체중 \(kg\)/i)).toBeInTheDocument();
      });
    });

    it('저장하기 버튼이 있어야 한다', async () => {
      render(<GrowthPage />);

      const button = screen.getByRole('button', { name: /기록하기/i });
      await userEvent.click(button);

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /저장하기/i })).toBeInTheDocument();
      });
    });
  });

  describe('GrowthCharts 컴포넌트', () => {
    it('GrowthCharts 컴포넌트가 렌더링되어야 한다', () => {
      render(<GrowthPage />);

      // GrowthCharts의 특징적인 텍스트로 확인
      expect(screen.getByText(/키 성장 그래프/i)).toBeInTheDocument();
    });
  });

  describe('성장 마일스톤', () => {
    it('성장 마일스톤 섹션이 렌더링되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/성장 마일스톤/i)).toBeInTheDocument();
    });

    it('3개의 마일스톤이 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/건강한 성장 구간 진입/i)).toBeInTheDocument();
      expect(screen.getByText(/5cm 성장/i)).toBeInTheDocument();
      expect(screen.getByText(/체중 안정화/i)).toBeInTheDocument();
    });

    it('마일스톤에 날짜가 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/2025-10/i)).toBeInTheDocument();
      expect(screen.getByText(/2025-07/i)).toBeInTheDocument();
      expect(screen.getByText(/2025-04/i)).toBeInTheDocument();
    });
  });

  describe('건강 팁', () => {
    it('건강하게 자라는 팁 섹션이 렌더링되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/🌱 건강하게 자라는 팁/i)).toBeInTheDocument();
    });

    it('3개의 팁이 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/균형 잡힌 식사/i)).toBeInTheDocument();
      expect(screen.getByText(/충분한 수면/i)).toBeInTheDocument();
      expect(screen.getByText(/규칙적인 운동/i)).toBeInTheDocument();
    });

    it('팁 설명이 표시되어야 한다', () => {
      render(<GrowthPage />);

      expect(screen.getByText(/고기, 채소, 과일을 골고루 먹어요/i)).toBeInTheDocument();
      expect(screen.getByText(/성장호르몬은 자는 동안 나와요/i)).toBeInTheDocument();
      expect(screen.getByText(/줄넘기, 농구 같은 운동이 키 크는데 좋아요/i)).toBeInTheDocument();
    });
  });

  describe('레이아웃', () => {
    it('수직 레이아웃을 사용해야 한다', () => {
      const { container } = render(<GrowthPage />);

      const layout = container.querySelector('.space-y-6');
      expect(layout).toBeInTheDocument();
    });

    it('현재 측정값이 3열 그리드로 배치되어야 한다', () => {
      const { container } = render(<GrowthPage />);

      const grid = container.querySelector('.grid.grid-cols-3');
      expect(grid).toBeInTheDocument();
    });
  });
});
