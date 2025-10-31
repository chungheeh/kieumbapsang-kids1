/**
 * TDD RED 단계: HealthTipSection 컴포넌트 테스트
 *
 * 건강 팁 섹션 테스트
 *
 * 테스트 범위:
 * - 건강 팁 렌더링
 * - 랜덤 팁 선택
 * - 이모지 및 제목 표시
 * - 스타일링 및 레이아웃
 */

import { render, screen } from '@/test-utils';
import { HealthTipSection } from '../HealthTipSection';

describe('HealthTipSection', () => {
  describe('기본 렌더링', () => {
    it('건강 팁 섹션이 렌더링되어야 한다', () => {
      render(<HealthTipSection />);

      expect(screen.getByText(/오늘의 건강 팁!/i)).toBeInTheDocument();
    });

    it('이모지가 표시되어야 한다', () => {
      render(<HealthTipSection />);

      expect(screen.getByText(/💡/)).toBeInTheDocument();
    });

    it('건강 팁 메시지가 표시되어야 한다', () => {
      render(<HealthTipSection />);

      // 건강 팁 중 하나가 표시되는지 확인
      const tipElement = screen.getByText(/오늘의 건강 팁!/i).parentElement;
      expect(tipElement).toBeInTheDocument();
      expect(tipElement?.textContent).toBeTruthy();
    });
  });

  describe('랜덤 팁 선택', () => {
    it('랜덤 팁이 선택되어야 한다', () => {
      render(<HealthTipSection />);

      // 건강 팁 배열에 있는 팁 중 하나가 표시되는지 확인
      const tipElement = screen.getByText(/오늘의 건강 팁!/i).parentElement;
      const tipText = tipElement?.textContent || '';

      // 건강 팁 키워드 중 하나가 포함되어 있는지 확인
      const keywords = [
        '걷기', '물', '아침', '과일', '채소', '천천히', '야식', '간식', '규칙적', '단 음료', '손'
      ];

      const hasKeyword = keywords.some(keyword => tipText.includes(keyword));
      expect(hasKeyword).toBe(true);
    });

    it('컴포넌트를 여러 번 렌더링해도 같은 팁이 유지되어야 한다 (useMemo)', () => {
      const { rerender } = render(<HealthTipSection />);

      const firstTip = screen.getByText(/오늘의 건강 팁!/i).parentElement?.textContent;

      rerender(<HealthTipSection />);

      const secondTip = screen.getByText(/오늘의 건강 팁!/i).parentElement?.textContent;

      expect(firstTip).toBe(secondTip);
    });
  });

  describe('스타일링', () => {
    it('중앙 정렬되어야 한다', () => {
      const { container } = render(<HealthTipSection />);

      const tipElement = container.querySelector('.text-center');
      expect(tipElement).toBeInTheDocument();
    });

    it('적절한 텍스트 색상이 적용되어야 한다', () => {
      const { container } = render(<HealthTipSection />);

      const tipElement = container.querySelector('.text-gray-700');
      expect(tipElement).toBeInTheDocument();
    });

    it('제목이 굵은 글씨여야 한다', () => {
      const { container } = render(<HealthTipSection />);

      const titleElement = container.querySelector('.font-semibold');
      expect(titleElement).toBeInTheDocument();
      expect(titleElement?.textContent).toContain('오늘의 건강 팁!');
    });
  });

  describe('접근성', () => {
    it('의미 있는 텍스트 구조를 가져야 한다', () => {
      render(<HealthTipSection />);

      const tipSection = screen.getByText(/오늘의 건강 팁!/i).closest('p');
      expect(tipSection).toBeInTheDocument();
    });
  });

  describe('커스텀 팁 제공', () => {
    it('커스텀 팁 배열을 받을 수 있어야 한다', () => {
      const customTips = ['커스텀 팁 1', '커스텀 팁 2', '커스텀 팁 3'];
      render(<HealthTipSection tips={customTips} />);

      const tipElement = screen.getByText(/오늘의 건강 팁!/i).parentElement;
      const tipText = tipElement?.textContent || '';

      const hasCustomTip = customTips.some(tip => tipText.includes(tip));
      expect(hasCustomTip).toBe(true);
    });

    it('커스텀 팁이 없으면 기본 팁을 사용해야 한다', () => {
      render(<HealthTipSection />);

      const tipElement = screen.getByText(/오늘의 건강 팁!/i).parentElement;
      expect(tipElement?.textContent).toBeTruthy();
    });
  });

  describe('엣지 케이스', () => {
    it('빈 팁 배열이 제공되면 에러가 발생하지 않아야 한다', () => {
      // 빈 배열일 경우 기본 팁을 사용하거나 아무것도 표시하지 않음
      expect(() => render(<HealthTipSection tips={[]} />)).not.toThrow();
    });
  });
});
