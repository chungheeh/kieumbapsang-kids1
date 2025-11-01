/**
 * TDD RED 단계: WeeklyGoal 컴포넌트 테스트
 *
 * Kids Mode 주간 목표 시각화 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 프로그레스 바 렌더링
 * - 퍼센트 표시
 * - 동기부여 메시지
 * - 보상 힌트
 * - 목표 달성 상태
 */

import { render, screen } from '@/test-utils';
import { WeeklyGoal } from '../WeeklyGoal';

describe('WeeklyGoal', () => {
  describe('기본 렌더링', () => {
    it('컴포넌트가 렌더링되어야 한다', () => {
      render(<WeeklyGoal current={3} target={7} />);

      expect(screen.getByText(/이번 주 목표/i)).toBeInTheDocument();
    });

    it('프로그레스 바가 렌더링되어야 한다', () => {
      render(<WeeklyGoal current={3} target={7} />);

      const progressBar = screen.getByRole('progressbar');
      expect(progressBar).toBeInTheDocument();
    });

    it('현재 값과 목표 값이 표시되어야 한다', () => {
      render(<WeeklyGoal current={3} target={7} />);

      expect(screen.getByText(/3일 \/ 7일/)).toBeInTheDocument();
    });

    it('퍼센트가 표시되어야 한다', () => {
      render(<WeeklyGoal current={3} target={7} />);

      // 3/7 = 42.86% ≈ 43%
      expect(screen.getByText(/43%/i)).toBeInTheDocument();
    });
  });

  describe('동기부여 메시지', () => {
    it('50% 미만일 때 격려 메시지가 표시되어야 한다', () => {
      render(<WeeklyGoal current={2} target={7} />);

      expect(screen.getByText(/힘내요!/i)).toBeInTheDocument();
    });

    it('50-79%일 때 응원 메시지가 표시되어야 한다', () => {
      render(<WeeklyGoal current={4} target={7} />);

      expect(screen.getByText(/거의 다 왔어요!/i)).toBeInTheDocument();
    });

    it('80% 이상일 때 칭찬 메시지가 표시되어야 한다', () => {
      render(<WeeklyGoal current={6} target={7} />);

      expect(screen.getByText(/정말 잘하고 있어요!/i)).toBeInTheDocument();
    });

    it('100% 달성 시 축하 메시지가 표시되어야 한다', () => {
      render(<WeeklyGoal current={7} target={7} />);

      expect(screen.getByText(/목표 달성!/i)).toBeInTheDocument();
    });
  });

  describe('보상 힌트', () => {
    it('목표 달성 시 보상 힌트가 표시되어야 한다', () => {
      render(<WeeklyGoal current={7} target={7} />);

      expect(screen.getByText(/보상/i)).toBeInTheDocument();
    });

    it('목표 미달성 시 보상 힌트가 표시되지 않아야 한다', () => {
      render(<WeeklyGoal current={3} target={7} />);

      expect(screen.queryByText(/보상/i)).not.toBeInTheDocument();
    });
  });

  describe('프로그레스 업데이트', () => {
    it('진행률이 정확하게 계산되어야 한다', () => {
      render(<WeeklyGoal current={5} target={10} />);

      expect(screen.getByText(/50%/i)).toBeInTheDocument();
    });

    it('100%를 초과하면 100%로 표시되어야 한다', () => {
      render(<WeeklyGoal current={12} target={10} />);

      expect(screen.getByText(/100%/i)).toBeInTheDocument();
    });
  });

  describe('레이아웃', () => {
    it('카드 레이아웃을 사용해야 한다', () => {
      const { container } = render(<WeeklyGoal current={3} target={7} />);

      const card = container.querySelector('.rounded-xl');
      expect(card).toBeInTheDocument();
    });

    it('아이콘이 표시되어야 한다', () => {
      const { container } = render(<WeeklyGoal current={3} target={7} />);

      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });
  });
});
