/**
 * TDD RED 단계: ProfilePage 컴포넌트 테스트
 *
 * Kids Mode 내정보 페이지 테스트
 *
 * 테스트 범위:
 * - 페이지 헤더
 * - 프로필 카드 (이름, 나이, 키, 체중, BMI)
 * - 보호자 정보
 * - 내 활동 통계
 * - 설정 메뉴
 * - 도움말 메뉴
 * - 로그아웃 버튼
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { ProfilePage } from '../ProfilePage';

describe('ProfilePage', () => {
  const mockOnLogout = jest.fn();

  beforeEach(() => {
    mockOnLogout.mockClear();
  });

  describe('페이지 헤더', () => {
    it('페이지 제목이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/내 정보/i)).toBeInTheDocument();
    });

    it('페이지 설명이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/프로필과 설정을 관리해요/i)).toBeInTheDocument();
    });
  });

  describe('프로필 카드', () => {
    it('사용자 이름이 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/김민수/i)).toBeInTheDocument();
    });

    it('나이와 학년이 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/12살/i)).toBeInTheDocument();
    });

    it('배지 개수가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/배지 12개/i)).toBeInTheDocument();
    });

    it('키 정보가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/145cm/i)).toBeInTheDocument();
    });

    it('체중 정보가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/38kg/i)).toBeInTheDocument();
    });

    it('BMI 정보가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/18.1/i)).toBeInTheDocument();
    });
  });

  describe('보호자 정보', () => {
    it('보호자 정보 제목이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/보호자 정보/i)).toBeInTheDocument();
    });

    it('보호자 이름과 관계가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/김은정/i)).toBeInTheDocument();
      expect(screen.getByText(/엄마/i)).toBeInTheDocument();
    });

    it('보호자 전화번호가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/010-1234-5678/i)).toBeInTheDocument();
    });
  });

  describe('내 활동', () => {
    it('내 활동 제목이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/📊 내 활동/i)).toBeInTheDocument();
    });

    it('식사 기록 수가 표시되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/42/i)).toBeInTheDocument();
      expect(screen.getByText(/식사 기록/i)).toBeInTheDocument();
    });

    it('연속 일수가 표시되어야 한다', () => {
      const { container } = render(<ProfilePage onLogout={mockOnLogout} />);

      // "내 활동" 섹션에서 "연속 일수" 확인
      const activitySection = container.querySelector('.from-orange-50.to-yellow-50');
      expect(activitySection?.textContent).toContain('5');
      expect(activitySection?.textContent).toContain('연속 일수');
    });
  });

  describe('설정', () => {
    it('설정 제목이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/^설정$/i)).toBeInTheDocument();
    });

    it('개인정보 설정 메뉴가 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/개인정보 설정/i)).toBeInTheDocument();
    });

    it('계정 보안 메뉴가 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/계정 보안/i)).toBeInTheDocument();
    });
  });

  describe('도움말', () => {
    it('도움말 제목이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/❓ 도움말/i)).toBeInTheDocument();
    });

    it('자주 묻는 질문 메뉴가 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/자주 묻는 질문/i)).toBeInTheDocument();
    });

    it('문의하기 메뉴가 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/문의하기/i)).toBeInTheDocument();
    });

    it('고객센터 메뉴가 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/고객센터/i)).toBeInTheDocument();
    });
  });

  describe('로그아웃', () => {
    it('로그아웃 버튼이 렌더링되어야 한다', () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      expect(screen.getByText(/로그아웃/i)).toBeInTheDocument();
    });

    it('로그아웃 버튼 클릭 시 콜백이 호출되어야 한다', async () => {
      render(<ProfilePage onLogout={mockOnLogout} />);

      const logoutButton = screen.getByRole('button', { name: /로그아웃/i });
      await userEvent.click(logoutButton);

      expect(mockOnLogout).toHaveBeenCalledTimes(1);
    });
  });

  describe('레이아웃', () => {
    it('수직 레이아웃을 사용해야 한다', () => {
      const { container } = render(<ProfilePage onLogout={mockOnLogout} />);

      const layout = container.querySelector('.space-y-6');
      expect(layout).toBeInTheDocument();
    });
  });
});
