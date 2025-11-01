/**
 * TDD REFACTOR 단계: ChildBottomNav 컴포넌트 (시안 기반)
 *
 * Kids Mode 전용 Bottom Navigation Bar
 *
 * **시안 디자인 스펙:**
 * - 4개 탭 (홈, 성장기록, 가맹점, 내정보)
 * - 아이콘 크기: w-6 h-6 (24x24px)
 * - 라벨 크기: text-xs
 * - 활성 탭: bg-green-100 text-green-700
 * - 비활성 탭: text-gray-700
 * - 큰 터치 영역 (min-h-16 = 64px)
 * - 완전한 접근성 지원 (ARIA labels, aria-current)
 * - 반응형 레이아웃 (grid-cols-4, max-w-lg)
 *
 * **개선 사항:**
 * - 상수 추출로 유지보수성 향상
 * - 접근성 강화 (aria-label, aria-current)
 * - 애니메이션 및 hover 효과 추가
 * - TypeScript 타입 안전성
 */

import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, TrendingUp, Store, User, LucideIcon } from 'lucide-react';

/**
 * ChildBottomNav Props 인터페이스
 */
export interface ChildBottomNavProps {
  /**
   * 추가 CSS 클래스명 (선택적)
   */
  className?: string;
}

/**
 * 네비게이션 아이템 타입
 */
interface NavItem {
  /**
   * 라우팅 경로
   */
  path: string;

  /**
   * 화면에 표시될 라벨
   */
  label: string;

  /**
   * Lucide 아이콘 컴포넌트
   */
  Icon: LucideIcon;

  /**
   * 접근성을 위한 aria-label
   */
  ariaLabel: string;
}

/**
 * 아이콘 크기 상수 (시안 기준)
 */
const ICON_SIZE = 'w-6 h-6'; // 24x24px

/**
 * 네비게이션 아이템 배열 (4개 탭) - 시안 기준
 *
 * 홈: 메인 대시보드
 * 성장기록: 성장 기록 및 통계
 * 가맹점: 가게 찾기
 * 내정보: 사용자 프로필
 */
const NAV_ITEMS: NavItem[] = [
  {
    path: '/home',
    label: '홈',
    Icon: Home,
    ariaLabel: '홈',
  },
  {
    path: '/growth',
    label: '성장기록',
    Icon: TrendingUp,
    ariaLabel: '성장기록',
  },
  {
    path: '/stores',
    label: '가맹점',
    Icon: Store,
    ariaLabel: '가맹점',
  },
  {
    path: '/mypage',
    label: '내정보',
    Icon: User,
    ariaLabel: '내정보',
  },
];

/**
 * ChildBottomNav 컴포넌트 (시안 기반)
 *
 * Kids Mode에서 사용되는 Bottom Navigation Bar로 다음 특징을 가집니다:
 * - 4개 탭: 홈, 성장기록, 가맹점, 내정보
 * - 아이콘 크기: w-6 h-6 (24x24px)
 * - 라벨 크기: text-xs
 * - 큰 터치 영역 (min-h-16 = 64px)
 * - 라운드 코너 및 간격
 * - 활성 탭: bg-green-100 text-green-700
 * - 비활성 탭: text-gray-700
 * - 완전한 접근성 지원
 *
 * @param {ChildBottomNavProps} props - 컴포넌트 속성
 * @returns {React.ReactElement} ChildBottomNav UI
 *
 * @example
 * ```tsx
 * <ChildBottomNav />
 * ```
 */
export const ChildBottomNav: React.FC<ChildBottomNavProps> = ({ className }) => {
  const location = useLocation();

  /**
   * 현재 경로와 일치하는지 확인
   *
   * @param path - 체크할 경로
   * @returns 현재 경로와 일치하면 true
   */
  const isActive = (path: string): boolean => {
    return location.pathname === path;
  };

  /**
   * 탭 스타일 생성 (시안 기준)
   *
   * @param active - 활성 상태
   * @returns Tailwind CSS 클래스 문자열
   */
  const getTabClassName = (active: boolean): string => {
    const baseClasses = 'flex flex-col items-center justify-center gap-1 min-h-16 rounded-xl transition-all duration-200';
    const focusClasses = 'focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2';
    const activeClasses = 'bg-green-100 text-green-700 shadow-md scale-105';
    const inactiveClasses = 'text-gray-700 hover:text-green-600 hover:bg-green-50 hover:scale-105';

    return `${baseClasses} ${focusClasses} ${active ? activeClasses : inactiveClasses}`;
  };

  /**
   * 네비게이션 아이템 렌더링 (메모이제이션)
   */
  const navItems = useMemo(
    () =>
      NAV_ITEMS.map((item) => {
        const active = isActive(item.path);
        const Icon = item.Icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={getTabClassName(active)}
            aria-label={item.ariaLabel}
            aria-current={active ? 'page' : undefined}
          >
            <Icon className={ICON_SIZE} aria-hidden="true" />
            <span className="text-xs font-semibold">{item.label}</span>
          </Link>
        );
      }),
    [location.pathname, isActive]
  );

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 bg-white border-t-2 border-kids-accent-primary z-50 ${className || ''}`}
      role="navigation"
      aria-label="Kids Mode 메인 네비게이션"
    >
      <div className="grid grid-cols-4 gap-2 max-w-lg mx-auto px-4 py-2">
        {navItems}
      </div>
    </nav>
  );
};
