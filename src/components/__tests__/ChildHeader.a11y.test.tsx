import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { ChildHeader } from '../ChildHeader';
import { UserProvider } from '../../contexts/UserContext';

// MemoryRouter를 사용하여 라우팅 컨텍스트 제공
const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <UserProvider>
      {ui}
    </UserProvider>
  );
};

describe('ChildHeader Accessibility Tests', () => {
  it('should have no accessibility violations (기본 상태)', async () => {
    const { container } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper banner role', async () => {
    const { container } = renderWithProviders(<ChildHeader />);

    const header = container.querySelector('header');
    expect(header).toHaveAttribute('role', 'banner');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have accessible avatar image', async () => {
    const { container } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 아바타 이미지는 alt 텍스트를 가져야 함
    const avatarImg = container.querySelector('img');
    if (avatarImg) {
      expect(avatarImg).toHaveAttribute('alt');
    }
  });

  it('should have accessible mode toggle button', async () => {
    const { container, getByLabelText } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모드 전환 버튼은 aria-label을 가져야 함
    const toggleButton = getByLabelText('기본 모드로 변경');
    expect(toggleButton).toBeInTheDocument();
    expect(toggleButton.tagName).toBe('BUTTON');
  });

  it('should have accessible icon (aria-hidden)', async () => {
    const { container } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 아이콘은 aria-hidden="true"를 가져야 함 (스크린 리더에서 숨김)
    const icon = container.querySelector('svg[aria-hidden="true"]');
    expect(icon).toBeInTheDocument();
  });

  it('should be keyboard accessible', async () => {
    const { container, getByLabelText } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모드 전환 버튼은 키보드 접근 가능해야 함
    const toggleButton = getByLabelText('기본 모드로 변경');
    expect(toggleButton).not.toHaveAttribute('tabIndex', '-1');
  });

  it('should have proper focus styles', async () => {
    const { container, getByLabelText } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    const toggleButton = getByLabelText('기본 모드로 변경');
    expect(toggleButton.className).toContain('focus-visible:outline');
  });

  it('should maintain accessibility with custom className', async () => {
    const { container } = renderWithProviders(
      <ChildHeader className="custom-header" />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper semantic structure', async () => {
    const { container } = renderWithProviders(<ChildHeader />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // header 요소가 존재해야 함
    const header = container.querySelector('header');
    expect(header).toBeInTheDocument();

    // h2 제목이 존재해야 함 (인사말)
    const heading = container.querySelector('h2');
    expect(heading).toBeInTheDocument();
  });
});
