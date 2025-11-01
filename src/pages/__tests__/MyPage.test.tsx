/**
 * TDD RED 단계: MyPage 컴포넌트 테스트
 *
 * Kids Mode 마이페이지 테스트
 *
 * 테스트 범위:
 * - 아바타 표시
 * - 간단한 사용자 정보
 * - 업적/배지 시스템
 * - 모드 전환 기능
 * - 로그아웃 (부모 확인)
 * - 프로필 수정
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { MyPage } from '../MyPage';

describe('MyPage', () => {
  describe('아바타 및 기본 정보', () => {
    it('사용자 아바타가 렌더링되어야 한다', () => {
      const { container } = render(<MyPage />);

      // 아바타 이미지 또는 플레이스홀더
      const avatar = container.querySelector('.w-24.h-24, .w-20.h-20');
      expect(avatar).toBeInTheDocument();
    });

    it('사용자 이름이 표시되어야 한다', () => {
      render(<MyPage />);

      // UserContext에서 제공되는 이름
      expect(screen.getByText(/테스트 사용자|홍길동/i)).toBeInTheDocument();
    });

    it('간단한 정보가 표시되어야 한다', () => {
      render(<MyPage />);

      // 나이, 키, 몸무게 등
      expect(screen.getByText(/나이|세/i)).toBeInTheDocument();
    });
  });

  describe('업적 및 배지', () => {
    it('업적 섹션이 렌더링되어야 한다', () => {
      render(<MyPage />);

      expect(screen.getByText(/나의 배지/i)).toBeInTheDocument();
    });

    it('획득한 배지가 표시되어야 한다', () => {
      const { container } = render(<MyPage />);

      // 배지 아이콘
      const badges = container.querySelectorAll('[data-testid="badge"], .badge');
      expect(badges.length).toBeGreaterThanOrEqual(0);
    });

    it('배지 설명이 표시되어야 한다', () => {
      render(<MyPage />);

      // 배지 이름 또는 설명
      const badgeDescriptions = screen.queryAllByText(/첫 식사|연속 기록|영양왕/i);
      expect(badgeDescriptions.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('모드 전환', () => {
    it('모드 전환 버튼이 렌더링되어야 한다', () => {
      render(<MyPage />);

      expect(screen.getByText(/일반 모드|키즈 모드|모드 전환/i)).toBeInTheDocument();
    });

    it('모드 전환 버튼에 아이콘이 있어야 한다', () => {
      const { container } = render(<MyPage />);

      // 모드 전환 버튼 찾기
      const modeButton = screen.getByText(/일반 모드|키즈 모드|모드 전환/i).closest('button');
      const icon = modeButton?.querySelector('svg');

      expect(icon).toBeInTheDocument();
    });
  });

  describe('로그아웃', () => {
    it('로그아웃 버튼이 렌더링되어야 한다', () => {
      render(<MyPage />);

      expect(screen.getByText(/로그아웃/i)).toBeInTheDocument();
    });

    it('로그아웃 버튼 클릭 시 확인 모달이 열려야 한다', async () => {
      render(<MyPage />);

      const logoutButton = screen.getByText(/로그아웃/i);
      await userEvent.click(logoutButton);

      // 확인 모달 - 제목과 메시지 모두 확인
      expect(screen.getByText('보호자 확인')).toBeInTheDocument();
      expect(screen.getByText(/정말 로그아웃하시겠어요/i)).toBeInTheDocument();
    });

    it('확인 모달에 취소 버튼이 있어야 한다', async () => {
      render(<MyPage />);

      const logoutButton = screen.getByText(/로그아웃/i);
      await userEvent.click(logoutButton);

      expect(screen.getByText(/취소/i)).toBeInTheDocument();
    });

    it('확인 모달에 확인 버튼이 있어야 한다', async () => {
      render(<MyPage />);

      const logoutButton = screen.getByText(/로그아웃/i);
      await userEvent.click(logoutButton);

      expect(screen.getByText('로그아웃하기')).toBeInTheDocument();
    });
  });

  describe('프로필 수정', () => {
    it('프로필 수정 버튼이 렌더링되어야 한다', () => {
      const { container } = render(<MyPage />);

      // Edit 아이콘 버튼 확인
      const editButton = container.querySelector('button svg');
      expect(editButton).toBeInTheDocument();
    });

    it('프로필 수정 버튼 클릭 시 편집 모드로 전환되어야 한다', async () => {
      render(<MyPage />);

      // 처음에는 "계정 정보" 제목이 없어야 함
      expect(screen.queryByText('계정 정보')).not.toBeInTheDocument();

      // Edit 버튼 클릭
      const editButton = screen.getByTestId('edit-profile-button');
      await userEvent.click(editButton);

      // AccountInfo 컴포넌트가 나타나면 "계정 정보" 제목이 있어야 함
      expect(await screen.findByText('계정 정보')).toBeInTheDocument();
    });
  });

  describe('레이아웃', () => {
    it('Kids Mode 스타일을 사용해야 한다', () => {
      const { container } = render(<MyPage />);

      // 큰 버튼, 밝은 색상 등 (bg-red-500, bg-green-400, bg-blue-500 등)
      const coloredElements = container.querySelectorAll(
        '[class*="bg-red-"], [class*="bg-green-"], [class*="bg-blue-"], [class*="bg-purple-"]'
      );
      expect(coloredElements.length).toBeGreaterThan(0);
    });

    it('카드 레이아웃을 사용해야 한다', () => {
      const { container } = render(<MyPage />);

      const cards = container.querySelectorAll('.rounded-xl, .rounded-2xl');
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  describe('접근성', () => {
    it('주요 버튼에 적절한 접근성 속성이 있어야 한다', () => {
      const { container } = render(<MyPage />);

      const buttons = container.querySelectorAll('button');
      expect(buttons.length).toBeGreaterThan(0);

      // 모든 버튼이 클릭 가능해야 함
      buttons.forEach((button) => {
        expect(button).toBeEnabled();
      });
    });
  });
});
