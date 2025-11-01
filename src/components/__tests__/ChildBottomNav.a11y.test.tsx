import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { axe } from 'jest-axe';
import { ChildBottomNav } from '../ChildBottomNav';

// MemoryRouter를 사용하여 라우팅 컨텍스트 제공
const renderWithRouter = (ui: React.ReactElement, initialRoute = '/home') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      {ui}
    </MemoryRouter>
  );
};

describe('ChildBottomNav Accessibility Tests', () => {
  it('should have no accessibility violations (기본 상태)', async () => {
    const { container } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper navigation role', async () => {
    const { container } = renderWithRouter(<ChildBottomNav />);

    const nav = container.querySelector('nav');
    expect(nav).toHaveAttribute('role', 'navigation');
    expect(nav).toHaveAttribute('aria-label', 'Kids Mode 메인 네비게이션');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have accessible navigation links', async () => {
    const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모든 링크가 aria-label을 가져야 함
    expect(getByLabelText('홈')).toBeInTheDocument();
    expect(getByLabelText('성장기록')).toBeInTheDocument();
    expect(getByLabelText('가맹점')).toBeInTheDocument();
    expect(getByLabelText('내정보')).toBeInTheDocument();
  });

  it('should mark active page with aria-current', async () => {
    const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />, '/home');

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 활성 탭은 aria-current="page"를 가져야 함
    const homeLink = getByLabelText('홈');
    expect(homeLink).toHaveAttribute('aria-current', 'page');
  });

  it('should not mark inactive pages with aria-current', async () => {
    const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />, '/home');

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 비활성 탭은 aria-current를 가지지 않아야 함
    const growthLink = getByLabelText('성장기록');
    expect(growthLink).not.toHaveAttribute('aria-current');
  });

  it('should have accessible icons (aria-hidden)', async () => {
    const { container } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모든 아이콘은 aria-hidden="true"를 가져야 함
    const icons = container.querySelectorAll('svg[aria-hidden="true"]');
    expect(icons.length).toBe(4); // 4개 탭
  });

  it('should be keyboard accessible', async () => {
    const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모든 링크가 키보드 접근 가능해야 함
    const homeLink = getByLabelText('홈');
    expect(homeLink).not.toHaveAttribute('tabIndex', '-1');
  });

  it('should have proper focus styles', async () => {
    const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    const homeLink = getByLabelText('홈');
    expect(homeLink.className).toContain('focus:outline-none');
    expect(homeLink.className).toContain('focus:ring-2');
  });

  it('should maintain accessibility with custom className', async () => {
    const { container } = renderWithRouter(
      <ChildBottomNav className="custom-nav" />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('different active pages', () => {
    it('should have no violations (홈 활성)', async () => {
      const { container } = renderWithRouter(<ChildBottomNav />, '/home');

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (성장기록 활성)', async () => {
      const { container } = renderWithRouter(<ChildBottomNav />, '/growth');

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (가맹점 활성)', async () => {
      const { container } = renderWithRouter(<ChildBottomNav />, '/stores');

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (내정보 활성)', async () => {
      const { container } = renderWithRouter(<ChildBottomNav />, '/mypage');

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  it('should have proper semantic structure', async () => {
    const { container } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // nav 요소가 존재해야 함
    const nav = container.querySelector('nav');
    expect(nav).toBeInTheDocument();

    // 4개의 링크가 존재해야 함
    const links = container.querySelectorAll('a');
    expect(links.length).toBe(4);
  });

  it('should maintain link functionality', async () => {
    const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모든 링크가 올바른 href를 가져야 함
    const homeLink = getByLabelText('홈') as HTMLAnchorElement;
    expect(homeLink.href).toContain('/home');

    const growthLink = getByLabelText('성장기록') as HTMLAnchorElement;
    expect(growthLink.href).toContain('/growth');

    const storesLink = getByLabelText('가맹점') as HTMLAnchorElement;
    expect(storesLink.href).toContain('/stores');

    const mypageLink = getByLabelText('내정보') as HTMLAnchorElement;
    expect(mypageLink.href).toContain('/mypage');
  });
});
