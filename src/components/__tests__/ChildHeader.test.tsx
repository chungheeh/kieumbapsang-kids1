/**
 * TDD RED 단계: ChildHeader 컴포넌트 테스트
 *
 * Kids Mode 전용 헤더 컴포넌트의 예상 동작을 정의합니다.
 *
 * 테스트 범위:
 * - Dicebear 아바타 렌더링
 * - 친근한 인사말 및 이모지
 * - 모드 전환 버튼
 * - 그라데이션 배경
 * - 큰 타이포그래피
 * - 반응형 및 접근성
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { ChildHeader } from '../ChildHeader';

describe('ChildHeader', () => {
  describe('아바타 렌더링', () => {
    it('Dicebear 아바타 이미지가 렌더링되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const avatar = screen.getByRole('img', { name: /아바타|avatar/i });
      expect(avatar).toBeInTheDocument();
      expect(avatar).toHaveAttribute('src');
    });

    it('아바타 이미지 src가 Dicebear API URL을 포함해야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const avatar = screen.getByRole('img', { name: /아바타|avatar/i });
      const src = avatar.getAttribute('src');

      expect(src).toContain('dicebear.com');
    });

    it('userName을 기반으로 고유한 아바타가 생성되어야 한다', () => {
      const { rerender } = render(<ChildHeader userName="철수" />);
      const avatar1 = screen.getByRole('img', { name: /아바타|avatar/i });
      const src1 = avatar1.getAttribute('src');

      rerender(<ChildHeader userName="영희" />);
      const avatar2 = screen.getByRole('img', { name: /아바타|avatar/i });
      const src2 = avatar2.getAttribute('src');

      // 다른 이름은 다른 아바타 URL을 생성해야 함
      expect(src1).not.toBe(src2);
    });
  });

  describe('인사말', () => {
    it('사용자 이름이 포함된 인사말이 표시되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const greeting = screen.getByText(/철수/i);
      expect(greeting).toBeInTheDocument();
    });

    it('친근한 인사말 텍스트가 표시되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      // "안녕", "반가워" 등의 친근한 인사말 (이모지 포함)
      const greeting = screen.getByText(/안녕|반가워|좋은 하루|화이팅|오늘도 힘내/i);
      expect(greeting).toBeInTheDocument();
    });

    it('이모지가 포함되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      // 이모지는 텍스트로 검색 가능
      const container = screen.getByRole('banner');
      expect(container.textContent).toMatch(/[👋🌟✨💚🎉]/);
    });
  });

  describe('모드 전환 버튼', () => {
    it('모드 전환 버튼이 렌더링되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const switchButton = screen.getByRole('button', { name: /모드 전환|기본 모드/i });
      expect(switchButton).toBeInTheDocument();
    });

    it('버튼 클릭 시 확인 다이얼로그가 나타나야 한다', async () => {
      render(<ChildHeader userName="철수" />);

      const switchButton = screen.getByRole('button', { name: /모드 전환|기본 모드/i });
      await userEvent.click(switchButton);

      const dialog = await screen.findByRole('dialog');
      expect(dialog).toBeInTheDocument();
    });
  });

  describe('그라데이션 배경', () => {
    it('Kids Mode 그라데이션 배경 클래스가 적용되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      expect(header).toHaveClass('bg-kids-gradient');
    });

    it('헤더가 최상단에 고정되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      expect(header).toHaveClass('fixed', 'top-0');
    });
  });

  describe('타이포그래피', () => {
    it('인사말 텍스트가 큰 폰트 크기를 가져야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const greeting = screen.getByText(/철수/i);
      const parentElement = greeting.closest('p');

      // text-xl, text-2xl 등의 큰 폰트 클래스
      expect(parentElement?.className).toMatch(/text-(xl|2xl|3xl|lg)/);
    });

    it('텍스트가 굵은 폰트 웨이트를 가져야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const greeting = screen.getByText(/철수/i);
      const parentElement = greeting.closest('p');

      expect(parentElement?.className).toMatch(/font-(bold|semibold)/);
    });
  });

  describe('반응형', () => {
    it('작은 화면에서도 올바르게 렌더링되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      const container = header.querySelector('div');

      // max-w 클래스로 최대 너비 제한
      expect(container?.className).toMatch(/max-w/);
    });

    it('아바타가 적절한 크기를 가져야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const avatar = screen.getByRole('img', { name: /아바타|avatar/i });

      // w-12, w-16 등의 크기 클래스
      expect(avatar.className).toMatch(/w-(10|12|16|20)/);
      expect(avatar.className).toMatch(/h-(10|12|16|20)/);
    });
  });

  describe('접근성', () => {
    it('헤더가 banner 역할을 가져야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      expect(header).toBeInTheDocument();
    });

    it('아바타 이미지가 적절한 alt 텍스트를 가져야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const avatar = screen.getByRole('img', { name: /아바타|avatar/i });
      const alt = avatar.getAttribute('alt');

      expect(alt).toBeTruthy();
      expect(alt).toContain('아바타');
    });

    it('모드 전환 버튼이 키보드로 접근 가능해야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const switchButton = screen.getByRole('button', { name: /모드 전환|기본 모드/i });

      switchButton.focus();
      expect(switchButton).toHaveFocus();
    });
  });

  describe('Props 검증', () => {
    it('userName prop이 필수여야 한다', () => {
      // TypeScript에서 컴파일 에러가 발생해야 함
      // @ts-expect-error userName is required
      render(<ChildHeader />);
    });

    it('선택적 props를 지원해야 한다', () => {
      render(<ChildHeader userName="철수" className="custom-class" />);

      const header = screen.getByRole('banner');
      expect(header).toHaveClass('custom-class');
    });
  });

  describe('사용자 경험', () => {
    it('아바타와 인사말이 같은 행에 있어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      const container = header.querySelector('[class*="flex"]');

      expect(container).toBeInTheDocument();
    });

    it('로딩 중일 때 아바타가 표시되지 않아도 레이아웃이 깨지지 않아야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');

      // 최소 높이 유지
      expect(header.className).toMatch(/py-|p-/);
    });
  });
});
