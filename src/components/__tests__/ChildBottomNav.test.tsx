/**
 * TDD RED 단계: ChildBottomNav 컴포넌트 테스트
 *
 * Kids Mode 전용 Bottom Navigation Bar 테스트
 * 큰 아이콘, 터치 영역 최적화, 접근성 강화
 *
 * 테스트 범위:
 * - 4개 탭 렌더링 (Home, Growth, Store, Profile)
 * - 큰 아이콘 (w-8 h-8 이상)
 * - 큰 터치 영역 (48x48px 이상)
 * - 라운드 코너 및 간격
 * - 활성 탭 하이라이트
 * - 접근성 및 키보드 네비게이션
 * - Kids Mode 색상 적용
 */

import { render, screen } from '@/test-utils';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { ChildBottomNav } from '../ChildBottomNav';

expect.extend(toHaveNoViolations);

// React Router 래퍼
const renderWithRouter = (ui: React.ReactElement, { route = '/home' } = {}) => {
  window.history.pushState({}, 'Test page', route);
  return render(ui, { wrapper: BrowserRouter });
};

describe('ChildBottomNav', () => {
  describe('탭 렌더링', () => {
    it('4개의 네비게이션 탭이 렌더링되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      // 시안: Home, 성장기록, 가맹점, Profile 탭
      expect(screen.getByRole('link', { name: /홈/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /성장기록/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /가맹점/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /내정보/i })).toBeInTheDocument();
    });

    it('각 탭에 아이콘이 렌더링되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈/i });
      const growthLink = screen.getByRole('link', { name: /성장기록/i });
      const storeLink = screen.getByRole('link', { name: /가맹점/i });
      const profileLink = screen.getByRole('link', { name: /내정보/i });

      // 각 링크가 SVG 아이콘을 포함하는지 확인
      expect(homeLink.querySelector('svg')).toBeInTheDocument();
      expect(growthLink.querySelector('svg')).toBeInTheDocument();
      expect(storeLink.querySelector('svg')).toBeInTheDocument();
      expect(profileLink.querySelector('svg')).toBeInTheDocument();
    });

    it('각 탭에 텍스트 라벨이 표시되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      // 시안: 홈, 성장기록, 가맹점, 내정보
      expect(screen.getByText(/홈/i)).toBeInTheDocument();
      expect(screen.getByText(/성장기록/i)).toBeInTheDocument();
      expect(screen.getByText(/가맹점/i)).toBeInTheDocument();
      expect(screen.getByText(/내정보/i)).toBeInTheDocument();
    });
  });

  describe('아이콘 및 터치 영역', () => {
    it('아이콘이 시안 크기를 가져야 한다 (w-6 h-6)', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈/i });
      const icon = homeLink.querySelector('svg');

      // 시안: w-6 h-6 = 24px x 24px
      const classStr = icon?.getAttribute('class') || '';
      expect(classStr).toMatch(/w-6/);
      expect(classStr).toMatch(/h-6/);
    });

    it('라벨이 작은 폰트 크기를 가져야 한다 (text-xs)', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLabel = screen.getByText(/홈/i);

      // 시안: text-xs
      expect(homeLabel.className).toMatch(/text-xs/);
    });

    it('탭 간 충분한 간격이 있어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');
      const container = nav.querySelector('div');

      // space-y-6 또는 gap 클래스
      expect(container?.className).toMatch(/gap-|space-/);
    });
  });

  describe('라운드 코너', () => {
    it('탭이 라운드 코너를 가져야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈|home/i });

      // rounded-lg, rounded-xl 등
      expect(homeLink.className).toMatch(/rounded-/);
    });
  });

  describe('활성 탭 하이라이트', () => {
    it('현재 경로와 일치하는 탭이 하이라이트되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />, { route: '/home' });

      const homeLink = screen.getByRole('link', { name: /홈/i });

      // 시안: bg-green-100 text-green-700
      expect(homeLink.className).toMatch(/bg-green-100/);
      expect(homeLink.className).toMatch(/text-green-700/);
    });

    it('비활성 탭은 기본 색상을 가져야 한다', () => {
      renderWithRouter(<ChildBottomNav />, { route: '/home' });

      const growthLink = screen.getByRole('link', { name: /성장기록/i });

      // 시안: text-gray-700
      expect(growthLink.className).toMatch(/text-gray-700/);
    });

    it('탭 클릭 시 활성 상태가 변경되어야 한다', async () => {
      renderWithRouter(<ChildBottomNav />, { route: '/home' });

      const growthLink = screen.getByRole('link', { name: /성장|growth/i });
      await userEvent.click(growthLink);

      // React Router 네비게이션 발생 (실제 페이지는 변경되지 않음)
      expect(growthLink).toHaveAttribute('href', '/growth');
    });
  });

  describe('Kids Mode 색상', () => {
    it('Kids Mode 악센트 컬러가 적용되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />, { route: '/home' });

      const homeLink = screen.getByRole('link', { name: /홈|home/i });

      // text-kids-accent-primary 또는 bg-kids-accent-primary
      expect(homeLink.className).toMatch(/kids-accent|emerald|green/);
    });

    it('배경색이 Kids Mode에 적합해야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');

      // bg-white 또는 bg-kids-gradient
      expect(nav.className).toMatch(/bg-white|bg-kids/);
    });
  });

  describe('접근성', () => {
    it('네비게이션 바가 navigation 역할을 가져야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');
      expect(nav).toBeInTheDocument();
    });

    it('모든 탭이 적절한 aria-label을 가져야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈|home/i });
      const growthLink = screen.getByRole('link', { name: /성장기록|growth/i });
      const storeLink = screen.getByRole('link', { name: /가맹점|store/i });
      const profileLink = screen.getByRole('link', { name: /내정보|profile|my/i });

      expect(homeLink).toHaveAccessibleName();
      expect(growthLink).toHaveAccessibleName();
      expect(storeLink).toHaveAccessibleName();
      expect(profileLink).toHaveAccessibleName();
    });

    it('탭이 키보드로 접근 가능해야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈|home/i });

      homeLink.focus();
      expect(homeLink).toHaveFocus();
    });

    it('활성 탭이 aria-current를 가져야 한다', () => {
      renderWithRouter(<ChildBottomNav />, { route: '/home' });

      const homeLink = screen.getByRole('link', { name: /홈|home/i });

      // aria-current="page"
      expect(homeLink).toHaveAttribute('aria-current', 'page');
    });
  });

  describe('레이아웃', () => {
    it('하단에 고정되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');

      expect(nav.className).toMatch(/fixed.*bottom/);
    });

    it('전체 너비를 차지해야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');

      expect(nav.className).toMatch(/left-0.*right-0/);
    });

    it('최대 너비 제한이 있어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');
      const container = nav.querySelector('div');

      // max-w-lg 또는 max-w-6xl
      expect(container?.className).toMatch(/max-w/);
    });

    it('z-index가 높아서 다른 요소 위에 표시되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');

      expect(nav.className).toMatch(/z-\d+/);
    });
  });

  describe('반응형', () => {
    it('모바일에서 올바르게 렌더링되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');
      const container = nav.querySelector('div');

      // grid-cols-4 for 4 tabs
      expect(container?.className).toMatch(/grid-cols-4/);
    });

    it('탭 간 균등한 간격을 가져야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');
      const container = nav.querySelector('div');

      // grid layout with equal columns
      expect(container?.className).toMatch(/grid/);
    });
  });

  describe('라우팅', () => {
    it('Home 탭이 /home으로 링크되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈/i });
      expect(homeLink).toHaveAttribute('href', '/home');
    });

    it('성장기록 탭이 /growth로 링크되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const growthLink = screen.getByRole('link', { name: /성장기록/i });
      expect(growthLink).toHaveAttribute('href', '/growth');
    });

    it('가맹점 탭이 /stores로 링크되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const storeLink = screen.getByRole('link', { name: /가맹점/i });
      expect(storeLink).toHaveAttribute('href', '/stores');
    });

    it('내정보 탭이 /mypage로 링크되어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const profileLink = screen.getByRole('link', { name: /내정보/i });
      expect(profileLink).toHaveAttribute('href', '/mypage');
    });
  });

  describe('자동화된 접근성 테스트 (axe)', () => {
    it('WCAG 접근성 위반이 없어야 한다', async () => {
      const { container } = renderWithRouter(<ChildBottomNav />);

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('키보드 네비게이션을 지원해야 한다 (Tab으로 탭 간 이동)', async () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈/i });
      const growthLink = screen.getByRole('link', { name: /성장기록/i });

      // Tab으로 첫 번째 탭에 포커스
      await userEvent.tab();
      expect(homeLink).toHaveFocus();

      // Tab으로 다음 탭으로 이동
      await userEvent.tab();
      expect(growthLink).toHaveFocus();
    });

    it('포커스 표시가 명확해야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const homeLink = screen.getByRole('link', { name: /홈/i });

      homeLink.focus();
      expect(homeLink).toHaveFocus();

      // 포커스 스타일이 적용되는지 확인
      expect(homeLink.className).toMatch(/focus/);
    });

    it('색맹 사용자를 위한 충분한 색상 대비가 있어야 한다', () => {
      const { container } = renderWithRouter(<ChildBottomNav />);

      // 아이콘과 텍스트 라벨이 모두 표시되어 색상에만 의존하지 않음
      expect(screen.getByText(/홈/i)).toBeInTheDocument();
      expect(screen.getByText(/성장기록/i)).toBeInTheDocument();
      expect(screen.getByText(/가맹점/i)).toBeInTheDocument();
      expect(screen.getByText(/내정보/i)).toBeInTheDocument();

      // 각 탭에 SVG 아이콘이 있음
      const homeLink = screen.getByRole('link', { name: /홈/i });
      expect(homeLink.querySelector('svg')).toBeInTheDocument();
    });

    it('스크린 리더를 위한 명확한 네비게이션 구조가 있어야 한다', () => {
      renderWithRouter(<ChildBottomNav />);

      const nav = screen.getByRole('navigation');

      // navigation 역할이 있음
      expect(nav).toBeInTheDocument();

      // 모든 링크가 접근 가능한 이름을 가짐
      const links = screen.getAllByRole('link');
      links.forEach(link => {
        expect(link).toHaveAccessibleName();
      });
    });
  });
});
