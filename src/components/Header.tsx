/**
 * TDD REFACTOR 단계: Header 컴포넌트
 *
 * 애플리케이션 상단 헤더 컴포넌트
 * 로고, 모드 전환 아이콘, 캘린더, 설정 버튼을 포함합니다.
 *
 * 개선 사항:
 * - 애니메이션 및 hover 효과 추가
 * - 상수 추출로 유지보수성 향상
 * - 접근성 강화
 */

import React, { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, LayoutGrid } from 'lucide-react';
import { useModeStore } from '../stores/useModeStore';
import { ConfirmDialog } from './ui/ConfirmDialog';

/** 모드 이름 상수 */
const MODE_NAMES = {
  KIDS: 'Kids Mode',
  DEFAULT: '기본 모드',
} as const;

/** 다이얼로그 텍스트 상수 */
const DIALOG_TEXT = {
  TITLE: '모드 변경',
  CONFIRM: '변경',
  CANCEL: '취소',
} as const;

/** UI 텍스트 상수 */
const UI_TEXT = {
  LOGO: '키움밥상',
  MODE_SWITCH_ARIA: '모드 전환',
  CALENDAR_ARIA: '캘린더',
  SETTINGS_ARIA: '설정',
} as const;

/** 헤더 Props 인터페이스 */
export interface HeaderProps {
  /**
   * 추가 CSS 클래스명
   * @example "shadow-lg"
   */
  className?: string;
}

/**
 * Header 컴포넌트
 *
 * 앱 상단에 고정되는 헤더로 다음 요소를 포함합니다:
 * - 로고 (키움밥상)
 * - 모드 전환 아이콘 (Kids Mode: Sparkles, Default Mode: LayoutGrid)
 * - 캘린더 버튼
 * - 설정 버튼
 *
 * **주요 기능:**
 * - 모드 전환 아이콘 클릭 시 확인 다이얼로그 표시
 * - 확인 시 Kids Mode <-> Default Mode 전환
 * - useModeStore와 실시간 동기화
 *
 * @param {HeaderProps} props - 컴포넌트 속성
 * @returns {React.ReactElement} Header UI
 *
 * @example
 * ```tsx
 * <Header />
 * ```
 */
export const Header: React.FC<HeaderProps> = ({ className }) => {
  const { isKidsMode, toggleMode } = useModeStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  /**
   * 모드 전환 아이콘 클릭 핸들러
   * 확인 다이얼로그를 표시합니다.
   */
  const handleModeIconClick = useCallback(() => {
    setIsDialogOpen(true);
  }, []);

  /**
   * 모드 전환 확인 핸들러
   * toggleMode를 호출하여 실제로 모드를 전환합니다.
   */
  const handleConfirm = useCallback(() => {
    toggleMode();
  }, [toggleMode]);

  /**
   * 모드 전환 취소 핸들러
   * 다이얼로그를 닫고 모드는 변경하지 않습니다.
   */
  const handleCancel = useCallback(() => {
    // 다이얼로그만 닫힘, onOpenChange가 처리
  }, []);

  /**
   * 현재 모드에 따른 아이콘 컴포넌트
   */
  const ModeIcon = isKidsMode ? Sparkles : LayoutGrid;

  /**
   * 현재 모드 이름
   */
  const currentModeName = isKidsMode ? MODE_NAMES.KIDS : MODE_NAMES.DEFAULT;

  /**
   * 전환할 모드 이름
   */
  const targetModeName = isKidsMode ? MODE_NAMES.DEFAULT : MODE_NAMES.KIDS;

  /**
   * 다이얼로그 설명 텍스트
   */
  const dialogDescription = useMemo(
    () => `현재 ${currentModeName}입니다.\n정말 ${targetModeName}(으)로 변경하시겠습니까?`,
    [currentModeName, targetModeName]
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 bg-white border-b border-neutral-200 z-50 ${className || ''}`}
      role="banner"
    >
      <div className="px-4 py-3 flex items-center justify-between max-w-lg mx-auto">
        {/* 로고 */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          {logoError ? (
            <span className="text-lg font-bold text-neutral-900">{UI_TEXT.LOGO}</span>
          ) : (
            <img 
              src="/favicon.ico" 
              alt={UI_TEXT.LOGO}
              className="h-8 w-auto"
              onError={() => setLogoError(true)}
            />
          )}
        </Link>

        {/* 오른쪽 버튼 그룹 */}
        <div className="flex items-center gap-1">
          {/* 캘린더 버튼 */}
          <Link to="/calendar" className="p-2 text-neutral-600 hover:text-primary transition-colors" aria-label={UI_TEXT.CALENDAR_ARIA}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </Link>

          {/* 모드 전환 아이콘 버튼 */}
          <button
            onClick={handleModeIconClick}
            className="p-2 text-neutral-600 hover:text-primary hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            aria-label={UI_TEXT.MODE_SWITCH_ARIA}
            type="button"
          >
            <ModeIcon
              className="w-6 h-6 transition-transform duration-300"
              data-icon={isKidsMode ? 'sparkles' : 'layout-grid'}
              aria-hidden="true"
            />
          </button>

          {/* 설정 버튼 */}
          <Link to="/settings" className="p-2 text-neutral-600 hover:text-primary transition-colors" aria-label={UI_TEXT.SETTINGS_ARIA}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* 모드 전환 확인 다이얼로그 */}
      <ConfirmDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title={DIALOG_TEXT.TITLE}
        description={dialogDescription}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText={DIALOG_TEXT.CONFIRM}
        cancelText={DIALOG_TEXT.CANCEL}
      />
    </header>
  );
};
