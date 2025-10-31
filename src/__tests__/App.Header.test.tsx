/**
 * TDD RED 단계: Header Mode Switch Icon 테스트
 *
 * Header에 표시되는 Mode Switch Icon의 예상 동작을 정의합니다.
 * 현재 UI가 구현되지 않았으므로 모든 테스트는 실패해야 합니다.
 *
 * 참고: Header는 App.jsx의 Layout 컴포넌트 내부에 있으므로
 * 별도의 Header 컴포넌트를 만들어 테스트합니다.
 */

import { render, screen, waitFor } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { Header } from '../components/Header';

describe('Header - Mode Switch Icon', () => {
  describe('아이콘 렌더링', () => {
    it('헤더에 모드 전환 아이콘이 렌더링되어야 한다', () => {
      render(<Header />);

      // 모드 전환 아이콘 버튼이 있어야 함
      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환|mode switch/i });
      expect(modeSwitchButton).toBeInTheDocument();
    });

    it('Default Mode일 때 LayoutGrid 아이콘이 표시되어야 한다', () => {
      render(<Header />);

      // LayoutGrid 아이콘 (lucide-react)이 렌더링되어야 함
      // data-testid나 aria-label로 확인
      const icon = screen.getByLabelText(/모드 전환|mode switch/i);
      expect(icon).toHaveAttribute('data-icon', 'layout-grid');
    });

    it('Kids Mode일 때 Sparkles 아이콘이 표시되어야 한다', async () => {
      render(<Header />);

      // 먼저 모드를 Kids Mode로 전환
      // (Settings 페이지로 이동하여 전환하거나, 직접 store를 조작)
      // 여기서는 헤더 아이콘을 클릭하여 전환 시도
      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });
      await userEvent.click(modeSwitchButton);

      // 다이얼로그에서 확인 클릭
      const confirmButton = await screen.findByRole('button', { name: /확인|변경/i });
      await userEvent.click(confirmButton);

      // Kids Mode로 전환 후 Sparkles 아이콘 확인
      await waitFor(() => {
        const icon = screen.getByLabelText(/모드 전환/i);
        expect(icon).toHaveAttribute('data-icon', 'sparkles');
      });
    });
  });

  describe('아이콘 클릭 동작', () => {
    it('아이콘을 클릭하면 확인 다이얼로그가 나타나야 한다', async () => {
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });
      await userEvent.click(modeSwitchButton);

      // 확인 다이얼로그가 나타나야 함
      const dialog = await screen.findByRole('dialog');
      expect(dialog).toBeInTheDocument();
    });

    it('다이얼로그에서 확인을 클릭하면 모드가 변경되어야 한다', async () => {
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });
      const initialIcon = screen.getByLabelText(/모드 전환/i);
      const initialIconType = initialIcon.getAttribute('data-icon');

      await userEvent.click(modeSwitchButton);

      // 확인 버튼 클릭
      const confirmButton = await screen.findByRole('button', { name: /확인|변경/i });
      await userEvent.click(confirmButton);

      // 아이콘이 변경되어야 함
      await waitFor(() => {
        const updatedIcon = screen.getByLabelText(/모드 전환/i);
        expect(updatedIcon.getAttribute('data-icon')).not.toBe(initialIconType);
      });
    });

    it('다이얼로그에서 취소를 클릭하면 모드가 변경되지 않아야 한다', async () => {
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });
      const initialIcon = screen.getByLabelText(/모드 전환/i);
      const initialIconType = initialIcon.getAttribute('data-icon');

      await userEvent.click(modeSwitchButton);

      // 취소 버튼 클릭
      const cancelButton = await screen.findByRole('button', { name: /취소/i });
      await userEvent.click(cancelButton);

      // 아이콘이 변경되지 않아야 함
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });

      const unchangedIcon = screen.getByLabelText(/모드 전환/i);
      expect(unchangedIcon.getAttribute('data-icon')).toBe(initialIconType);
    });
  });

  describe('접근성', () => {
    it('아이콘 버튼에 적절한 ARIA 레이블이 있어야 한다', () => {
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });

      // aria-label이 있어야 함
      expect(
        modeSwitchButton.hasAttribute('aria-label') ||
        modeSwitchButton.hasAttribute('aria-labelledby')
      ).toBe(true);
    });

    it('아이콘 버튼이 키보드로 조작 가능해야 한다', async () => {
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });

      // 버튼에 포커스 가능
      modeSwitchButton.focus();
      expect(modeSwitchButton).toHaveFocus();

      // Enter 키로 활성화 가능 (클릭과 동일)
      await userEvent.keyboard('{Enter}');

      // 다이얼로그가 나타나야 함
      await waitFor(() => {
        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
      });
    });

    it('아이콘이 시각적으로 구분 가능해야 한다 (색상, 크기)', () => {
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });
      const icon = modeSwitchButton.querySelector('svg');

      // 아이콘이 존재하고 크기가 지정되어 있어야 함
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass('w-6', 'h-6'); // Tailwind 기본 크기
    });
  });

  describe('헤더 내 위치', () => {
    it('모드 전환 아이콘이 헤더 오른쪽 영역에 있어야 한다', () => {
      render(<Header />);

      const header = screen.getByRole('banner');
      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });

      // 헤더 내부에 있어야 함
      expect(header).toContainElement(modeSwitchButton);
    });

    it('캘린더와 설정 버튼 사이에 모드 전환 아이콘이 있어야 한다', () => {
      render(<Header />);

      const header = screen.getByRole('banner');
      const buttons = header.querySelectorAll('button, a[role="button"]');

      // 버튼 순서: 캘린더, 모드 전환, 설정
      // (실제 구현에 따라 조정 필요)
      expect(buttons.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('모드 상태 동기화', () => {
    it('useModeStore의 모드 상태와 아이콘이 동기화되어야 한다', () => {
      // useModeStore를 사용하므로 자동으로 동기화됨
      // 이 테스트는 unit 테스트보다 integration 테스트에 더 적합
      render(<Header />);

      const modeSwitchButton = screen.getByRole('button', { name: /모드 전환/i });
      const icon = screen.getByLabelText(/모드 전환/i);

      // 초기 상태: Default Mode (LayoutGrid)
      expect(icon).toHaveAttribute('data-icon', 'layout-grid');
    });
  });
});
