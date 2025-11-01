/**
 * ChildHeader 컴포넌트 테스트
 *
 * Kids Mode 전용 헤더 컴포넌트의 동작을 검증합니다.
 */

import { render, screen } from '@/test-utils';
import userEvent from '@testing-library/user-event';
import { ChildHeader } from '../ChildHeader';

// useModeStore 모킹
jest.mock('../../stores/useModeStore', () => ({
  useModeStore: () => ({
    isKidsMode: true,
    toggleMode: jest.fn(),
    setKidsMode: jest.fn(),
  }),
}));

// UserContext 모킹
jest.mock('../../contexts/UserContext', () => ({
  ...jest.requireActual('../../contexts/UserContext'),
  useUser: () => ({
    userInfo: {
      name: '철수',
      email: 'test@example.com',
      height: '140',
      weight: '35',
      age: '10',
      birthDate: '2014-01-01',
      address: '서울시',
    },
    setUserInfo: jest.fn(),
    updateUserInfo: jest.fn(),
  }),
}));

describe('ChildHeader', () => {
  it('컴포넌트가 렌더링되어야 한다', () => {
    render(<ChildHeader />);
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  it('Dicebear 아바타 이미지가 렌더링되어야 한다', () => {
    render(<ChildHeader />);
    const avatar = screen.getByRole('img', { name: /아바타/i });
    expect(avatar).toBeInTheDocument();
    expect(avatar.getAttribute('src')).toContain('dicebear.com');
  });

  it('사용자 이름이 "철수야" 형식으로 표시되어야 한다', () => {
    render(<ChildHeader />);
    const nameElement = screen.getByRole('heading', { level: 2 });
    expect(nameElement).toBeInTheDocument();
    expect(nameElement.textContent).toContain('철수야');
  });

  it('고정된 인사말 "안녕! 👋"이 표시되어야 한다', () => {
    render(<ChildHeader />);
    const greeting = screen.getByText(/안녕!/i);
    expect(greeting).toBeInTheDocument();
    expect(screen.getByRole('banner').textContent).toContain('👋');
  });

  it('모드 전환 버튼이 렌더링되어야 한다', () => {
    render(<ChildHeader />);
    const switchButton = screen.getByRole('button', { name: /기본 모드/i });
    expect(switchButton).toBeInTheDocument();
  });

  it('버튼 클릭 시 확인 다이얼로그가 나타나야 한다', async () => {
    render(<ChildHeader />);

    const switchButton = screen.getByRole('button', { name: /기본 모드/i });
    await userEvent.click(switchButton);

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toBeInTheDocument();
  });

  it('그라데이션 배경이 적용되어야 한다', () => {
    render(<ChildHeader />);
    const header = screen.getByRole('banner');
    expect(header.className).toMatch(/bg-gradient-to-r/);
    expect(header.className).toMatch(/from-green-400/);
    expect(header.className).toMatch(/via-emerald-400/);
    expect(header.className).toMatch(/to-teal-400/);
  });

  it('아바타 이미지가 적절한 alt 텍스트를 가져야 한다', () => {
    render(<ChildHeader />);
    const avatar = screen.getByRole('img', { name: /아바타/i });
    const alt = avatar.getAttribute('alt');
    expect(alt).toBeTruthy();
    expect(alt).toContain('아바타');
  });

  it('모드 전환 버튼이 키보드로 접근 가능해야 한다', () => {
    render(<ChildHeader />);
    const switchButton = screen.getByRole('button', { name: /기본 모드/i });
    switchButton.focus();
    expect(switchButton).toHaveFocus();
  });

  it('className prop이 올바르게 적용되어야 한다', () => {
    render(<ChildHeader className="custom-class" />);
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('custom-class');
  });
});
