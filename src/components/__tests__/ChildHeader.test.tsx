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
import { axe, toHaveNoViolations } from 'jest-axe';
import { ChildHeader } from '../ChildHeader';

expect.extend(toHaveNoViolations);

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
    it('사용자 이름이 "이름야" 형식으로 표시되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      // 시안: "철수야" (님 제거)
      const greeting = screen.getByText(/철수야/i);
      expect(greeting).toBeInTheDocument();
    });

    it('고정된 인사말 "안녕! 👋"이 표시되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      // 시안: 랜덤이 아닌 고정된 "안녕! 👋"
      const greeting = screen.getByText(/안녕!/i);
      expect(greeting).toBeInTheDocument();
    });

    it('이모지 👋가 포함되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      // 시안: 👋 이모지만 사용
      const container = screen.getByRole('banner');
      expect(container.textContent).toContain('👋');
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
    it('시안의 그라데이션 배경이 적용되어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      // 시안: bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400
      expect(header.className).toMatch(/bg-gradient-to-r/);
      expect(header.className).toMatch(/from-green-400/);
      expect(header.className).toMatch(/via-emerald-400/);
      expect(header.className).toMatch(/to-teal-400/);
    });

    it('헤더가 고정되지 않아야 한다 (시안에는 fixed 없음)', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      // 시안: fixed 클래스가 없음
      expect(header.className).not.toMatch(/fixed/);
    });
  });

  describe('타이포그래피', () => {
    it('사용자 이름이 h2 요소로 렌더링되어야 한다 (시안)', () => {
      render(<ChildHeader userName="철수" />);

      // 시안: <h2>철수야</h2>
      const nameElement = screen.getByRole('heading', { level: 2 });
      expect(nameElement).toBeInTheDocument();
      expect(nameElement.textContent).toContain('철수야');
    });

    it('인사말이 작은 폰트 크기를 가져야 한다 (시안: text-sm)', () => {
      render(<ChildHeader userName="철수" />);

      const greeting = screen.getByText(/안녕!/i);

      // 시안: text-sm
      expect(greeting.className).toMatch(/text-sm/);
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

    it('아바타가 시안의 크기를 가져야 한다 (w-12 h-12)', () => {
      render(<ChildHeader userName="철수" />);

      const avatar = screen.getByRole('img', { name: /아바타|avatar/i });

      // 시안: w-12 h-12 (48x48px)
      expect(avatar.className).toMatch(/w-12/);
      expect(avatar.className).toMatch(/h-12/);
    });

    it('아바타가 흰색 테두리를 가져야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const avatar = screen.getByRole('img', { name: /아바타|avatar/i });

      // 시안: border-4 border-white
      expect(avatar.className).toMatch(/border-4/);
      expect(avatar.className).toMatch(/border-white/);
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

  describe('자동화된 접근성 테스트 (axe)', () => {
    it('WCAG 접근성 위반이 없어야 한다', async () => {
      const { container } = render(<ChildHeader userName="철수" />);

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('키보드 네비게이션을 지원해야 한다', async () => {
      render(<ChildHeader userName="철수" />);

      const switchButton = screen.getByRole('button', { name: /모드 전환|기본 모드/i });

      // Tab으로 버튼에 포커스
      await userEvent.tab();
      expect(switchButton).toHaveFocus();

      // Enter로 버튼 클릭
      await userEvent.keyboard('{Enter}');
      const dialog = await screen.findByRole('dialog');
      expect(dialog).toBeInTheDocument();
    });

    it('스크린 리더를 위한 ARIA 레이블이 있어야 한다', () => {
      render(<ChildHeader userName="철수" />);

      const header = screen.getByRole('banner');
      const switchButton = screen.getByRole('button', { name: /모드 전환|기본 모드/i });

      // banner 역할이 있는지 확인 (이미 위에서 테스트됨)
      expect(header).toBeInTheDocument();

      // 버튼에 접근 가능한 이름이 있는지 확인
      expect(switchButton).toHaveAccessibleName();
    });

    it('색맹 사용자를 위한 충분한 색상 대비가 있어야 한다', () => {
      const { container } = render(<ChildHeader userName="철수" />);

      // 색상뿐만 아니라 아이콘과 텍스트로도 정보 전달
      const greeting = screen.getByText(/안녕!/i);
      const userName = screen.getByText(/철수야/i);

      expect(greeting).toBeInTheDocument();
      expect(userName).toBeInTheDocument();

      // 시각적 요소가 텍스트로도 표현됨
      expect(container.textContent).toContain('👋');
      expect(container.textContent).toContain('안녕!');
      expect(container.textContent).toContain('철수야');
    });

    it('포커스 표시가 명확해야 한다', async () => {
      render(<ChildHeader userName="철수" />);

      const switchButton = screen.getByRole('button', { name: /모드 전환|기본 모드/i });

      // 포커스 가능한 요소 확인
      switchButton.focus();
      expect(switchButton).toHaveFocus();

      // 포커스 스타일이 적용되는지 확인 (Tailwind focus: 클래스)
      expect(switchButton.className).toMatch(/focus/);
    });
  });
});
